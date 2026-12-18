#!/usr/bin/env node
/**
 * 价格机器人报价过滤回归：
 *   node scripts/test-price-filter.mjs
 *
 * 覆盖：无基准价物品按跨服中位数解锁、参照不足时保留保守规则、单服离谱值剔除、
 * 10000 金哨兵值、base > 0 物品保持旧口径、主服接受后 base 正常解锁。
 */
import assert from 'node:assert/strict';
import { judgeQuote, buildQuoteReferences, judgeRound, median } from './lib/quote-filter.mjs';

const q = (gold, sample = 20) => ({ copper: Math.round(gold * 10000), sample });
const reason = (input, opts) => judgeQuote(input, opts).reason;

// 1. 中位数
assert.equal(median([3, 1, 2]), 2);
assert.equal(median([4, 1, 3, 2]), 2.5);
assert.equal(median([]), null);

// 2. 有基准价：沿用旧规则（> base × 8 剔除，无下限）
assert.equal(reason({ gold: 80, sample: 5, base: 10 }), 'base');
assert.equal(reason({ gold: 80.01, sample: 5, base: 10 }), 'above-base');
assert.equal(judgeQuote({ gold: 80.01, sample: 5, base: 10 }).filtered, true);
assert.equal(reason({ gold: 0.5, sample: 5, base: 10 }), 'base');
// 低样本 / 超上限是无效报价，不计入「过滤」
assert.deepEqual(judgeQuote({ gold: 5, sample: 4, base: 10 }), { accept: false, filtered: false, reason: 'invalid' });
assert.equal(reason({ gold: 100000, sample: 50, base: 0 }), 'invalid');

// 3. 无基准价、参照不足：保留保守规则（> 1000 金剔除）
assert.equal(reason({ gold: 8990, sample: 48, base: 0 }), 'no-base');
assert.equal(reason({ gold: 8990, sample: 48, base: 0, reference: { median: 9000, servers: 2 } }), 'no-base');
assert.equal(reason({ gold: 999, sample: 5, base: 0 }), 'no-base-cheap');

// 4. 无基准价、有跨服参照：只接受偏离中位数 8 倍以内的报价（双向）
assert.equal(reason({ gold: 8990, sample: 48, base: 0, reference: { median: 9000, servers: 3 } }), 'median');
assert.equal(reason({ gold: 19999, sample: 6, base: 0, reference: { median: 2000, servers: 5 } }), 'off-median');
assert.equal(reason({ gold: 19999, sample: 6, base: 0, reference: { median: 2000, servers: 5 } }, { maxRatio: 12 }), 'median');
assert.equal(reason({ gold: 100, sample: 6, base: 0, reference: { median: 2025, servers: 4 } }), 'off-median');
assert.equal(reason({ gold: 10000, sample: 30, base: 0, reference: { median: 9000, servers: 4 } }), 'sentinel');

// 5. 跨服参照：只算有效报价，且至少 3 个服
{
  const refs = buildQuoteReferences([
    { a: q(100), b: q(5000, 4), c: q(10000), d: q(3000) },
    { a: q(110), b: q(5100), c: q(10000), d: q(3100) },
    { a: q(90), b: q(5200), c: q(10000) },
    { a: q(200000) }
  ]);
  assert.deepEqual(refs.get('a'), { median: 100, servers: 3 }, '超上限报价不进入参照');
  assert.equal(refs.has('b'), false, '低样本报价不计服数');
  assert.equal(refs.has('c'), false, '10000 金哨兵值不进入参照');
  assert.equal(refs.has('d'), false, '只有 2 个服有报价时没有参照');
}

// 6. 整轮判定
const servers = [{ id: 's_mengjiangnan' }, { id: 's2' }, { id: 's3' }, { id: 's4' }];
const items = [
  { id: 'feast', gameKey: '5_89311', base: 0 }, // 未央宫庭宴（内攻）：梦江南 8,990 金、样本 48
  { id: 'shoe', gameKey: '5_89457', base: 0 },  // 云锦绣·鞋（加速）：只有 2 个服有报价
  { id: 'cheap', gameKey: '5_1', base: 0 },
  { id: 'spike', gameKey: '5_2', base: 0 },
  { id: 'low', gameKey: '5_4', base: 0 },
  { id: 'old', gameKey: '5_3', base: 10 }
];
const quotesByServer = {
  s_mengjiangnan: { '5_89311': q(8990, 48), '5_89457': q(19999, 6), '5_1': q(12), '5_2': q(3000), '5_4': q(1200), '5_3': q(12) },
  s2: { '5_89311': q(9100), '5_89457': q(20500), '5_2': q(3100), '5_4': q(9800), '5_3': q(90) },
  s3: { '5_89311': q(8800), '5_2': q(2900), '5_4': q(9000), '5_3': q(100) },
  s4: { '5_89311': q(9500), '5_2': q(40000), '5_4': q(9200) }
};
const before = JSON.stringify(items);
const round = judgeRound({ items, servers, quotesByServer, primaryId: 's_mengjiangnan' });
const bucket = (sid) => round.servers[sid].bucket;
assert.equal(JSON.stringify(items), before, 'judgeRound 不修改入参');

// 无基准价的高价物品：跨服中位数 9045，4 个服全部放行，主服报价成为新 base。
assert.deepEqual(round.references.get('5_89311'), { median: 9045, servers: 4 });
assert.deepEqual(servers.map((s) => bucket(s.id).feast), [8990, 9100, 8800, 9500]);
assert.equal(round.primaryAccepted.feast, 8990);
// 只有 2 个服有报价：参照不足，仍按保守规则剔除。
assert.equal(bucket('s_mengjiangnan').shoe, undefined);
assert.equal(bucket('s2').shoe, undefined);
// 无参照的便宜物品照旧放行。
assert.equal(bucket('s_mengjiangnan').cheap, 12);
// 有参照时单服离谱值被剔除，其余正常。
assert.equal(bucket('s4').spike, undefined, '40000 金偏离中位数 3050 超过 8 倍');
assert.deepEqual(['s_mengjiangnan', 's2', 's3'].map((sid) => bucket(sid).spike), [3000, 3100, 2900]);
// 主服首笔报价偏低也不能把其余服务器的正常报价挡掉：本轮起始 base 为 0 的物品整轮按中位数判定。
assert.deepEqual(servers.map((s) => bucket(s.id).low), [1200, 9800, 9000, 9200]);
// base > 0 的物品保持旧口径：主服接受 12 后，其余服按 12 × 8 = 96 比较。
assert.equal(bucket('s_mengjiangnan').old, 12);
assert.equal(bucket('s2').old, 90);
assert.equal(bucket('s3').old, undefined, '100 > 96 被过滤');
// 计数口径与旧逻辑一致：被过滤的报价同时计入「无报价」。
assert.deepEqual(round.servers.s_mengjiangnan, {
  bucket: bucket('s_mengjiangnan'), updated: 5, filtered: 1, noQuote: 1, viaMedian: 3
});
assert.deepEqual(round.servers.s4, { bucket: bucket('s4'), updated: 2, filtered: 1, noQuote: 4, viaMedian: 2 });

// 7. 下一轮：主服报价已写入 base，即使只跑单服也不会再被「base 为 0」规则挡住。
{
  const unlocked = items.map((it) => Object.assign({}, it, round.primaryAccepted[it.id] != null ? { base: round.primaryAccepted[it.id] } : {}));
  const next = judgeRound({
    items: unlocked, servers: [servers[0]], primaryId: 's_mengjiangnan',
    quotesByServer: { s_mengjiangnan: { '5_89311': q(9050, 30) } }
  });
  assert.equal(next.servers.s_mengjiangnan.bucket.feast, 9050);
  // 对照：base 仍为 0 时，单服运行凑不够 3 个服，按保守规则剔除。
  const locked = judgeRound({
    items, servers: [servers[0]], primaryId: 's_mengjiangnan',
    quotesByServer: { s_mengjiangnan: { '5_89311': q(9050, 30) } }
  });
  assert.equal(locked.servers.s_mengjiangnan.bucket.feast, undefined);
}

console.log('PASS: price filter median unlock, conservative fallback, outliers, sentinel, legacy base rule, base unlock');
