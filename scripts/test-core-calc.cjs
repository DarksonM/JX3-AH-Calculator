#!/usr/bin/env node
/**
 * 核心产值口径回归：
 *   node scripts/test-core-calc.cjs
 *
 * 覆盖：区间产量取中点、掉率只乘一次、固定价产物/材料、统计项。
 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const sb = { window: {}, console };
vm.createContext(sb);
const run = (f) => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), sb);
run('assets/data.js');
run('assets/access-data.js');
run('assets/core.js');
run('assets/profit.js');

const D = sb.window.JX3Data;
const C = sb.window.JX3Core;
const P = sb.window.JX3Profit;
const near = (a, b, msg) => assert.ok(Math.abs(a - b) < 1e-6, `${msg || ''} ${a} != ${b}`);
C.Store.init();
const SID = C.Store.state.serverId;

// 0. 数据层：JX3BOX 区间产出默认平均产量必须落在 Min~Max 中点。
{
  let ranges = 0;
  D.recipes.forEach(function (r) {
    (r.outputs || []).forEach(function (o) {
      if (o.qtyMin != null && o.qtyMax != null && o.qtyMax > o.qtyMin) {
        ranges++;
        near(o.qty, (Number(o.qtyMin) + Number(o.qtyMax)) / 2, '数据 qty 应为区间中点：' + r.name);
      }
    });
  });
  assert.equal(ranges, 169, '当前目录应有 169 个区间产物');
  assert.match(D.meta.seedVersion, /^v3\.11-recipe-output/, 'seedVersion 应升级以迁移已有本地配方');
}

// 1. 区间产量：2~3 必须按 2.5 计，不能按数据里的 qty=2 计。
{
  const r = D.recipes.find((x) => x.name === '酱料');
  assert.ok(r, '酱料配方存在');
  const c = C.Calc.recipe(r, { serverId: SID, basis: 'market' });
  near(c.outputs[0].expectedQty, 2.5, '酱料期望产量取中点');
  near(c.outputValueGross, c.outputs[0].unit * 2.5, '酱料税前产值 = 单价 × 2.5');
  C.Store.setFixedPrice(c.outputs[0].itemId, 1000, '手动');
  const fixed = C.Calc.recipe(r, { serverId: SID, basis: 'market' });
  near(fixed.outputValueGross, 2500, '固定价 1000 × 2.5');
}

// 2. 区间 + 掉率：期望产量 = 中点 × 掉率，掉率只乘一次。
{
  const r = D.recipes.find((x) => x.name === '风语·鲜肉包子');
  assert.ok(r, '风语·鲜肉包子配方存在');
  const c = C.Calc.recipe(r, { serverId: SID, basis: 'market' });
  const o = c.outputs[0];
  near(o.expectedQty, 2.5 * o.chance, '风语·鲜肉包子期望产量 = 2.5 × 掉率');
  near(o.sub, o.unit * 2.5 * o.chance, '单产物小计 = 单价 × 中点 × 掉率');
  assert.ok(c.outputValueGross >= o.sub, '总税前产值包含该产物');
}

// 3. 制作收益页：同样使用中点 + 掉率；固定价优先。
{
  const r = D.recipes.find((x) => x.name === '风语·鲜肉包子');
  const out = r.outputs[0];
  const point = { quotes: D.serverPrices[SID] || {}, catalog: Object.fromEntries(D.items.map((i) => [i.id, i.base])) };
  const ev = P.evaluate(out.item, point, 0.05);
  assert.equal(ev.ok, true, '制作收益应可核算');
  near(ev.qty, 2.5, '制作收益区间产量取中点');
  near(ev.chance, out.chance, '制作收益保留掉率');
  const other = r.outputs[1];
  const otherValue = (point.quotes[other.item] || 0) * other.qty * other.chance;
  near(ev.gross, ev.sale * 2.5 * out.chance + otherValue, '制作收益包含有报价的副产物');
  C.Store.setFixedPrice(out.item, 100, '手动');
  const fixed = P.evaluate(out.item, point, 0.05);
  assert.equal(fixed.fixed, true, '制作收益应使用固定价');
  near(fixed.gross, 100 * 2.5 * out.chance + otherValue, '固定价产物产值');
}

// 4. 固定材料：采购链标记固定，且不再回退商店/行情。
{
  const r = D.recipes.find((x) => x.name === '巴山凝神丹');
  const mat = r.materials[0].item;
  C.Store.setFixedPrice(mat, 12.34, '手动');
  const point = { quotes: D.serverPrices[SID] || {}, catalog: Object.fromEntries(D.items.map((i) => [i.id, i.base])) };
  const ev = P.evaluate(r.outputs[0].item, point, 0.05);
  assert.equal(ev.ok, true, '固定材料后仍可核算');
  const row = ev.chain.find((x) => x.itemId === mat);
  assert.ok(row, '材料链包含固定材料');
  assert.equal(row.path, '固定', '材料链路径应为固定');
  near(row.quote, 12.34, '材料链单价为固定价');
}

// 5. 统计：固定价计入已定价，且不算缺价/示例价。
//    默认固定价现在只收录已核实 NPC 售价（目前 0 种），这里只剩前面 1/3/4 手动设的 3 项固定价。
{
  const stats = C.Calc.stats(SID);
  assert.equal(stats.fixed, Object.keys(C.Store.state.fixedPrices).length, '固定价全部计入');
  assert.ok(stats.fixed >= 3, '本测试前面设置的 3 项固定价都计入');
  assert.ok(stats.user + stats.fixed <= stats.total, '已定价不超过总数');
  assert.ok(stats.calibrated > 0, '已定价比例大于 0');
}

// 6. 全局产出修正/暴击率必须可调，且能进入核心、制作收益和固定价计算。
{
  C.Store.updateSettings({ outputQtyMultiplier: 1.1, critRate: 0.05 });
  const q = C.Calc.outputQuantity({ qty: 2, qtyMin: 2, qtyMax: 3, chance: 1 });
  near(q.expectedQty, 2.5 * 1.1 * 1.05, '普通产出修正与暴击率叠加');
  const sauce = D.recipes.find(function (r) { return r.name === '酱料'; });
  const c = C.Calc.recipe(sauce, { serverId: SID, basis: 'market' });
  near(c.outputValueGross, c.outputs[0].unit * 2.5 * 1.1 * 1.05, '配方产值使用可调产出');
  const point = { quotes: D.serverPrices[SID] || {}, catalog: Object.fromEntries(D.items.map(function (i) { return [i.id, i.base]; })) };
  const ev = P.evaluate(sauce.outputs[0].item, point, 0.05);
  near(ev.gross, ev.sale * 2.5 * 1.1 * 1.05, '制作收益使用可调产出');
  const gather = D.recipes.find(function (r) { return r.kind === 'gather'; });
  const g = C.Calc.recipe(gather, { serverId: SID, basis: 'market' });
  const gBase = Number(gather.outputs[0].qtyMin) > 0 && Number(gather.outputs[0].qtyMax) > Number(gather.outputs[0].qtyMin)
    ? (Number(gather.outputs[0].qtyMin) + Number(gather.outputs[0].qtyMax)) / 2
    : Number(gather.outputs[0].qty);
  near(g.outputs[0].expectedQty, gBase * (gather.outputs[0].chance == null ? 1 : gather.outputs[0].chance), '采集不受制造产出修正影响');
  C.Store.updateSettings({ outputQtyMultiplier: 1, critRate: 0 });
}

// 7. 旧存档升级后应拿到新目录的中点产量，并保留固定价。
{
  const old = JSON.parse(JSON.stringify(C.Store.state));
  old.seedVersion = 'v3.9-medicine-2026-11-22';
  const oldSauce = old.recipes.find(function (r) { return r.name === '酱料'; });
  if (oldSauce && oldSauce.outputs[0]) oldSauce.outputs[0].qty = 2;
  old.fixedPrices = { gancao: { v: 12.34, source: '手动' } };
  const migrated = C.Store.normalize(old);
  const sauce = migrated.recipes.find(function (r) { return r.name === '酱料'; });
  near(sauce.outputs[0].qty, 2.5, '旧存档迁移后酱料平均产量应为 2.5');
  near(migrated.fixedPrices.gancao.v, 12.34, '迁移应保留固定价');
}

// 8. 小工具/小程序目录同样必须是区间中点，避免端间默认产量不一致。
{
  const checkData = function (data, label) {
    let ranges = 0;
    (data.recipes || []).forEach(function (r) {
      (r.outputs || []).forEach(function (o) {
        if (o.qtyMin != null && o.qtyMax != null && o.qtyMax > o.qtyMin) {
          ranges++;
          near(o.qty, (Number(o.qtyMin) + Number(o.qtyMax)) / 2, label + ' 区间中点：' + r.name);
        }
      });
    });
    assert.equal(ranges, 169, label + ' 应有 169 个区间产物');
  };
  const miniSandbox = { window: {} };
  vm.createContext(miniSandbox);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'minitool/assets/data.js'), 'utf8'), miniSandbox);
  checkData(miniSandbox.window.JX3Data, 'minitool');
  checkData(JSON.parse(fs.readFileSync(path.join(ROOT, 'miniapp/src/shared/catalog.json'), 'utf8')), 'miniapp');
}

// 9. JX3BOX 同名装备的 key 不能互相覆盖（玄元鞋/帽的次级产物）。
{
  const expected = {
    m_tailoring_1482: ['m_m_7_112569','m_x_7_112792','m_x_7_112793_2','m_x_7_112794_2','m_x_7_114862_2','m_x_7_114863_2','m_x_7_114864'],
    m_tailoring_1481: ['m_m_7_112568','m_x_7_112789','m_x_7_112790_2','m_x_7_112791_2','m_x_7_114859_2','m_x_7_114860_2','m_x_7_114861'],
    m_tailoring_1483: ['m_x_7_112567','m_x_7_112789','m_x_7_112790_2','m_x_7_112791_2','m_x_7_114859_2','m_x_7_114860_2','m_x_7_114861'],
    m_tailoring_1485: ['m_x_7_112570','m_x_7_112792','m_x_7_112793_2','m_x_7_112794_2','m_x_7_114862_2','m_x_7_114863_2','m_x_7_114864'],
    m_founding_1323: ['m_m_7_112582','m_x_7_112786','m_x_7_112787_2','m_x_7_112788_2','m_x_7_114856_2','m_x_7_114857_2','m_x_7_114858'],
    m_founding_1319: ['m_x_7_112580','m_x_7_112783','m_x_7_112784_2','m_x_7_112785_2','m_x_7_114853_2','m_x_7_114854_2','m_x_7_114855'],
    m_founding_1320: ['m_x_7_112581','m_x_7_112786','m_x_7_112787_2','m_x_7_112788_2','m_x_7_114856_2','m_x_7_114857_2','m_x_7_114858'],
    m_founding_1321: ['m_x_7_112579','m_x_7_112783','m_x_7_112784_2','m_x_7_112785_2','m_x_7_114853_2','m_x_7_114854_2','m_x_7_114855']
  };
  Object.keys(expected).forEach(function (id) {
    const r = D.recipes.find(function (x) { return x.id === id; });
    assert.ok(r, id + ' 配方存在');
    assert.equal(JSON.stringify(r.outputs.map(function (o) { return o.item; })), JSON.stringify(expected[id]), id + ' 次级产物 item id');
  });
  const furniture = D.recipes.find(function (r) { return r.id === 'm_furniture_423'; });
  const linglan = D.items.find(function (i) { return i.id === 'm_m_5_45721'; });
  assert.equal(linglan.gameKey, '5_45721', '铃兰·混彩 gameKey 应为 5_45721');
  assert.ok(furniture.materials.some(function (m) { return m.item === 'm_m_5_45721'; }), '拼布自选包材料');
}

console.log('PASS: core range qty, chance, fixed prices, stats');
