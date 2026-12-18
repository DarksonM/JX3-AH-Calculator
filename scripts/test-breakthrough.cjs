/* Run: node scripts/test-breakthrough.cjs */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const createModel = require('../miniapp/src/shared/breakthrough-model');
const catalog = require('../miniapp/src/shared/catalog.json');
const data = require('../miniapp/src/shared/breakthrough.json');
const mapping = require('./jx3-item-map.json');
const experienceModel = require('../miniapp/src/shared/experience-model.json');
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, `${a} != ${b}`);

// Hand-computable fixtures for the best net gold route.
const named = catalog.items.filter(i => mapping[i.name]).slice(0, 3);
function fixture() {
  const cat = { meta: {}, items: named, skills: [{ id: 'duanzao', name: '锻造', type: 'craft' }], serverPrices: { test: { [named[0].id]: 5, [named[1].id]: 10, [named[2].id]: 7 } } };
  const bt = { meta: { levelCap: 50, expModel: { base: 500, step: 25 } }, items: named.map(i => ({ n: i.name, k: mapping[i.name] })), recipes: [
    // 制造固定 1 精力 = 2 经验：e=10 → 单次 20 经验（x 字段已不参与计算）。
    { i: 1, s: 'duanzao', n: '低收益配方', l: 1, x: 500, e: 10, m: [[0, 1]], o: [[1, 1, 1, 1]] },
    { i: 2, s: 'duanzao', n: '中收益配方', l: 1, x: 500, e: 10, m: [[0, 1]], o: [[1, 5, 5, 1]] },
    { i: 3, s: 'duanzao', n: '高收益配方', l: 1, x: 500, e: 10, m: [[0, 1]], o: [[1, 8, 12, 1]] },
    { i: 4, s: 'duanzao', n: '低档省金币配方', l: 1, x: 250, e: 10, m: [[0, 1]], o: [[1, 2, 2, 1]] },
    { i: 5, s: 'duanzao', n: '高档省金币配方', l: 1, x: 50, e: 10, m: [[0, 1]], o: [[1, 180 / 19, 180 / 19, 1]] }
  ], gates: { duanzao: [30, 35, 40, 45].map(l => ({ l, n: '晋秩', r: [[2, 1]] })) }, prices: { test: [99, 99, 99] } };
  const state = { serverId: 'test', settings: { basis: 'market', taxRate: .05 }, prices: {} };
  return { cat, bt, state, model: createModel(bt, cat, () => state) };
}
{
  const { model } = fixture();
  assert.equal(model.priceOfIndex(0).v, 5, 'script quote is used when the user has not set a price');
  // 金币最优不再分三档：任一 mode 都在全部可用配方里取净花费最少的路线
  const gold = model.analyze('duanzao', 'gold', 'mid');
  const goldLow = model.analyze('duanzao', 'gold', 'low');
  assert.equal(gold.levels[0].recipe.i, 3);
  assert.equal(goldLow.levels[0].recipe.i, 3, 'mode no longer changes the gold route');
  near(gold.levels[0].profit, 2250);
  assert.equal(gold.levels[0].band, null, '金幣路線不再產出收益比檔位');
  near(gold.levels[0].econ.outs[0].qty, 10, 'route uses midpoint output (8..12 → 10)');
  const mid = gold;
  assert.equal(mid.gates.length, 4);
  assert.equal(mid.experience.length, 49);
  assert.equal(model.expToNext(50), null);
  assert.deepEqual(mid.phases.map(p => p.exp), [24650, 29250]);
  assert.equal(mid.totals.gateCost, 28);
  near(mid.totals.total, mid.phases[0].total + mid.phases[1].total);
  for (const level of [30, 35, 40, 45]) {
    const idx = mid.routes.findIndex(r => r.kind === 'gate' && r.level === level);
    assert.equal(mid.routes[idx - 1].to, level);
    assert.equal(mid.routes[idx + 1].from, level);
  }
}
{
  // 不再有收益比档位：只要还有一个有报价的配方，金币最优就能选出路线
  const { cat, bt } = fixture();
  bt.recipes = bt.recipes.filter(r => r.i !== 2);
  const model = createModel(bt, cat, () => ({ serverId: 'test', settings: { basis: 'market', taxRate: .05 } }));
  const gold = model.analyze('duanzao', 'gold', 'mid');
  assert.ok(gold.levels[0].recipe, 'gold route still resolves without the former mid-band recipe');
  assert.equal(model.analyze('duanzao', 'energy').enough, true);
}
{
  const { model, cat, bt } = fixture();
  delete cat.serverPrices.test[named[2].id];
  assert.equal(model.priceOfIndex(2).v, 99, 'same-server breakthrough snapshot supplements primary quotes');
  bt.prices.test[2] = null;
  const r = model.analyze('duanzao', 'gold');
  assert.equal(r.gates[0].cost, null);
  assert.equal(r.gates[0].items[0].sub, null);
  assert.equal(r.gates[0].missingItems[0].name, named[2].name);
  assert.equal(r.totals.gateCost, null);
  assert.equal(r.totals.total, null);
  assert.equal(r.phases[0].total, null);
  assert.equal(r.enough, false);
  delete cat.serverPrices.test[named[1].id];
  bt.prices.test[1] = null;
  const incomplete = model.analyze('duanzao', 'gold');
  assert.equal(incomplete.totals.missingLevels, 49, 'unpriced output cannot become zero revenue');
  assert.equal(incomplete.totals.profit, null);
  assert.equal(incomplete.totals.energy, null);
  const energy = model.analyze('duanzao', 'energy');
  assert.equal(energy.enough, true, 'prices must not disqualify the lowest-energy route');
  assert.ok(energy.totals.energy > 0);
  assert.equal(energy.totals.profit, null);
  assert.equal(energy.totals.total, null);
}
{
  const { cat, bt } = fixture();
  bt.recipes.push({ i: 6, s: 'duanzao', n: '自制任务材料', l: 1, x: 10, e: 5, m: [[0, 1]], o: [[2, 1, 1, 1]] });
  delete cat.serverPrices.test[named[2].id];
  bt.prices.test[2] = null;
  const model = createModel(bt, cat, () => ({ serverId: 'test', settings: { basis: 'min', taxRate: .05 } }));
  const gate = model.analyze('duanzao', 'gold').gates[0];
  assert.equal(gate.items[0].craft, 5, 'self-craft cost remains available as a reference');
  assert.equal(gate.items[0].missing, true, 'unpriced task materials must still be called out under the min-cost basis');
  assert.equal(gate.cost, null);
}
{
  // 用户价格：固定价 > 手动校准价 > 本服脚本报价；固定价不被「取最低」的自制成本顶掉。
  const items = [0, 1, 2].map(i => ({ n: named[i].name, k: mapping[named[i].name] }));
  const cat = { meta: {}, items: named, skills: [{ id: 'duanzao', name: '锻造', type: 'craft' }], serverPrices: { test: { [named[0].id]: 5, [named[1].id]: 10, [named[2].id]: 7 } } };
  const bt = { meta: { levelCap: 50, expModel: { base: 500, step: 25 } }, items, recipes: [
    { i: 1, s: 'duanzao', n: '消耗材料', l: 1, x: 1, e: 10, m: [[0, 2]], o: [[1, 1, 1, 1]] },
    // 自制材料的配方挂在别的技艺下，只用来验证「取最低」口径
    { i: 2, s: 'shennong', n: '自制材料', l: 1, x: 1, e: 10, m: [[2, 1]], o: [[0, 1, 1, 1]] }
  ], gates: { duanzao: [] }, prices: { test: [] } };
  const state = { serverId: 'test', settings: { basis: 'market', taxRate: .05 }, prices: { test: { [named[0].id]: 9 } } };
  const manual = createModel(bt, cat, () => state);
  assert.equal(manual.priceOfIndex(0).v, 9, 'manual price overrides the script quote');
  assert.equal(manual.priceOfIndex(0).src, 'manual');
  assert.equal(manual.priceOfIndex(2).v, 7, 'items without a user price keep the script quote');
  state.fixedPrices = { [named[0].id]: { v: 20, source: '手动' } };
  const fixed = createModel(bt, cat, () => state);
  assert.equal(fixed.priceOfIndex(0).v, 20, 'fixed price overrides the manual price');
  assert.equal(fixed.priceOfIndex(0).src, 'fixed');
  state.settings.basis = 'min';
  const fixedMin = createModel(bt, cat, () => state).analyze('duanzao', 'gold');
  near(fixedMin.levels[0].econ.mats[0].unit, 20, 'a fixed price is never replaced by a cheaper self-craft');
  delete state.fixedPrices;
  const manualMin = createModel(bt, cat, () => state).analyze('duanzao', 'gold');
  near(manualMin.levels[0].econ.mats[0].unit, 7, 'the min basis still compares self-craft for manual prices');
}
{
  // 突破模型也必须读取全局产出修正/暴击率。
  const { model, state } = fixture();
  state.settings.outputQtyMultiplier = 2;
  state.settings.critRate = 0.5;
  const r = model.analyze('duanzao', 'gold', 'mid');
  near(r.levels[0].econ.outs[0].qty, 30, '突破产出应叠加普通修正与暴击率');
}
{
  // 神农固定路线（2026-12-05）：甘草固定价再高也不改路线，金币/精力都走木料→鱼腥草。
  const state = {
    serverId: catalog.servers[0].id,
    settings: { basis: 'market', taxRate: .05 },
    prices: {},
    fixedPrices: { gancao: { v: 10000, source: '手动' } }
  };
  const model = createModel(data, catalog, () => state);
  for (const strategy of ['gold', 'energy']) {
    const r = model.analyze('shennong', strategy, 'mid');
    assert.match(r.levels.find((x) => x.from === 10).name, /木料/, '固定路线下 1–30 级只采木料');
    assert.match(r.levels.find((x) => x.from === 40).name, /鱼腥草/, '固定路线下 31–50 级只采鱼腥草');
  }
}
{
  // 目录 id 后缀就是 JX3BOX key：QUOTE_KEYS 未收录该名字时，仍应使用当日报价，而不是旧快照。
  const name = '测试·同key后缀';
  const makeCat = (id, quote) => ({ meta: { priceUpdatedAt: '2026-12-02T00:00:00+08:00' }, items: [{ id, name }], skills: [], serverPrices: { test: { [id]: quote } } });
  const bt = { meta: { levelCap: 50, expModel: { base: 500, step: 25 } }, items: [{ n: name, k: '9_999999' }], recipes: [], gates: {}, prices: { test: [99] } };
  const getState = () => ({ serverId: 'test', settings: { basis: 'market', taxRate: .05 } });
  const same = createModel(bt, makeCat('m_x_9_999999', 12), getState);
  assert.equal(same.priceOfIndex(0).v, 12, 'catalog id suffix matching the breakthrough key must use the current quote');
  assert.equal(same.priceOfIndex(0).src, 'catalog-jx3box');
  const other = createModel(bt, makeCat('m_x_9_888888', 12), getState);
  assert.equal(other.priceOfIndex(0).v, 99, 'a different catalog key must not borrow the quote');
  assert.equal(other.priceOfIndex(0).src, 'breakthrough-jx3box');
}
{
  // 目录去重后（2026-12-18）：优先 gameKey；缺 gameKey 时从 ID 推导，只去掉第三段数字后缀。
  const getState = () => ({ serverId: 'test', settings: { basis: 'market', taxRate: .05 }, fixedPrices: { m_x_7_112790_2: { v: 30 } } });
  const cat = { meta: {}, skills: [], items: [
    { id: 'm_x_5_30842', name: '紫苏' },
    { id: 'm_x_7_112790_2', name: '无观鞋·内·荒' },
    { id: 'm_x_7_112789', name: '无观鞋·内·荒' },
    { id: 'm_x_9_1', gameKey: '9_2', name: '换 key 物品' }
  ], serverPrices: { test: { m_x_5_30842: 4, m_x_7_112789: 21, m_x_9_1: 8 } } };
  const bt = { meta: { levelCap: 50, expModel: { base: 500, step: 25 } }, recipes: [], gates: {}, prices: { test: [1, 2, 3, 4, 5] }, items: [
    { n: '紫苏', k: '5_30842' }, { n: '无观鞋·内·荒', k: '7_112790' }, { n: '无观鞋·内·荒', k: '7_112789' },
    { n: '换 key 物品', k: '9_2' }, { n: '换 key 物品', k: '9_1' }
  ] };
  const model = createModel(bt, cat, getState);
  const at = (i) => [model.priceOfIndex(i).v, model.priceOfIndex(i).src];
  assert.deepEqual(at(0), [4, 'catalog-jx3box'], '5_30842 keeps its two-segment key');
  assert.deepEqual(at(1), [30, 'fixed'], 'm_x_7_112790_2 maps to key 7_112790, so its fixed price applies');
  assert.deepEqual(at(2), [21, 'catalog-jx3box'], 'the same-name sibling 7_112789 keeps its own quote');
  assert.deepEqual(at(3), [8, 'catalog-jx3box'], 'gameKey wins over the id-derived key');
  assert.deepEqual(at(4), [5, 'breakthrough-jx3box'], 'the id-derived key is ignored when gameKey exists');
}
{
  // 商店口径：金币商店材料 / 晋秩材料买入按已核实 NPC 售价；未核实时按目录各服报价最低值估算（售价待核），
  // 全服无报价为缺价；用户手动价仍优先；代币商店按行情；产出卖价和「全按交易行」参考价不变。
  const { cat, bt, state } = fixture();
  cat.serverPrices.other = { [named[0].id]: 3, [named[2].id]: 6 };
  const access = { items: { [named[0].id]: { t: 'vendor', v: 1, c: 'gold', s: '测试商店' }, [named[2].id]: { c: 'gold', s: '测试商店' } } };
  const model = createModel(bt, cat, () => state, () => access);
  const buy = (i) => [model.buyPriceOfIndex(i).v, model.buyPriceOfIndex(i).src];
  assert.deepEqual(buy(0), [3, 'vendor-pending'], 'pending vendor material uses the cross-server minimum');
  assert.equal(model.priceOfIndex(0).v, 5, 'the market/sale price is unchanged');
  const r = model.analyze('duanzao', 'gold', 'mid');
  assert.deepEqual([r.levels[0].econ.mats[0].unit, r.levels[0].econ.mats[0].src], [3, 'vendor-pending'], 'recipe materials are bought at the vendor estimate');
  assert.deepEqual([r.gates[0].items[0].unit, r.gates[0].items[0].src, r.gates[0].items[0].market], [6, 'vendor-pending', 7], 'gate items too; the market column stays the plain quote');
  access.items[named[0].id].p = 2;
  assert.deepEqual(buy(0), [2, 'vendor'], 'a verified NPC price wins');
  // 「取最低」口径与网页 core.js 一致：商店价高于本服行情时按行情买入；「行情」口径仍按商店价。
  access.items[named[0].id].p = 8;
  access.items[named[2].id].p = 9;
  state.settings.basis = 'min';
  const cheap = model.analyze('duanzao', 'gold', 'mid');
  assert.deepEqual([cheap.levels[0].econ.mats[0].unit, cheap.levels[0].econ.mats[0].src], [5, 'catalog-jx3box'], 'the min basis buys from the market when it is cheaper than the shop');
  assert.deepEqual([cheap.gates[0].items[0].unit, cheap.gates[0].items[0].src], [7, 'catalog-jx3box'], 'gate items follow the same min comparison');
  state.settings.basis = 'market';
  const shopFirst = model.analyze('duanzao', 'gold', 'mid');
  assert.deepEqual([shopFirst.levels[0].econ.mats[0].unit, shopFirst.gates[0].items[0].unit], [8, 9], 'the market basis keeps the shop price');
  access.items[named[0].id].p = 2;
  delete access.items[named[2].id].p;
  state.prices = { test: { [named[0].id]: { v: 9 } } };
  assert.deepEqual(buy(0), [9, 'manual'], 'a manual price still overrides the vendor price');
  state.prices = {};
  access.items[named[0].id].c = 'token';
  assert.deepEqual(buy(0), [5, 'catalog-jx3box'], 'token shops are priced at the market quote');
  access.items[named[0].id].c = 'gold';
  delete access.items[named[0].id].p;
  delete cat.serverPrices.test[named[0].id];
  delete cat.serverPrices.other[named[0].id];
  assert.deepEqual(buy(0), [null, 'vendor-pending'], 'no quote on any server means missing, not the snapshot');
}
{
  const { model, bt } = fixture();
  bt.recipes[0].o[0] = [1, 1, 5, .5];
  bt.recipes.splice(1);
  near(model.analyze('duanzao', 'gold', 'mid').levels[0].econ.outs[0].qty, 1.5);
  // 单次经验 = 2×精力 = 20，所以 1→30 阶段要 25 次，总利润是单次的 25 倍
  near(model.analyze('duanzao', 'gold', 'mid').levels[0].profit, 231.25);
}

{
  const cat = {
    meta: {}, skills: [{ id: 'shennong', type: 'gather' }],
    items: [{ id: 'herbA', name: '草药甲' }, { id: 'herbB', name: '草药乙' }],
    serverPrices: { test: { herbA: 8, herbB: 12 }, other: { herbA: 6, herbB: 12 } },
    recipes: [
      { name: '甲', kind: 'gather', skillId: 'shennong', level: 1, energy: 40, outputs: [{ item: 'herbA', qty: 1, qtyMin: 1, qtyMax: 3, chance: 0.5 }] },
      { name: '乙', kind: 'gather', skillId: 'shennong', level: 1, energy: 50, outputs: [{ item: 'herbB', qty: 1 }] }
    ]
  };
  const bt = { meta: { expModel: { base: 1650, step: 0 } }, gates: {}, prices: {} };
  const state = { serverId: 'test', settings: { taxRate: 0.1 }, fixedPrices: {} };
  const model = createModel(bt, cat, () => state);
  const gold = (level) => model.analyze('shennong', 'gold').levels[level - 1];
  assert.equal(gold(30).name, '乙');
  state.fixedPrices.herbA = { v: 10 };
  assert.equal(gold(29).name, '乙', '30 级前两点为 13 次×9 与 11 次×10.8');
  const after30 = gold(30);
  assert.equal(after30.name, '甲', '30 级后两点为 21 次×9 与 17 次×10.8');
  assert.equal(after30.exp, 80);
  assert.equal(after30.count, 21);
  near(after30.profit, 189, '固定价 × 区间中点 × 掉率 × 税后比例 × 采集次数');
  state.serverId = 'other';
  assert.equal(gold(30).name, '甲', '固定价在切服后继续生效');
  state.fixedPrices.herbA.v = 6;
  assert.equal(gold(30).name, '乙', '修改固定价后重新比较路线');
  delete state.fixedPrices.herbA;
  assert.equal(gold(30).name, '乙', '取消固定价后恢复该服行情');
  const unknownPlan = { ...bt, meta: { ...bt.meta, gatherPlans: {
    shennong: [{ from: 1, to: 50, points: [{ name: '未知产物', energy: 40 }, { name: '乙', energy: 50 }] }]
  } } };
  const planModel = createModel(unknownPlan, cat, () => state);
  assert.equal(planModel.analyze('shennong', 'gold').levels[0].name, '乙');
  cat.serverPrices.other = {};
  const unknown = planModel.analyze('shennong', 'gold').levels[0];
  assert.ok(unknown.count > 0, '缺价仍保留采集次数');
  assert.equal(unknown.profit, null, '未知产物与缺价都不能算成零收益');
}
{
  const namesake = '同名装备';
  const exact = { id: 'm_x_7_12345', name: namesake };
  const different = { id: 'm_x_7_12346', name: namesake };
  const bt = { items: [{ n: namesake, k: '7_12345' }], gates: {}, prices: { test: [3] } };
  const state = { serverId: 'test', fixedPrices: { [different.id]: { v: 999 } } };
  const model = createModel(bt, { items: [exact, different], meta: {} }, () => state);
  assert.equal(model.priceOfIndex(0).v, 3, '同名的另一件装备固定价不能串价');
  state.fixedPrices[exact.id] = { v: 10 };
  assert.equal(model.priceOfIndex(0).v, 10, '固定价按物品 key 精确命中');
}
{
  const { state, bt, cat } = fixture();
  bt.recipes.splice(2);
  bt.recipes[1].o[0] = [2, 2, 4, 0.5];
  const model = createModel(bt, cat, () => state);
  const gold = () => model.analyze('duanzao', 'gold');
  assert.equal(gold().levels[0].recipe.i, 2);
  state.fixedPrices = { [named[1].id]: { v: 20 }, [named[2].id]: { v: 8 } };
  assert.equal(gold().levels[0].recipe.i, 1, '固定产物价改变制造路线');
  assert.equal(gold().gates[0].cost, 8, '突破交付按固定价');
  near(gold().totals.total, gold().totals.profit - 32);
  state.fixedPrices[named[2].id].v = 15;
  assert.equal(gold().levels[0].recipe.i, 2);
  near(gold().levels[0].econ.gross, 22.5);
  delete state.fixedPrices[named[2].id];
  assert.equal(gold().levels[0].recipe.i, 1);
  assert.equal(gold().gates[0].cost, 7);
}

// All servers, skills, strategies and yield scenarios: no hidden unknown totals,
// no routes crossing gates, and phase sums conserve each complete route's totals.
assert.deepEqual(data.meta.expModel, experienceModel, 'regeneration must retain the calibrated observations');
{
  const model = createModel(data, catalog, () => ({ serverId: catalog.servers[0].id, settings: { basis: 'market', taxRate: .05 } }));
  const rows = model.experienceRows();
  // 1→2 至 30→31 全部为用户实测值，不再有插值区间（“升到 N 级”的表行 = (N-1)→N）。
  const MEASURED = [250, 390, 510, 640, 770, 890, 1030, 1150, 1280, 1360, 1370, 1390, 1400, 1410, 1420, 1430, 1440, 1450, 1500, 1510, 1520, 1530, 1540, 1550, 1600, 1610, 1620, 1630, 1640, 1650];
  for (let level = 1; level <= 30; level++) {
    assert.equal(model.expToNext(level), MEASURED[level - 1], 'measured threshold ' + level + ' must be exact');
    assert.equal(rows[level - 1].source, 'observed');
    assert.equal(rows[level - 1].estimated, false);
  }
  assert.equal(model.expToNext(2), 390);
  assert.equal(model.expToNext(12), 1390);
  // 30 级起采集/制造分表：采集（庖丁）30→50 合计 35,840，制造（烹饪）48,580
  assert.equal(model.expToNext(31), 1660, 'gather 31→32');
  assert.equal(model.expToNext(49), 1940, 'gather 49→50');
  assert.equal(model.expToNext(31, 'craft'), 2290, 'craft 31→32');
  assert.equal(model.expToNext(49, 'craft'), 2580, 'craft 49→50');
  const sumFrom30 = (kind) => model.experienceRows(kind).filter(r => r.from >= 30).reduce((s, r) => s + r.need, 0);
  assert.equal(sumFrom30('gather'), 35840, 'gather 30→50 total');
  assert.equal(sumFrom30('craft'), 48580, 'craft 30→50 total');
  assert.equal(rows.filter(r => r.source === 'interpolated').length, 0);
  assert.equal(rows.filter(r => r.source === 'extrapolated').length, 0, '30→50 now observed');
  assert.equal(rows[28].cumulative, 36830, '达到 30 级的累计经验');
  assert.equal(rows[29].cumulative, 38480, '30→31 是独立一段');
  for (const strategy of ['energy', 'effort']) {
    const reference = model.analyze('duanzao', strategy, 'mid');
    for (const mode of ['low', 'high']) {
      const result = model.analyze('duanzao', strategy, mode);
      assert.equal(result.mode, 'mid');
      assert.deepEqual(result.totals, reference.totals, 'non-gold strategies must not create three different yield routes');
      assert.deepEqual(result.levels.map(x => [x.recipe && x.recipe.i, x.count]), reference.levels.map(x => [x.recipe && x.recipe.i, x.count]));
    }
  }
  for (let i = 1; i < rows.length; i++) assert.ok(rows[i].need >= rows[i - 1].need);
  // Rounding applies only to inferred values, never a future observation such as 255.
  const custom = JSON.parse(JSON.stringify(data));
  custom.meta.expModel.observations[0].exp = 255;
  const customModel = createModel(custom, catalog, () => ({}));
  assert.equal(customModel.expToNext(1), 255);
  custom.meta.expModel.observations[1].level = 1;
  assert.throws(() => createModel(custom, catalog, () => ({})), /Invalid experience observations/);
}
{
  // 神农 / 采金固定采集路线：1–30 木料·铜矿，31–50 鱼腥草·金沙（2026-12-05 用户指定）
  const state = { serverId: catalog.servers[0].id, settings: { basis: 'market', taxRate: 0.05 } };
  const model = createModel(data, catalog, () => state);
  const routeAt = (skill, from, strategy) => {
    const row = model.analyze(skill, strategy).levels.find((item) => item.from === from);
    assert.ok(row, `${skill} 缺少 ${from} 级路线`);
    return row;
  };
  for (const strategy of ['energy', 'gold']) {
    for (const from of [1, 29, 30]) assert.match(routeAt('shennong', from, strategy).name, /木料/, `神农 ${from} 级应采木料`);
    for (const from of [31, 32, 49]) assert.match(routeAt('shennong', from, strategy).name, /鱼腥草/, `神农 ${from} 级应采鱼腥草`);
    for (const from of [1, 29, 30]) assert.match(routeAt('caijin', from, strategy).name, /铜矿/, `采金 ${from} 级应采铜矿`);
    for (const from of [31, 32, 49]) assert.match(routeAt('caijin', from, strategy).name, /金沙/, `采金 ${from} 级应采金沙`);
  }
}
let cases = 0;
for (const server of catalog.servers) {
  const state = { serverId: server.id, settings: { basis: 'market', taxRate: .05 } };
  const model = createModel(data, catalog, () => state);
  for (const skill of catalog.skills) for (const strategy of ['gold', 'energy', 'effort']) for (const mode of ['low', 'mid', 'high']) {
    const r = model.analyze(skill.id, strategy, mode);
    const gather = skill.type === 'gather';
    const expectedExp = gather ? 72670 : 85410;
    const expectedPhase2 = gather ? 35840 : 48580;
    assert.equal(r.gates.length, 4);
    assert.equal(r.levels.length, 49);
    assert.equal(r.totals.exp, expectedExp);
    assert.deepEqual(r.phases.map(p => p.exp), [36830, expectedPhase2]);
    for (const level of r.levels) if (level.econ) {
      assert.equal(level.count, Math.ceil(level.need / level.exp), 'new thresholds must drive actual crafting counts');
      if (gather && level.from >= 30) assert.equal(level.exp, level.energy * 2, '30 级后采集 1 精力 = 2 经验');
    }
    // 有实测秒刷点配置的技艺（庖丁）由 GATHER_PLANS 指定路线，这里不按目录点推算
    if (strategy === 'energy' && mode === 'mid' && !(data.meta.gatherPlans || {})[skill.id]) {
      const gatherLevels = data.meta.gatherLevels || {};
      const gatherLevelOf = (x) => { for (const k of Object.keys(gatherLevels)) { if (String(x.name).indexOf(k) !== -1) return gatherLevels[k]; } return x.level; };
      const extras = (skill.type === 'gather' ? ((data.meta.gatherExtras || {})[skill.id] || []) : []);
      const pool = skill.type === 'gather'
        ? catalog.recipes.filter(x => x.kind === 'gather' && x.skillId === skill.id).concat(extras)
        : data.recipes.filter(x => x.s === skill.id);
      for (const level of r.levels) {
        // 精力→经验按实测比例：采集 30 级前 40 精力=128 经验（3.2/精力），30 级后 1 精力=2 经验；制造 1 精力=2 经验
        const rate = skill.type === 'gather' ? (level.from >= 30 ? 2 : 3.2) : 2;
        const usable = pool.filter(x => skill.type === 'gather' ? gatherLevelOf(x) <= level.from : x.l <= level.from);
        if (!usable.length) continue;
        if (skill.type === 'gather') {
          // 采集按「当前最高可用采集点」走，不是最小精力
          const node = usable.slice().sort((a, b) => gatherLevelOf(b) - gatherLevelOf(a))[0];
          assert.equal(level.totalEnergy, Math.ceil(level.need / (node.energy * rate)) * node.energy, 'gather route uses the highest unlocked node');
        } else {
          const possible = usable.map(x => Math.ceil(level.need / (x.e * rate)) * x.e);
          assert.equal(level.totalEnergy, Math.min(...possible), 'minimum-energy choice must be absolute, independent of any quote or income ratio');
        }
      }
    }
    for (const row of r.routes.filter(x => x.kind === 'level')) assert.ok(!model.GATE_LEVELS.some(g => row.from < g && row.to > g));
    if (r.enough) {
      for (const k of ['profit', 'gateCost', 'total', 'energy', 'crafts', 'outValue']) { if (r.totals[k] == null) assert.ok(r.phases.some(p => p[k] == null)); else near(r.totals[k], r.phases[0][k] + r.phases[1][k]); }
    } else assert.equal(r.totals.total, null);
    cases++;
  }
  const summary = model.summary('gold');
  let missingSeen = false;
  for (const row of summary) { if (!row.enough) missingSeen = true; else assert.equal(missingSeen, false); }
  // 采集点有等级限制：采金目录最低 20 级，1–19 级无点可采；庖丁由实测秒刷点覆盖全等级
  assert.equal(model.analyze('caijin', 'energy').totals.missingLevels, 0, 'caijin nodes now cover every level');
  assert.equal(model.analyze('paoding', 'energy').totals.missingLevels, 0, 'paoding plan covers every level');
}
// Both browser bundles must contain the exact same model and expose working adapters.
const source = fs.readFileSync('miniapp/src/shared/breakthrough-model.js', 'utf8');
for (const base of ['assets', 'minitool/assets']) {
  assert.equal(fs.readFileSync(`${base}/breakthrough-model.js`, 'utf8'), source);
  const ctx = { window: { JX3Breakthrough: data, JX3Data: catalog, JX3Core: { Store: { state: { serverId: catalog.servers[0].id, settings: { basis: 'market', taxRate: .05 } } } } } };
  vm.runInNewContext(source, ctx);
  vm.runInNewContext(fs.readFileSync(`${base}/breakthrough.js`, 'utf8'), ctx);
  assert.equal(ctx.window.JX3BT.analyze('duanzao', 'gold').totals.exp, 85410);
  const bundle = { window: {} };
  vm.runInNewContext(fs.readFileSync(`${base}/breakthrough-data.js`, 'utf8'), bundle);
  assert.equal(JSON.stringify(bundle.window.JX3Breakthrough.meta.expModel), JSON.stringify(experienceModel));
}
console.log(`PASS: hand-calculated fixtures, missing quotes, gate boundaries, probability, ${cases} real-data cases and browser adapters.`);
