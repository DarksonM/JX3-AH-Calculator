'use strict';

/**
 * 目录物品身份与去重（构建脚本共用，scripts/test-catalog-dedupe.cjs 覆盖）。
 *
 * 物品以 JX3BOX 道具 key（gameKey，如 7_112790）为唯一身份：
 * - 生成器（build-core-catalog / expand-*-recipes）按 key 找物品，找不到才新建；
 *   新建 ID 固定为 m_x_<key>，被占用时报错，不再追加 _2 后缀制造重复物品。
 * - 旧数据缺 gameKey 时先从 ID 推导，最后才用名称映射；同名装备（如 7 件「无观鞋·内·荒」）
 *   的名称映射只指向其中一件，不能拿来给别的物品补 key。
 * - dedupeCatalogItems 合并同一 key 的重复物品，并在 meta.itemAliases 记下 旧 ID → 保留 ID，
 *   供网页 / 小工具 / 小程序把用户本机的手动价、固定价、自定义配方迁过去。
 */

// m_x_7_112790 / m_m_5_30842 / m_x_7_112790_2 → 7_112790 / 5_30842 / 7_112790
function gameKeyFromId(id) {
  const m = String(id || '').match(/^m_[a-z]+_(\d+_\d+)(?:_\d+)?$/);
  return m ? m[1] : '';
}

function itemKey(item) {
  return (item && item.gameKey) || gameKeyFromId(item && item.id);
}

/**
 * 生成器用的物品索引。会给缺 gameKey 的物品补上（优先 ID 推导，其次名称映射且该 key 未被占用）。
 * @returns {{byId:Map, byKey:Map, byName:Map}}
 */
function indexCatalogItems(items, nameMap) {
  const byId = new Map();
  const byKey = new Map();
  const byName = new Map();
  (items || []).forEach(function (item) {
    byId.set(item.id, item);
    if (!byName.has(item.name)) byName.set(item.name, item);
  });
  (items || []).forEach(function (item) {
    const key = itemKey(item);
    if (!key) return;
    if (!item.gameKey) item.gameKey = key;
    if (!byKey.has(key)) byKey.set(key, item);
  });
  (items || []).forEach(function (item) {
    if (item.gameKey) return;
    const key = nameMap && nameMap[item.name];
    if (!key || byKey.has(key)) return;
    item.gameKey = key;
    byKey.set(key, item);
  });
  return { byId: byId, byKey: byKey, byName: byName };
}

/** 按 key 找已有物品；同名且还没有 key 的旧物品也复用。找不到返回 null。 */
function resolveCatalogItem(index, key, name) {
  let item = index.byKey.get(key) || null;
  if (!item && name) {
    const byName = index.byName.get(name);
    if (byName && !byName.gameKey) item = byName;
  }
  if (item) {
    if (!item.gameKey) item.gameKey = key;
    index.byKey.set(key, item);
  }
  return item;
}

/** 新物品 ID：固定为 m_x_<key>；被别的物品占用说明数据不一致，直接报错。 */
function newCatalogItemId(index, key) {
  const id = 'm_x_' + key;
  const clash = index.byId.get(id);
  if (clash) {
    throw new Error('物品 ID 冲突：' + id + ' 已存在（gameKey=' + (clash.gameKey || '无') + '），' +
      '不能再生成带后缀的重复物品，请先运行 node scripts/dedupe-catalog-items.mjs 或修正 gameKey');
  }
  return id;
}

function registerCatalogItem(index, item) {
  index.byId.set(item.id, item);
  if (item.gameKey) index.byKey.set(item.gameKey, item);
  if (!index.byName.has(item.name)) index.byName.set(item.name, item);
}

/** 同一 key 出现多个物品的分组（缺 gameKey 时按 ID 推导）。 */
function findDuplicateItems(data) {
  const groups = new Map();
  ((data && data.items) || []).forEach(function (item) {
    const key = itemKey(item);
    if (!key) return;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(item);
  });
  const out = [];
  groups.forEach(function (list, key) { if (list.length > 1) out.push({ key: key, items: list }); });
  return out;
}

function recipeRefCounts(recipes) {
  const counts = new Map();
  (recipes || []).forEach(function (r) {
    (r.materials || []).concat(r.outputs || []).forEach(function (x) {
      if (x && x.item) counts.set(x.item, (counts.get(x.item) || 0) + 1);
    });
  });
  return counts;
}

// 保留被配方引用最多的；都没被引用时保留不带后缀的 m_x_<key>；再不行保留第一个。
function pickKeeper(group, refs) {
  return group.items.slice().sort(function (a, b) {
    const ra = refs.get(a.id) || 0;
    const rb = refs.get(b.id) || 0;
    if (ra !== rb) return rb - ra;
    const ca = a.id === 'm_x_' + group.key ? 0 : 1;
    const cb = b.id === 'm_x_' + group.key ? 0 : 1;
    if (ca !== cb) return ca - cb;
    return group.items.indexOf(a) - group.items.indexOf(b);
  })[0];
}

function finitePrice(v) {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : null;
}

/**
 * 合并同一 key 的重复物品（会修改 data）。被删物品的报价、基准价只在保留项缺值时补过去；
 * 配方引用改指保留项；meta.itemAliases 记录 旧 ID → 保留 ID（链式别名会被拉平）。
 * @returns {{removed:Array<{from:string,to:string,key:string}>}}
 */
function dedupeCatalogItems(data) {
  const refs = recipeRefCounts(data.recipes);
  const removed = [];
  const alias = {};
  findDuplicateItems(data).forEach(function (group) {
    const keep = pickKeeper(group, refs);
    group.items.forEach(function (item) {
      if (item === keep) return;
      if (!finitePrice(keep.base) && finitePrice(item.base)) {
        keep.base = item.base;
        if (item.priceSource) keep.priceSource = item.priceSource;
      }
      if (item.life === true) keep.life = true;
      alias[item.id] = keep.id;
      removed.push({ from: item.id, to: keep.id, key: group.key });
    });
  });
  if (!removed.length) return { removed: removed };

  Object.keys(data.serverPrices || {}).forEach(function (sid) {
    const bucket = data.serverPrices[sid] || {};
    Object.keys(alias).forEach(function (from) {
      if (!(from in bucket)) return;
      const to = alias[from];
      if (!finitePrice(bucket[to]) && finitePrice(bucket[from])) bucket[to] = bucket[from];
      delete bucket[from];
    });
  });
  (data.recipes || []).forEach(function (r) {
    (r.materials || []).concat(r.outputs || []).forEach(function (x) {
      if (x && alias[x.item]) x.item = alias[x.item];
    });
  });
  data.items = data.items.filter(function (item) { return !alias[item.id]; });

  data.meta = data.meta || {};
  const aliases = Object.assign({}, data.meta.itemAliases || {}, alias);
  Object.keys(aliases).forEach(function (from) {
    let to = aliases[from];
    const seen = new Set([from]);
    while (aliases[to] && !seen.has(to)) { seen.add(to); to = aliases[to]; }
    aliases[from] = to;
  });
  data.meta.itemAliases = aliases;
  return { removed: removed };
}

module.exports = {
  gameKeyFromId: gameKeyFromId,
  itemKey: itemKey,
  indexCatalogItems: indexCatalogItems,
  resolveCatalogItem: resolveCatalogItem,
  newCatalogItemId: newCatalogItemId,
  registerCatalogItem: registerCatalogItem,
  findDuplicateItems: findDuplicateItems,
  dedupeCatalogItems: dedupeCatalogItems
};
