#!/usr/bin/env node
/**
 * 固定价回归：
 *   node scripts/test-fixed-prices.cjs
 *
 * 覆盖默认写入（只收录已核实 NPC 售价）、旧版默认固定价迁移、固定价优先、手动校正写回、
 * 开关增删、行情不覆盖、恢复默认。
 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const storage = { raw: null, writes: 0 };
const sb = {
  window: {},
  console,
  localStorage: {
    getItem: () => storage.raw,
    setItem: (key, value) => { storage.raw = value; storage.writes += 1; },
    removeItem: () => { storage.raw = null; }
  }
};
vm.createContext(sb);
const run = (f) => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), sb);
run('assets/data.js');
run('assets/access-data.js');
run('assets/core.js');

const D = sb.window.JX3Data;
const C = sb.window.JX3Core;
const A = sb.window.JX3Access;
const SID = 's_jiutian';

// 0. 没有核实售价时不写默认固定价（旧版把梦江南交易行价当商店价写了 40 种）。
assert.equal(Object.keys(C.defaultFixedPrices()).length, 0, '没有已核实 NPC 售价时没有默认固定价');
// 下面模拟 item-access-source.json 的 vendorPrices 已核实 2 种 NPC 售价（build-access-data 写成 access.p）。
A.items.bairanxian.p = 3.2;
A.items.bairanxian.pv = '2026-12-20';
A.items.m_m_5_10176.p = 0.5;
C.Store.init();

// 1. 默认固定价：只收录已核实 NPC 售价的金币商店材料
assert.equal(Object.keys(C.Store.state.fixedPrices).length, 2, '默认固定价只有已核实售价的 2 种');
assert.equal(C.Store.fixedPrice('bairanxian').v, 3.2, '百染线默认固定为核实价');
assert.equal(C.Store.fixedPrice('bairanxian').default, true);
assert.ok(C.Store.fixedPrice('m_m_5_10176'), '炼火石应默认固定');
assert.equal(C.Store.fixedPrice('m_m_5_89171'), null, '藤椒售价待核，不写默认固定价');
assert.equal(C.Store.fixedPrice('m_m_5_32014'), null, '今朝醉售价待核，不写默认固定价');
assert.equal(C.Store.fixedPrice('m_m_5_30835'), null, '代币商店物品不默认固定');

// 1b. 旧版默认固定价迁移：用户没改过的 default:true（按梦江南交易行价写入）清掉，已核实的刷新为核实价；
//     用户新增或改过的（default:false）与旧格式（无 default / 纯数字）原样保留。
{
  const legacy = JSON.parse(JSON.stringify(C.Store.state));
  legacy.fixedPrices = {
    m_m_5_89171: { v: 10.79, source: '主城炭火商', default: true, updatedAt: 1 },
    m_m_5_10173: { v: 30, source: '主城针线商', default: true, updatedAt: 1 },
    m_m_5_31995: { v: 7.5, source: '手动', default: false, updatedAt: 2 },
    m_m_5_10172: { v: 4.4, source: '主城炭火商' },
    m_m_5_10176: 12,
    bairanxian: { v: 3.25, source: '主城针线商', default: true, updatedAt: 3 }
  };
  const migrated = C.Store.normalize(legacy);
  assert.equal(migrated.fixedPrices.m_m_5_89171, undefined, '没改过的藤椒默认价（梦江南交易行价）清掉');
  assert.equal(migrated.fixedPrices.m_m_5_10173, undefined, '没改过的百股线默认价清掉');
  assert.deepEqual([migrated.fixedPrices.m_m_5_31995.v, migrated.fixedPrices.m_m_5_31995.default], [7.5, false], '用户改过的保留');
  assert.equal(migrated.fixedPrices.m_m_5_10172.v, 4.4, '旧格式（无 default）保留');
  assert.equal(migrated.fixedPrices.m_m_5_10176.v, 12, '纯数字旧格式保留');
  assert.deepEqual([migrated.fixedPrices.bairanxian.v, migrated.fixedPrices.bairanxian.default], [3.2, true], '已核实的默认价刷新为核实价');
  const again = C.Store.normalize(JSON.parse(JSON.stringify(migrated)));
  assert.deepEqual(again.fixedPrices, migrated.fixedPrices, '迁移幂等');
}

// 2. 固定价优先于本服行情
const bairan = C.Store.fixedPrice('bairanxian');
const unit = C.Calc.unitCost('bairanxian', { serverId: SID, basis: 'market' });
assert.equal(unit.source, 'fixed');
assert.equal(unit.value, bairan.v);
assert.ok(C.Store.price(SID, 'bairanxian').v > bairan.v, '测试服百染线行情应高于固定价');

// 3. 手动校正固定物品会写回固定价（并标记为用户改过），不写本服行情
const marketBefore = C.Store.price(SID, 'bairanxian').v;
C.Store.setPrice(SID, 'bairanxian', 9.99);
assert.equal(C.Store.fixedPrice('bairanxian').v, 9.99, '手动校正应更新固定价');
assert.equal(C.Store.fixedPrice('bairanxian').default, false, '改过的默认价变成用户固定价');
assert.equal(C.Store.normalize(JSON.parse(JSON.stringify(C.Store.state))).fixedPrices.bairanxian.v, 9.99, '改过的默认价迁移后保留');
assert.equal(C.Store.price(SID, 'bairanxian').v, marketBefore, '不应改动本服行情价');

// 4. 行情更新不影响固定价
const before = C.Store.fixedPrice('bairanxian').v;
D.serverPrices[SID].bairanxian = 88.88;
D.items.find((i) => i.id === 'bairanxian').base = 66.66;
assert.equal(C.Store.fixedPrice('bairanxian').v, before, '行情/base 变化不应覆盖固定价');
assert.equal(C.Calc.unitCost('bairanxian', { serverId: SID, basis: 'market' }).value, before);

// 5. 开关：取消后按商店/行情；重新加入
assert.equal(C.Store.toggleFixedPrice('bairanxian', false), true);
assert.equal(C.Store.fixedPrice('bairanxian'), null);
assert.equal(C.Calc.unitCost('bairanxian', { serverId: SID, basis: 'market' }).source, 'vendor');
assert.equal(C.Store.toggleFixedPrice('bairanxian', true), true);
assert.deepEqual([C.Store.fixedPrice('bairanxian').v, C.Store.fixedPrice('bairanxian').default], [3.2, false], '重新加入按核实售价写入用户固定价');
// 售价待核的材料加入固定价时，来源标明是待核估价，不冒充核实售价。
assert.equal(C.Store.toggleFixedPrice('m_m_5_89171', true), true);
assert.match(C.Store.fixedPrice('m_m_5_89171').source, /待核估价/);
C.Store.removeFixedPrice('m_m_5_89171');

// 6. 删除后不会被 normalize 重新写回
C.Store.removeFixedPrice('m_m_5_10176');
assert.equal(C.Store.fixedPrice('m_m_5_10176'), null);
const normalized = C.Store.normalize(JSON.parse(JSON.stringify(C.Store.state)));
assert.equal(normalized.fixedPrices.m_m_5_10176, undefined, '用户删除的默认项不应被重新写回');

// 7. 恢复默认：只恢复已核实 NPC 售价的材料
C.Store.resetFixedPrices();
assert.equal(Object.keys(C.Store.state.fixedPrices).length, 2, '恢复默认后应回到已核实的 2 种');
assert.ok(C.Store.fixedPrice('m_m_5_10176'), '恢复默认后炼火石应回来');

// 8. 产物也可固定
const product = D.items.find((i) => i.kind === 'product' && i.base > 0);
C.Store.setFixedPrice(product.id, 123.45, '手动');
const recipe = D.recipes.find((r) => r.kind === 'craft' && r.outputs.some((o) => o.item === product.id));
if (recipe) {
  const calc = C.Calc.recipe(recipe, { serverId: SID, basis: 'market' });
  const out = calc.outputs.find((o) => o.itemId === product.id);
  assert.equal(out.fixed, true);
  assert.equal(out.unit, 123.45);
}

// 9. 自动行情刷新只更新内存，不得写回整份用户状态
// 模拟另一标签页刚把百染线固定价设为 9.99，本页内存仍是旧值 7.77。
C.Store.setFixedPrice('bairanxian', 7.77, '手动');
const otherTab = JSON.parse(storage.raw);
otherTab.fixedPrices.bairanxian.v = 9.99;
storage.raw = JSON.stringify(otherTab);
storage.writes = 0;
let saveCalls = 0;
const originalSave = C.Store.save.bind(C.Store);
C.Store.save = function () {
  saveCalls += 1;
  return originalSave();
};
try {
  const appSource = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  const start = appSource.indexOf('function mergePriceData(next) {');
  const end = appSource.indexOf('\n  function renderAfterDataSync()', start);
  assert.ok(start >= 0 && end > start, '找不到 mergePriceData');
  sb.DATA = D;
  sb.C = C;
  sb.isDevDeployment = () => false;
  sb.window.JX3Trends = { invalidate: () => {} };
  const merge = vm.runInContext('(' + appSource.slice(start, end).trim() + ')', sb);
  const nextBase = 123.45;
  const next = {
    meta: {
      priceUpdatedAt: new Date(Date.now() + 60000).toISOString(),
      catalogVersion: D.meta.catalogVersion,
      seedVersion: D.meta.seedVersion
    },
    serverPrices: JSON.parse(JSON.stringify(D.serverPrices || {})),
    items: D.items.map((it) => ({
      id: it.id,
      base: it.id === 'bairanxian' ? nextBase : it.base,
      priceSource: it.priceSource
    }))
  };
  assert.equal(merge(next), true, '应能合并新行情');
  assert.equal(saveCalls, 0, '自动行情更新不得保存整份用户状态');
  assert.equal(JSON.parse(storage.raw).fixedPrices.bairanxian.v, 9.99, '自动行情更新不得覆盖另一标签页的固定价');
  assert.equal(C.Store.fixedPrice('bairanxian').v, 7.77, '本页内存中的固定价保持不变');
  assert.equal(C.Calc.unitCost('bairanxian', { serverId: SID, basis: 'market' }).value, 7.77, '计算仍使用固定价');
  assert.equal(D.items.find((i) => i.id === 'bairanxian').base, nextBase, '行情基准价仍更新到目录');
  assert.equal(C.Store.state.items.find((i) => i.id === 'bairanxian').base, nextBase, '页面内存目录同步新基准价');
} finally {
  C.Store.save = originalSave;
}

console.log('PASS: fixed prices verified-only defaults, legacy default cleanup, priority, manual writeback, toggle, reset, output, auto sync never overwrites');
