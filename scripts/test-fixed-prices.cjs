#!/usr/bin/env node
/**
 * 固定价回归：
 *   node scripts/test-fixed-prices.cjs
 *
 * 覆盖默认写入、固定价优先、手动校正写回、开关增删、行情不覆盖、恢复默认。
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
C.Store.init();
const SID = 's_jiutian';

// 1. 默认固定价：40 种金币商店材料
assert.equal(Object.keys(C.Store.state.fixedPrices).length, 40, '默认固定价应为 40 种');
assert.ok(C.Store.fixedPrice('bairanxian'), '百染线应默认固定');
assert.ok(C.Store.fixedPrice('m_m_5_10176'), '炼火石应默认固定');
assert.equal(C.Store.fixedPrice('m_m_5_32014'), null, '今朝醉不在默认固定列表');
assert.equal(C.Store.fixedPrice('m_m_5_30835'), null, '代币商店物品不默认固定');

// 2. 固定价优先于本服行情
const bairan = C.Store.fixedPrice('bairanxian');
const unit = C.Calc.unitCost('bairanxian', { serverId: SID, basis: 'market' });
assert.equal(unit.source, 'fixed');
assert.equal(unit.value, bairan.v);
assert.ok(C.Store.price(SID, 'bairanxian').v > bairan.v, '测试服百染线行情应高于固定价');

// 3. 手动校正固定物品会写回固定价，不写本服行情
const marketBefore = C.Store.price(SID, 'bairanxian').v;
C.Store.setPrice(SID, 'bairanxian', 9.99);
assert.equal(C.Store.fixedPrice('bairanxian').v, 9.99, '手动校正应更新固定价');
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
assert.ok(C.Store.fixedPrice('bairanxian'), '重新加入后应有固定价');

// 6. 删除后不会被 normalize 重新写回
C.Store.removeFixedPrice('m_m_5_10176');
assert.equal(C.Store.fixedPrice('m_m_5_10176'), null);
const normalized = C.Store.normalize(JSON.parse(JSON.stringify(C.Store.state)));
assert.equal(normalized.fixedPrices.m_m_5_10176, undefined, '用户删除的默认项不应被重新写回');

// 7. 恢复默认
C.Store.resetFixedPrices();
assert.equal(Object.keys(C.Store.state.fixedPrices).length, 40, '恢复默认后应回到 40 种');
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

console.log('PASS: fixed prices default 40, priority, manual writeback, toggle, reset, output, auto sync never overwrites');
