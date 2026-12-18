/* Deterministic calculation fixtures shared by the web, minitool and miniapp checks. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const near = (actual, expected, label) =>
  assert.ok(Number.isFinite(actual) && Math.abs(actual - expected) < 1e-8, `${label}: ${actual} != ${expected}`);

const makeRecipe = (id, outputs, materials, fee) => ({
  id, name: id, kind: 'craft', skillId: 'pengren', level: 1, tier: 1, energy: 10, fee, outputs, materials
});
const producer = makeRecipe('producer', [{ item: 'mid', qty: 2, qtyMin: 2, qtyMax: 4, chance: 0.5 }], [{ item: 'raw', qty: 2 }], 2);
const craft = makeRecipe('craft', [
  { item: 'main', qty: 2, qtyMin: 2, qtyMax: 4, chance: 0.5 },
  { item: 'bonus', qty: 2, chance: 0.25 },
  { item: 'never', qty: 1, chance: 0 }
], [{ item: 'mid', qty: 3 }], 1);
const gather = { ...makeRecipe('gather', [{ item: 'bonus', qty: 2, qtyMin: 2, qtyMax: 4, chance: 0.25 }], [], 0), kind: 'gather' };
const quotesA = { raw: 5, mid: 20, main: 30, bonus: 10 };
const quotesB = { raw: 6, mid: 24, main: 40, bonus: 12 };
const catalog = {
  meta: { seedVersion: 'test', priceUpdatedAt: '2026-12-05T12:00:00+08:00', itemAliases: { old_main: 'main', old_raw: 'raw' } },
  skills: [{ id: 'pengren', name: '烹饪', type: 'craft' }],
  tiers: [{ id: 1, name: '凡品' }],
  servers: [{ id: 'a', name: '甲服' }, { id: 'b', name: '乙服' }],
  items: ['raw', 'mid', 'main', 'bonus', 'never'].map((id) => ({
    id, name: id, base: quotesA[id] || 0, kind: ['main', 'bonus', 'never'].includes(id) ? 'product' : 'material',
    skillId: 'pengren', tier: 1
  })),
  serverPrices: { a: quotesA, b: quotesB },
  recipes: [producer, craft, gather],
  stones: [1, 2, 3].map((level) => ({ level, base: 1 }))
};
const pointA = { at: '2026-12-04T12:00:00+08:00', quotes: quotesA, prices: quotesA };
const pointB = { at: '2026-12-05T12:00:00+08:00', quotes: quotesB, prices: quotesB };
const stoneRecipe = {
  id: 'test-stone', mode: 'jackpot', target: 3, primary: 2, fee: 2, energy: 5,
  inputs: [{ level: 1, qty: 2 }],
  outcomes: [{ level: 2, chance: 0.75 }, { level: 3, chance: 0.25 }]
};
const stonePrices = { a: { 1: { v: 10 }, 2: { v: 20 }, 3: { v: 100 } } };

function checkStone(calc) {
  near(calc.outcomeValue, 36, '五行石期望产值');
  near(calc.profitPerAttempt, 14, '五行石单次利润');
  near(calc.costPerTarget, 34, '五行石目标单颗成本');
  near(calc.energyPerTarget, 20, '五行石目标单颗精力');
  near(calc.perEnergyTarget, 2.8, '五行石精力收益');
  near(calc.breakEven.p, (22 - 18) / (90 - 18), '五行石暴击盈亏平衡点');
  assert.equal(calc.breakEven.valid, true);
}

for (const base of ['assets', 'minitool/assets']) {
  const stored = new Map();
  const localStorage = { getItem: (k) => stored.get(k), setItem: (k, v) => stored.set(k, v) };
  const window = { JX3Data: catalog, JX3Access: { items: {} }, __JX3Storage: { get: localStorage.getItem, set: localStorage.setItem } };
  const context = vm.createContext({ window, localStorage });
  const files = ['core.js', 'profit.js', 'landability.js', 'stones.js'];
  if (base === 'assets') files.push('deep.js', 'trends.js');
  for (const file of files) vm.runInContext(read(`${base}/${file}`), context, { filename: file });
  const { JX3Core: { Store, Calc }, JX3Profit: Profit, JX3Landability: Land, JX3Stone: Stone } = window;
  Store.init();
  Store.setServer('a');
  Store.state.settings.taxRate = 0.1;
  const current = (basis = 'market') => Calc.rows({ basis }).find((r) => r.recipe.id === craft.id).calc;
  near(current().outputValueGross, 50, '行情双产物产值');
  near(current('min').materialCost, 24, '自产材料按期望产量分摊');
  assert.equal(current().missingOutputs, 0, '零掉率物品缺价不阻塞');
  near(Profit.evaluate('main', pointA, 0.1).gross, 50, '制作收益与生活技艺的产值一致');
  assert.equal(Profit.skillTop('pengren', pointA, 0.1).length, 1, '同一配方的两个产物只占一个榜位');

  const deepBefore = window.JX3Deep?.analyze([pointA, pointB], { window: 'day' });
  const trendBefore = window.JX3Trends?.itemSeries([pointA, pointB], 'item:main');

  assert.ok(Store.setPrice('a', 'main', 50));
  const previousRev = Store.rev;
  assert.ok(Store.toggleFixedPrice('main', true));
  if (base === 'assets') assert.ok(Store.rev > previousRev);
  assert.equal(Store.fixedPrice('main').v, 50, '启用固定沿用有效的本服手动价格');
  assert.ok(Store.setFixedPrice('bonus', 40));
  assert.ok(Store.setFixedPrice('mid', 30));
  near(current('min').materialCost, 90, '固定材料优先于自制');
  assert.ok(Store.setPrice('a', 'main', 100));
  assert.equal(Store.setFixedPrice('main', 0.001), false, '拒绝保存舍入为零的固定价');
  near(current().outputValueGross, 170, '固定价主产物和副产物各乘一次掉率');
  near(current().outputValue, 153, '全部产物扣一次税');
  near(current().profit, 62, '产值减材料与手续费');
  near(current().perEnergy, 6.2, '精力收益随固定价更新');
  near(Calc.recipe(gather, { basis: 'market' }).outputValueGross, 30, '采集区间与掉率');
  const history = Profit.history('main', [pointA, pointB], 0.1);
  history.forEach(({ ev }) => near(ev.perEnergy, 6.2, '历史制作收益按当前固定价模拟'));
  const cross = Profit.crossServer('main', [{ points: [pointA] }, { points: [pointB] }], [pointA.at, pointB.at], 0.1);
  assert.equal(cross.feasibleCount, 2);
  near(cross.median, 6.2, '跨服中位数按固定价重算');
  near(cross.nodes[1].median, 6.2, '跨服曲线按固定价重算');

  const plan = (calc) => Land.plan([{
    id: craft.id, grade: 'A', skill: 'pengren', outCov: 1, profit: calc.profit,
    energy: calc.energy, perE: calc.perEnergy
  }], 45);
  assert.equal(plan(current()).energyUsed, 40);
  near(plan(current()).profit, 248, '精力组合使用当前利润');
  assert.equal(Land.summary([{ grade: 'A', perE: current().perEnergy }]).A, 1);
  if (deepBefore) {
    assert.ok(deepBefore.recipes.rows.some((r) => r.id === craft.id));
    assert.deepEqual(window.JX3Deep.analyze([pointA, pointB], { window: 'day' }), deepBefore, '深度行情分析不混用固定价');
    assert.equal(trendBefore.length, 2);
    assert.deepEqual(window.JX3Trends.itemSeries([pointA, pointB], 'item:main'), trendBefore, '历史价格走势保持成交报价');
  }

  assert.ok(Store.setServer('b'));
  near(current().profit, 62, '固定价跨区服生效');
  Store.init();
  near(current().profit, 62, '重新加载读取固定价');
  assert.ok(Store.toggleFixedPrice('main', false));
  near(current().outputs[0].unit, 40, '取消固定后恢复当前服行情价');
  assert.ok(Store.setServer('a'));
  near(current().outputs[0].unit, 50, '原区服手动价完整保留');
  assert.ok(Store.setPrice('a', 'bonus', ''));
  assert.equal(Store.fixedPrice('bonus'), null, '清空配方单价会移除固定价');
  assert.ok(Store.removeFixedPrice('mid'));
  near(current('min').materialCost, 24, '移除固定材料后恢复自制比较');
  near(plan(current()).profit, 44, '精力组合随取消固定重算');
  Store.state.fixedPrices.main = 80;
  Store.save();
  Store.init();
  near(current().outputs[0].unit, 80, '兼容数字格式的旧备份');

  const missingMid = { ...pointA, quotes: { raw: 5, main: 30 } };
  const fallback = Profit.evaluate('main', missingMid, 0.1);
  assert.equal(fallback.selfCraft, true);
  near(fallback.cost, 24, '按两次期望产量自造，计入自造手续费');
  near(fallback.energy, 30, '自造精力计入制作收益');
  assert.equal(fallback.outputs.find((o) => o.itemId === 'bonus').sub, null, '缺价副产物保留缺价状态');

  // 金币商店材料：售价待核按跨服最低报价（甲服 5、乙服 6 → 5），已核实售价优先，代币商店按本服行情。
  const rawEntry = window.JX3Access.items.raw = { t: 'vendor', v: 1, c: 'gold', s: '测试商店' };
  checkVendor((id) => Calc.unitCost(id, { serverId: 'b', basis: 'market' }), rawEntry, base);
  near(Profit.vendorPrice(pointB, 'raw'), 5, base + ' 制作收益与生活技艺同口径');
  delete window.JX3Access.items.raw;

  Store.state.stonePrices = stonePrices;
  checkStone(Stone.evalRecipe(stoneRecipe));

  // 目录去重：本机以旧 ID 保存的手动价 / 固定价 / 自定义配方迁到保留 ID，保留 ID 已有值时不覆盖。
  const migrated = Store.normalize({
    schema: 4, seedVersion: 'old', serverId: 'a', servers: catalog.servers, items: catalog.items,
    recipes: [aliasRecipe()],
    prices: { a: { old_main: { v: 7, t: 1 }, old_raw: { v: 3, t: 1 }, raw: { v: 9, t: 1 } } },
    fixedPrices: { old_main: { v: 11, source: '手动' } }
  });
  checkAliasMigration(migrated, base);
  near(migrated.fixedPrices.main.v, 11, base + ' 旧 ID 固定价迁到保留 ID');
  assert.equal(migrated.fixedPrices.old_main, undefined);
  const collided = checkAliasCollision((s) => Store.normalize(s), base, {
    fixedPrices: { old_main: { v: 11, source: '手动', updatedAt: 300 }, main: { v: 2, source: '手动', updatedAt: 100 } }
  });
  near(collided.fixedPrices.main.v, 11, base + ' 两个 ID 都有固定价时保留较新的那条');

  // base 为 0（梦江南没有报价）时仍使用本服已接受的报价；本服没有报价仍为缺价。
  quotesB.never = 15;
  near(Store.price('b', 'never').v, 15, base + ' base 为 0 时用本服报价');
  assert.equal(Store.price('a', 'never').missing, true, base + ' base 为 0 且本服无报价时缺价');
  delete quotesB.never;

  // 金币商店材料待核且全服无报价时不能「固定」：手头只有交易行 base，不能顶替商店价。
  const neverItem = catalog.items.find((i) => i.id === 'never');
  neverItem.base = 3;
  window.JX3Access.items.never = { t: 'vendor', v: 1, c: 'gold', s: '测试商店' };
  assert.equal(Store.toggleFixedPrice('never', true), false, base + ' 待核且无报价的商店材料不用 base 固定');
  assert.equal(Store.fixedPrice('never'), null);
  delete window.JX3Access.items.never;
  neverItem.base = 0;
}

function aliasRecipe() {
  return { ...makeRecipe('c_recipe_1', [{ item: 'old_main', qty: 1 }], [{ item: 'old_raw', qty: 1 }], 0), custom: true };
}
// 两个 ID 都有手动价时保留较新的那条：旧 ID 较新就覆盖保留 ID，反之不覆盖。
function checkAliasCollision(normalize, label, extra) {
  const state = normalize({
    schema: 4, seedVersion: 'old', serverId: 'a', servers: catalog.servers, items: catalog.items, recipes: [],
    prices: { a: { old_raw: { v: 3, t: 200 }, raw: { v: 9, t: 100 }, old_main: { v: 7, t: 100 }, main: { v: 8, t: 200 } } },
    ...extra
  });
  near(state.prices.a.raw.v, 3, label + ' 旧 ID 的手动价较新时覆盖保留 ID');
  near(state.prices.a.main.v, 8, label + ' 保留 ID 的手动价较新时不被覆盖');
  assert.equal(state.prices.a.old_raw, undefined);
  return state;
}
// 金币商店材料：售价待核按跨服最低报价（甲服 5、乙服 6 → 5），已核实售价优先，代币商店按本服行情（乙服 6）。
function checkVendor(unitCost, entry, label) {
  const pending = unitCost('raw');
  assert.deepEqual([pending.source, pending.vendorPending], ['vendor', true], label + ' 金币商店材料售价待核');
  near(pending.value, 5, label + ' 待核估价取跨服最低报价');
  entry.p = 4;
  const verified = unitCost('raw');
  assert.equal(verified.vendorVerified, true, label + ' 已核实售价');
  near(verified.value, 4, label + ' 已核实售价优先');
  delete entry.p;
  entry.c = 'token';
  const token = unitCost('raw');
  assert.equal(token.source, 'market', label + ' 代币商店按行情');
  near(token.value, 6, label + ' 代币商店按本服行情价');
  entry.c = 'gold';
}
function checkAliasMigration(state, label) {
  near(state.prices.a.main.v, 7, label + ' 旧 ID 手动价迁到保留 ID');
  near(state.prices.a.raw.v, 9, label + ' 保留 ID 已有手动价时不覆盖');
  assert.equal(state.prices.a.old_main, undefined);
  assert.equal(state.prices.a.old_raw, undefined);
  const custom = state.recipes.find((r) => r.id === 'c_recipe_1');
  assert.deepEqual([custom.outputs[0].item, custom.materials[0].item], ['main', 'raw'], label + ' 自定义配方引用改指保留 ID');
}

// Miniapp source uses ESM with extensionless imports and JSON handled by Taro.
// Load the pure modules with the same dependencies and deterministic fixture.
const miniAccess = { items: {} };
const modules = new Map([['catalog.json', catalog], ['access.json', miniAccess]]);
function miniModule(file) {
  if (!modules.has(file)) {
    const source = read(`miniapp/src/shared/${file}`)
      .replace(/^import (.+) from '\.\/(.+)';$/gm, (_, binding, dep) =>
        `const ${binding} = load('${path.extname(dep) ? dep : dep + '.js'}');`)
      .replace(/^export (function|const) (\w+)/gm, (_, kind, name) =>
        kind === 'function' ? `const ${name} = exports.${name} = function ${name}` : `const ${name} = exports.${name}`);
    const exports = {};
    vm.runInNewContext(source, { exports, load: miniModule }, { filename: file });
    modules.set(file, exports);
  }
  return modules.get(file);
}
const Engine = miniModule('engine.js');
const mini = Engine.seedState();
mini.serverId = 'a';
mini.settings.taxRate = 0.1;
const row = Engine.rowsOf(mini, { basis: 'min' }).find((r) => r.recipe.id === craft.id);
near(row.calc.outputValueGross, 50, '小程序产值与 Web 一致');
near(row.calc.materialCost, 24, '小程序自制成本按期望产量');
near(row.calc.profit, 20, '小程序利润与 Web 一致');
assert.equal(row.calc.missingOutputs, 0);
near(Engine.simulate([row], 25).profit, 40, '小程序精力组合');
mini.stonePrices = stonePrices;
checkStone(miniModule('stones.js').evalStoneRecipe(mini, 'a', stoneRecipe));
const miniRaw = miniAccess.items.raw = { c: 'gold', s: '测试商店' };
checkVendor((id) => Engine.unitCost(mini, id, { serverId: 'b', basis: 'market' }), miniRaw, 'miniapp');
delete miniAccess.items.raw;
const miniMigrated = Engine.normalize({
  schema: 4, seedVersion: 'old', serverId: 'a', servers: catalog.servers, items: catalog.items,
  recipes: [aliasRecipe()],
  prices: { a: { old_main: { v: 7, t: 1 }, old_raw: { v: 3, t: 1 }, raw: { v: 9, t: 1 } } },
  marketPrices: { b: { old_main: 41, main: 40, old_raw: 6 } }
});
checkAliasMigration(miniMigrated, 'miniapp');
assert.deepEqual(miniMigrated.marketPrices.b, { main: 40, raw: 6 }, '小程序云端行情缓存同样迁移，保留 ID 已有值时不覆盖');
checkAliasCollision((s) => Engine.normalize(s), 'miniapp', {});
quotesB.never = 15;
near(Engine.priceOf(mini, 'never', 'b').v, 15, '小程序 base 为 0 时用本服报价');
assert.equal(Engine.priceOf(mini, 'never', 'a').missing, true, '小程序 base 为 0 且本服无报价时缺价');
delete quotesB.never;
console.log('PASS: cross-channel calculation, fixed-price lifecycle, craft chains, trends, plans, stones');
