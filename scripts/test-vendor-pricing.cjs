#!/usr/bin/env node
/**
 * 商店价口径回归：
 *   node scripts/test-vendor-pricing.cjs
 *
 * 覆盖：
 * 1. 配方材料里的商店可购清单：金币常驻 / 天工币代币 / 冬至限时，以及商店来源名；
 * 2. 金币商店材料不再用梦江南交易行 base 冒充商店价：已核实 NPC 售价优先；没有核实时「售价待核」，
 *    按跨服最低的已接受报价估算（个别服的占位高价不影响），全服都没有报价按缺价处理；
 * 3. 手动校准价优先于商店价；代币 / 限时商店按行情价；
 * 4. 落地校验（profit.js）采购链标记「商店」/「商店·待核」，不读取快照里的目录价。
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
const A = sb.window.JX3Access;
const C = sb.window.JX3Core;
const P = sb.window.JX3Profit;
const clone = (v) => JSON.parse(JSON.stringify(v));
const itemById = Object.fromEntries(D.items.map((i) => [i.id, i]));
const isVendor = (id) => {
  const a = A.items && A.items[id];
  return !!(a && (a.t === 'vendor' || a.v));
};
const minQuote = (id) => Math.min(...Object.values(D.serverPrices).map((b) => Number(b[id])).filter((v) => v > 0));

// ---- 1. 配方中的商店可购材料清单 ----
const vendorMaterials = new Map();
for (const recipe of D.recipes || []) {
  if (recipe.kind !== 'craft') continue;
  for (const mat of recipe.materials || []) {
    if (!isVendor(mat.item)) continue;
    const row = vendorMaterials.get(mat.item) || { id: mat.item, name: itemById[mat.item].name, recipes: new Set(), qty: 0 };
    row.recipes.add(recipe.id);
    row.qty += Number(mat.qty) || 0;
    vendorMaterials.set(mat.item, row);
  }
}
const vendorList = [...vendorMaterials.values()].sort((a, b) => b.recipes.size - a.recipes.size);
const byCurrency = (c) => vendorList.filter((v) => (A.items[v.id].c || 'gold') === c);
const byName = (name) => vendorList.find((v) => v.name === name);
// 2026-12-18 按 JX3BOX GetSource 补标 48 种：金币 30（烹饪酒水/调味品/蔬菜、铸造/医术/缝纫材料、梓匠材料商店）、
// 天工币 16、冬至限时 2。
assert.equal(vendorList.length, 100, '配方中应有 100 个商店可购材料，实际 ' + vendorList.length);
assert.equal(byCurrency('gold').length, 70, '其中金币商店材料应为 70 个，实际 ' + byCurrency('gold').length);
assert.equal(byCurrency('token').length, 28, '其中代币商店材料应为 28 个，实际 ' + byCurrency('token').length);
assert.equal(byCurrency('limited').length, 2, '其中限时商店材料应为 2 个，实际 ' + byCurrency('limited').length);
assert.equal(byName('百染线').recipes.size, 34, '百染线应出现在 34 条配方中');
['炼火石', '藤椒', '今朝醉', '竹叶青', '富水', '金针', '菜籽油', '清漆'].forEach((n) => assert.equal(A.items[byName(n).id].c, 'gold', n + ' 应为金币商店'));
['五味子', '甘草', '鱼肉', '铁矿'].forEach((n) => assert.equal(A.items[byName(n).id].c, 'token', n + ' 应为天工币商店'));
['饺子皮', '饺子馅'].forEach((n) => assert.equal(A.items[byName(n).id].c, 'limited', n + ' 应为限时商店'));
assert.ok(!vendorList.some((v) => v.name === '地脉玄元'), '地脉玄元不是商店可购');
assert.equal(A.items.m_m_5_1829.t, 'vendor', '竹叶青不再按「未确认商店来源」处理');
assert.equal(A.items.m_m_5_32014.s, '生活技艺·烹饪酒水', '新增金币商店材料带 JX3BOX 商店名');
assert.equal(A.items.m_m_5_35707.s, '梓匠材料商店');
assert.equal(A.items.m_m_5_5269.s, '冬至-金币·杂货');
assert.equal(A.items.gancao.s, '天工币商店（代币）');
assert.equal(C.Calc.shopPrice('m_m_5_30835'), null, '代币商店不套用金币商店价');
assert.equal(C.Calc.shopPrice('m_m_5_5269'), null, '限时商店不当作常驻金币商店');

// ---- 2. core：金币商店价 ----
C.Store.init();
const SID = 's_jiutian';

// 2a. 售价待核：按跨服最低的已接受报价估算，所有服用同一个估价，不再用梦江南 base。
const bairan = C.Calc.shopPrice('bairanxian');
assert.equal(bairan.verified, false);
assert.equal(bairan.pending, true, '没有核实售价时为「售价待核」');
assert.equal(bairan.value, minQuote('bairanxian'));
const pending = C.Calc.unitCost('bairanxian', { serverId: SID, basis: 'market' });
assert.equal(pending.source, 'vendor', '市场价口径下商店可购材料优先商店价');
assert.equal(pending.vendorPending, true);
assert.equal(pending.value, minQuote('bairanxian'));
assert.equal(pending.vendorSource, '主城针线商');
assert.ok(C.Store.price(SID, 'bairanxian').v > pending.value, '测试服百染线行情高于跨服最低报价');
const tengjiao = 'm_m_5_89171';
D.servers.forEach((s) => assert.equal(C.Calc.unitCost(tengjiao, { serverId: s.id, basis: 'market' }).value, minQuote(tengjiao), '藤椒各服同价：' + s.name));

// 2b. 富水：个别服的占位高价（9995 / 10000）不影响跨服最低报价；南山宴不再按 9995 金一个计价。
const fushui = 'm_x_5_1832';
const savedPrices = clone(D.serverPrices);
const savedBase = itemById[fushui].base;
Object.keys(D.serverPrices).forEach((sid) => { delete D.serverPrices[sid][fushui]; });
const fixture = { s_mengjiangnan: 9995, s_changancheng: 17.97, s_qiankun: 30, s_juedai: 30, s_feilong: 10000 };
Object.entries(fixture).forEach(([sid, v]) => { D.serverPrices[sid][fushui] = v; });
itemById[fushui].base = 9995;
assert.equal(C.Calc.shopPrice(fushui).value, 17.97, '富水估价取 17.97');
Object.keys(fixture).forEach((sid) => assert.equal(C.Calc.unitCost(fushui, { serverId: sid, basis: 'market' }).value, 17.97));
const nanshan = D.recipes.find((r) => r.name === '南山宴');
const nanshanCalc = C.Calc.recipe(nanshan, { serverId: 's_mengjiangnan', basis: 'market' });
const fushuiRow = nanshanCalc.materials.find((m) => m.itemId === fushui);
assert.equal(fushuiRow.unit, 17.97, '南山宴的富水不再按梦江南 9995 金挂单计价');
assert.equal(fushuiRow.vendorPending, true);
assert.ok(nanshanCalc.materialCost < 1000, '南山宴单次材料成本 ' + nanshanCalc.materialCost);

// 2c. 全服都没有报价：按缺价处理，不退回 base。
Object.keys(D.serverPrices).forEach((sid) => { delete D.serverPrices[sid][fushui]; });
assert.equal(C.Calc.shopPrice(fushui).value, null);
const none = C.Calc.unitCost(fushui, { serverId: 's_mengjiangnan', basis: 'market' });
assert.deepEqual([none.source, none.missing, none.value, none.vendorPending], ['vendor', true, 0, true], '全服无报价按缺价，不用 base 9995');
assert.ok(C.Calc.recipe(nanshan, { serverId: 's_mengjiangnan', basis: 'market' }).missingMaterials >= 1, '南山宴记为缺价');
D.serverPrices = savedPrices;
itemById[fushui].base = savedBase;

// 2d. 已核实 NPC 售价（vendorPrices → access.p）最优先，所有服同价。
A.items.bairanxian.p = 2.5;
A.items.bairanxian.pv = '2026-12-20';
const verified = C.Calc.unitCost('bairanxian', { serverId: SID, basis: 'market' });
assert.deepEqual([verified.source, verified.vendorVerified, verified.vendorPending, verified.value, verified.vendorVerifiedAt], ['vendor', true, false, 2.5, '2026-12-20']);
assert.equal(C.Calc.unitCost('bairanxian', { serverId: SID, basis: 'min' }).value, 2.5, '取最低口径下商店价更低时取商店价');
delete A.items.bairanxian.p;
delete A.items.bairanxian.pv;

// 非商店物品仍走行情
assert.equal(C.Calc.unitCost('dimai', { serverId: SID, basis: 'market' }).source, 'market', '非商店物品继续使用行情价');

// ---- 3. 手动校准价优先；代币 / 限时按行情 ----
C.Store.state.prices[SID] = C.Store.state.prices[SID] || {};
C.Store.state.prices[SID].bairanxian = { v: 9.99, t: Date.now() };
const manual = C.Calc.unitCost('bairanxian', { serverId: SID, basis: 'market' });
assert.equal(manual.value, 9.99, '手动校准价优先于商店价');
assert.equal(manual.manual, true);
const recipe = D.recipes.find((r) => r.name === '玄元星平衫');
const bairanRow = C.Calc.recipe(recipe, { serverId: SID, basis: 'market' }).materials.find((m) => m.itemId === 'bairanxian');
assert.equal(bairanRow.unit, 9.99, '配方材料行应使用手动价');
assert.equal(bairanRow.manual, true);
delete C.Store.state.prices[SID].bairanxian;
const restoredRow = C.Calc.recipe(recipe, { serverId: SID, basis: 'market' }).materials.find((m) => m.itemId === 'bairanxian');
assert.equal(restoredRow.unit, minQuote('bairanxian'), '清除手动价后回到商店价（待核估价）');
assert.deepEqual([restoredRow.vendor, restoredRow.vendorPending, restoredRow.vendorSource], [true, true, '主城针线商']);

const basan = D.recipes.find((r) => r.name === '巴山凝神丹');
const basanCalc = C.Calc.recipe(basan, { serverId: 's_mengjiangnan', basis: 'market' });
const wuwei = basanCalc.materials.find((m) => m.itemId === 'm_m_5_30835');
assert.deepEqual([wuwei.vendor, wuwei.token, wuwei.source], [false, true, 'market'], '五味子为代币商店，按行情价估算');
assert.equal(basanCalc.materials.find((m) => m.itemId === 'm_m_5_31995').vendor, true, '药罐按金币商店价');
const ruyi = D.recipes.find((r) => r.name === '如意饺');
const pi = C.Calc.recipe(ruyi, { serverId: 's_mengjiangnan', basis: 'market' }).materials.find((m) => m.itemId === 'm_m_5_5269');
assert.deepEqual([pi.vendor, pi.limited, pi.source, pi.accessSource], [false, true, 'market', '冬至-金币·杂货'], '饺子皮为冬至限时商店，按行情价估算');

// ---- 4. profit：采购链标记商店，不读快照目录价 ----
C.Store.state.fixedPrices = {};
const point = {
  quotes: D.serverPrices.s_mengjiangnan || {},
  catalog: Object.fromEntries(D.items.map((i) => [i.id, i.base]))
};
point.catalog.m_m_5_31995 = 999;
const ev = P.evaluate('m_m_5_89328', point, 0.05); // 巴山凝神丹
assert.equal(ev.ok, true, '巴山凝神丹应可完整核算');
assert.equal(ev.path, '商店+购买');
const yaoguan = ev.chain.find((row) => row.itemId === 'm_m_5_31995');
assert.deepEqual([yaoguan.path, yaoguan.quote], ['商店·待核', minQuote('m_m_5_31995')], '药罐按待核估价，不用快照目录价 999');
assert.ok(!ev.chain.some((row) => row.itemId === 'm_m_5_30835' && row.vendor), '五味子为代币商店，不标商店价');
A.items.m_m_5_31995.p = 1.23;
const verifiedChain = P.evaluate('m_m_5_89328', point, 0.05).chain.find((row) => row.itemId === 'm_m_5_31995');
assert.deepEqual([verifiedChain.path, verifiedChain.quote], ['商店', 1.23], '已核实售价标「商店」');
delete A.items.m_m_5_31995.p;

console.log('PASS: vendor materials', vendorList.length, '(gold 70 / token 28 / limited 2) | verified > pending cross-server min | no base fallback | manual override | profit chain');
