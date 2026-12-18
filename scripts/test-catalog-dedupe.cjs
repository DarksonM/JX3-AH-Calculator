#!/usr/bin/env node
/**
 * 目录物品去重回归：
 *   node scripts/test-catalog-dedupe.cjs
 *
 * 覆盖：gameKey 推导、生成器复用已有物品（重跑不再产生 _2 重复）、重复物品合并与别名，
 * 以及已提交的 Web / 小工具 / 小程序目录没有同 key 重复物品、别名指向有效物品。
 */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {
  gameKeyFromId, indexCatalogItems, resolveCatalogItem, newCatalogItemId, registerCatalogItem,
  findDuplicateItems, dedupeCatalogItems
} = require('./lib/catalog-items.cjs');

const ROOT = path.resolve(__dirname, '..');
const clone = (v) => JSON.parse(JSON.stringify(v));

// 1. ID → gameKey：只去掉第三段数字后缀。
assert.equal(gameKeyFromId('m_m_5_30842'), '5_30842');
assert.equal(gameKeyFromId('m_x_7_112790'), '7_112790');
assert.equal(gameKeyFromId('m_x_7_112790_2'), '7_112790');
assert.equal(gameKeyFromId('bairanxian'), '');
assert.equal(gameKeyFromId('m_tailoring_1482'), '');

// 2. 生成器索引：缺 gameKey 时先由 ID 推导；同名装备的名称映射（指向另一件）不能拿来补 key。
{
  const items = [
    { id: 'm_x_7_112789', name: '无观鞋·内·荒', gameKey: '7_112789' },
    { id: 'm_x_7_112790', name: '无观鞋·内·荒' },
    { id: 'legacy', name: '旧物品' }
  ];
  const index = indexCatalogItems(items, { '无观鞋·内·荒': '7_112789', 旧物品: '5_1' });
  assert.equal(items[1].gameKey, '7_112790', '从 ID 推导，而不是取同名映射 7_112789');
  assert.equal(index.byKey.get('7_112789').id, 'm_x_7_112789');
  assert.equal(items[2].gameKey, '5_1', '无法从 ID 推导时才用名称映射');
  // 旧逻辑会在这里新建 m_x_7_112790_2；现在复用已有物品。
  assert.equal(resolveCatalogItem(index, '7_112790', '无观鞋·内·荒').id, 'm_x_7_112790');
  assert.throws(() => newCatalogItemId(index, '7_112790'), /物品 ID 冲突/);
  assert.equal(resolveCatalogItem(index, '7_999999', '无观鞋·内·荒'), null, '同名但已有其它 key 的物品不能复用');
  assert.equal(newCatalogItemId(index, '7_999999'), 'm_x_7_999999');
}

// 3. 模拟生成器重跑两次：物品数量不变、没有重复 key。
{
  const data = { items: [{ id: 'm_x_5_1', name: '甲', gameKey: '5_1' }] };
  const run = () => {
    const index = indexCatalogItems(data.items, {});
    ['5_1', '5_2', '5_2', '7_3'].forEach((key) => {
      if (resolveCatalogItem(index, key, '名' + key)) return;
      const item = { id: newCatalogItemId(index, key), gameKey: key, name: '名' + key };
      data.items.push(item);
      registerCatalogItem(index, item);
    });
  };
  run();
  run();
  assert.deepEqual(data.items.map((i) => i.id), ['m_x_5_1', 'm_x_5_2', 'm_x_7_3']);
  assert.equal(findDuplicateItems(data).length, 0);
}

// 4. 合并重复物品：保留被配方引用的那个，报价/基准价只补缺，配方引用改指保留项，记录别名。
{
  const data = {
    meta: { itemAliases: { very_old: 'm_x_7_1' } },
    items: [
      { id: 'm_x_7_1', gameKey: '7_1', name: '无观冠', base: 0 },
      { id: 'm_x_7_1_2', gameKey: '7_1', name: '无观冠', base: 0 },
      { id: 'm_x_5_9', gameKey: '5_9', name: '甲', base: 3, life: true },
      { id: 'm_x_5_9_2', gameKey: '5_9', name: '甲', base: 4 },
      { id: 'm_x_5_8', gameKey: '5_8', name: '乙', base: 1 }
    ],
    recipes: [
      { id: 'r1', outputs: [{ item: 'm_x_7_1_2', qty: 1 }], materials: [{ item: 'm_x_5_9', qty: 1 }] },
      { id: 'r2', outputs: [{ item: 'm_x_5_8', qty: 1 }], materials: [{ item: 'm_x_5_9', qty: 2 }, { item: 'm_x_5_9_2', qty: 1 }] }
    ],
    serverPrices: {
      s1: { m_x_7_1: 5, m_x_5_9: 3, m_x_5_9_2: 4 },
      s2: { m_x_7_1: 6, m_x_7_1_2: 7 }
    }
  };
  const { removed } = dedupeCatalogItems(data);
  assert.deepEqual(removed.map((r) => r.from + '>' + r.to), ['m_x_7_1>m_x_7_1_2', 'm_x_5_9_2>m_x_5_9']);
  assert.deepEqual(data.items.map((i) => i.id), ['m_x_7_1_2', 'm_x_5_9', 'm_x_5_8']);
  assert.deepEqual(data.serverPrices, { s1: { m_x_5_9: 3, m_x_7_1_2: 5 }, s2: { m_x_7_1_2: 7 } }, '只补保留项缺的报价');
  assert.equal(data.items[1].base, 3, '保留项已有基准价时不覆盖');
  assert.deepEqual(data.recipes[1].materials.map((m) => m.item), ['m_x_5_9', 'm_x_5_9'], '配方引用改指保留项');
  assert.deepEqual(data.meta.itemAliases, { very_old: 'm_x_7_1_2', m_x_7_1: 'm_x_7_1_2', m_x_5_9_2: 'm_x_5_9' }, '链式别名拉平');
  const again = clone(data);
  assert.deepEqual(dedupeCatalogItems(again).removed, [], '重复运行无变化');
  assert.deepEqual(again, data);
}

// 5. 已提交的目录：没有同 key 重复物品；别名来源已删除、目标存在；配方与获取方式标签不再引用旧 ID。
{
  const loadJs = (file, name) => {
    const sb = { window: {} };
    vm.createContext(sb);
    vm.runInContext(fs.readFileSync(path.join(ROOT, file), 'utf8'), sb);
    return sb.window[name];
  };
  const web = loadJs('assets/data.js', 'JX3Data');
  const catalogs = {
    web,
    minitool: loadJs('minitool/assets/data.js', 'JX3Data'),
    miniapp: JSON.parse(fs.readFileSync(path.join(ROOT, 'miniapp/src/shared/catalog.json'), 'utf8'))
  };
  const aliases = (web.meta && web.meta.itemAliases) || {};
  assert.ok(Object.keys(aliases).length >= 16, '无观鞋/冠的 16 个孤儿 ID 应记录别名');
  Object.entries(catalogs).forEach(([label, data]) => {
    assert.deepEqual(findDuplicateItems(data).map((g) => g.key), [], label + ' 不应有同 key 重复物品');
    const ids = new Set(data.items.map((i) => i.id));
    Object.entries(aliases).forEach(([from, to]) => {
      assert.equal(ids.has(from), false, label + ' 仍含已合并的 ' + from);
      assert.ok(ids.has(to), label + ' 缺少别名目标 ' + to);
    });
    (data.recipes || []).forEach((r) => (r.materials || []).concat(r.outputs || []).forEach((x) => {
      assert.equal(aliases[x.item], undefined, label + ' 配方 ' + r.id + ' 仍引用 ' + x.item);
    }));
  });
  ['assets/access-data.js', 'minitool/assets/access-data.js'].forEach((file) => {
    const access = loadJs(file, 'JX3Access');
    Object.keys(aliases).forEach((from) => assert.equal(access.items[from], undefined, file + ' 仍含 ' + from));
  });
}

console.log('PASS: catalog key derivation, generator reuse, duplicate merge + aliases, committed catalogs deduped');
