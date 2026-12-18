/**
 * 价格机器人的报价过滤（纯函数，由 scripts/test-price-filter.mjs 覆盖）。
 *
 * 旧规则「base 为 0 且报价 > 1000 金就拒绝」会死锁：base 只有在梦江南报价被接受时
 * 才更新，高价物品永远拿不到第一笔报价。现在 base 为 0 时，改用本轮各服有效报价的
 * 跨服中位数作参照（样本 ≥ minSample，且至少 minServers 个服有报价），只接受偏离
 * 中位数 maxRatio 倍以内的报价；参照不足时仍走旧的保守规则。
 * base > 0 的物品保持原口径：报价超过 base × maxRatio 才剔除。
 */

// 拍卖接口对没有成交的物品返回 10000 金哨兵值（同 build-breakthrough-data.mjs）；
// 只在新的中位数口径里剔除，不改变 base > 0 物品的旧行为。
export const NO_DEAL_SENTINEL_GOLD = 10000;

export const DEFAULTS = Object.freeze({
  minSample: 5,
  maxRatio: 8,
  maxGold: 100000,
  noBaseCap: 1000,
  minServers: 3
});

function options(opts) {
  const o = Object.assign({}, DEFAULTS);
  Object.keys(opts || {}).forEach((k) => {
    if (opts[k] != null && Number.isFinite(Number(opts[k]))) o[k] = Number(opts[k]);
  });
  return o;
}

export function quoteGold(quote) {
  return quote && Number(quote.copper) > 0 ? Number(quote.copper) / 10000 : 0;
}

export function roundGold(gold) {
  return Math.round(Number(gold) * 100) / 100;
}

export function isUsableQuote(quote, opts) {
  const o = options(opts);
  const gold = quoteGold(quote);
  return !!quote && Number(quote.sample) >= o.minSample && gold > 0 && gold < o.maxGold;
}

export function median(values) {
  const arr = (values || []).filter((v) => Number.isFinite(v) && v > 0).sort((a, b) => a - b);
  if (!arr.length) return null;
  const mid = Math.floor(arr.length / 2);
  return arr.length % 2 ? arr[mid] : (arr[mid - 1] + arr[mid]) / 2;
}

/**
 * 本轮跨服参照价。
 * @param {Array<Object<string,{copper:number,sample:number}>>} quotesByServer 每个服务器一张 key → 报价表
 * @returns {Map<string,{median:number,servers:number}>} 只包含有效报价服数 ≥ minServers 的 key
 */
export function buildQuoteReferences(quotesByServer, opts) {
  const o = options(opts);
  const values = new Map();
  for (const quotes of quotesByServer || []) {
    for (const [key, quote] of Object.entries(quotes || {})) {
      if (!isUsableQuote(quote, o)) continue;
      const gold = quoteGold(quote);
      if (gold === NO_DEAL_SENTINEL_GOLD) continue;
      if (!values.has(key)) values.set(key, []);
      values.get(key).push(gold);
    }
  }
  const out = new Map();
  for (const [key, list] of values) {
    if (list.length < o.minServers) continue;
    out.set(key, { median: median(list), servers: list.length });
  }
  return out;
}

/**
 * 判定一条报价。
 * @param {{gold:number, sample:number, base:number, reference?:{median:number,servers:number}}} input
 * @returns {{accept:boolean, filtered:boolean, reason:string}}
 *   filtered=true 表示报价本身有效、但被异常值规则挡掉（计入「过滤」）。
 */
export function judgeQuote(input, opts) {
  const o = options(opts);
  const gold = Number(input && input.gold);
  const sample = Number(input && input.sample);
  const base = Number(input && input.base) || 0;
  if (!(sample >= o.minSample) || !(gold > 0) || !(gold < o.maxGold)) {
    return { accept: false, filtered: false, reason: 'invalid' };
  }
  if (base > 0) {
    if (gold > base * o.maxRatio) return { accept: false, filtered: true, reason: 'above-base' };
    return { accept: true, filtered: false, reason: 'base' };
  }
  const ref = input && input.reference;
  if (ref && ref.servers >= o.minServers && ref.median > 0) {
    if (gold === NO_DEAL_SENTINEL_GOLD) return { accept: false, filtered: true, reason: 'sentinel' };
    const ratio = gold / ref.median;
    if (ratio > o.maxRatio || ratio < 1 / o.maxRatio) return { accept: false, filtered: true, reason: 'off-median' };
    return { accept: true, filtered: false, reason: 'median' };
  }
  if (gold > o.noBaseCap) return { accept: false, filtered: true, reason: 'no-base' };
  return { accept: true, filtered: false, reason: 'no-base-cheap' };
}

/**
 * 一轮全服报价的判定（不改入参）。
 *
 * - 服务器按 servers 顺序处理；主服（梦江南）接受的报价会立即成为该物品的新 base，
 *   与旧逻辑一致：base > 0 的物品，后续服务器按更新后的 base 比较。
 * - 本轮开始时 base 为 0 的物品，整轮都按跨服中位数判定；否则主服一个偏低的首笔报价
 *   会让其余服务器的正常报价全部被 base × maxRatio 挡掉。
 *
 * @param {{items:Array, servers:Array, quotesByServer:Object, keyOf:Function, primaryId:string, opts?:Object}} input
 * @returns {{references:Map, servers:Object<string,{bucket:Object,updated:number,filtered:number,noQuote:number,viaMedian:number}>, primaryAccepted:Object<string,number>}}
 */
export function judgeRound(input) {
  const o = options(input.opts);
  const items = input.items || [];
  const servers = input.servers || [];
  const quotesByServer = input.quotesByServer || {};
  const keyOf = input.keyOf || ((item) => item.gameKey);
  const references = buildQuoteReferences(servers.map((s) => quotesByServer[s.id] || {}), o);
  const startBase = new Map(items.map((item) => [item.id, Number(item.base) || 0]));
  const base = new Map(startBase);
  const result = { references, servers: {}, primaryAccepted: {} };
  for (const server of servers) {
    const quotes = quotesByServer[server.id] || {};
    const bucket = {};
    let updated = 0, filtered = 0, noQuote = 0, viaMedian = 0;
    for (const item of items) {
      const key = keyOf(item);
      const quote = key ? quotes[key] : null;
      if (!quote) { noQuote++; continue; }
      const verdict = judgeQuote({
        gold: quoteGold(quote),
        sample: Number(quote.sample) || 0,
        base: startBase.get(item.id) > 0 ? base.get(item.id) : 0,
        reference: references.get(key)
      }, o);
      if (!verdict.accept) {
        if (verdict.filtered) filtered++;
        noQuote++;
        continue;
      }
      const price = roundGold(quoteGold(quote));
      bucket[item.id] = price;
      if (verdict.reason === 'median') viaMedian++;
      if (server.id === input.primaryId) {
        base.set(item.id, price);
        result.primaryAccepted[item.id] = price;
      }
      updated++;
    }
    result.servers[server.id] = { bucket, updated, filtered, noQuote, viaMedian };
  }
  return result;
}
