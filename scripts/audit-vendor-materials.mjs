#!/usr/bin/env node
/**
 * 配方中的商店可购材料审计：
 *   node scripts/audit-vendor-materials.mjs            # Markdown 表
 *   node scripts/audit-vendor-materials.mjs --pending  # 只列还需要真实 NPC 售价的金币商店材料
 *   node scripts/audit-vendor-materials.mjs --json
 *
 * 商店价口径（与 assets/core.js 一致）：
 * - 金币商店常驻（c=gold）：已核实 NPC 售价（item-access-source.json → vendorPrices）优先；
 *   没有核实售价时「NPC 可买·售价待核」，暂按跨服最低的已接受报价估算，全服无报价按缺价处理。
 * - 代币商店（c=token）/ 限时商店（c=limited）：按行情价估算，只标注来源。
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
function load(file) {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.join(ROOT, file), 'utf8'), sandbox);
  return sandbox.window;
}
const DATA = load('assets/data.js').JX3Data;
const ACCESS = load('assets/access-data.js').JX3Access;
const itemById = Object.fromEntries((DATA.items || []).map((i) => [i.id, i]));
const isVendor = (id) => {
  const a = ACCESS.items && ACCESS.items[id];
  return !!(a && (a.t === 'vendor' || a.v));
};
function crossServerMin(id) {
  let min = 0;
  for (const bucket of Object.values(DATA.serverPrices || {})) {
    const v = Number(bucket && bucket[id]);
    if (v > 0 && (!min || v < min)) min = v;
  }
  return min;
}

const rows = new Map();
for (const recipe of DATA.recipes || []) {
  if (recipe.kind !== 'craft') continue;
  for (const mat of recipe.materials || []) {
    if (!isVendor(mat.item)) continue;
    const item = itemById[mat.item];
    const access = ACCESS.items[mat.item];
    const currency = access.c === 'token' ? 'token' : access.c === 'limited' ? 'limited' : 'gold';
    const verified = currency === 'gold' && Number(access.p) > 0 ? Number(access.p) : null;
    const estimate = currency === 'gold' && verified == null ? crossServerMin(mat.item) : 0;
    const row = rows.get(mat.item) || {
      id: mat.item,
      name: item ? item.name : mat.item,
      source: access.s || '主城商店',
      currency,
      status: currency !== 'gold' ? 'market' : verified != null ? 'verified' : estimate > 0 ? 'pending' : 'missing',
      shopPrice: verified,
      verifiedAt: access.pv || '',
      estimate: estimate > 0 ? estimate : null,
      recipes: [],
      totalQty: 0
    };
    row.recipes.push(recipe.name);
    row.totalQty += Number(mat.qty) || 0;
    rows.set(mat.item, row);
  }
}

const out = [...rows.values()].sort((a, b) => b.recipes.length - a.recipes.length || a.name.localeCompare(b.name, 'zh-CN'));
const label = { gold: '金币', token: '代币', limited: '限时' };
const statusText = { verified: '已核实', pending: 'NPC 可买·售价待核', missing: '售价待核·全服无报价', market: '按行情价' };
const money = (v) => (v > 0 ? v.toFixed(2) : '—');
if (process.argv.includes('--json')) {
  console.log(JSON.stringify({ count: out.length, items: out }, null, 2));
} else if (process.argv.includes('--pending')) {
  const pending = out.filter((r) => r.currency === 'gold' && r.status !== 'verified');
  console.log('还需要真实 NPC 售价的金币商店材料：' + pending.length + ' 种\n');
  console.log('| 物品 | 物品 ID | 商店 | 涉及配方 | 暂按跨服最低报价（金） |');
  console.log('| --- | --- | --- | ---: | ---: |');
  for (const r of pending) console.log('| ' + r.name + ' | `' + r.id + '` | ' + r.source + ' | ' + r.recipes.length + ' | ' + money(r.estimate) + ' |');
} else {
  const count = (c) => out.filter((r) => r.currency === c).length;
  console.log('配方中的商店可购材料：' + out.length + ' 种（金币商店 ' + count('gold') + ' · 代币商店 ' + count('token') + ' · 限时商店 ' + count('limited') + '）');
  console.log('金币商店已核实售价 ' + out.filter((r) => r.status === 'verified').length + ' 种，售价待核 ' + out.filter((r) => r.status === 'pending' || r.status === 'missing').length + ' 种\n');
  console.log('| 物品 | 类型 | 商店来源 | 状态 | 采用单价(金) | 涉及配方 | 总需求量 | 代表配方 |');
  console.log('| --- | --- | --- | --- | ---: | ---: | ---: | --- |');
  for (const r of out) {
    const unit = r.status === 'verified' ? r.shopPrice : r.status === 'pending' ? r.estimate : null;
    console.log('| ' + r.name + ' | ' + label[r.currency] + ' | ' + r.source + ' | ' + statusText[r.status] + ' | ' + money(unit) + ' | ' + r.recipes.length + ' | ' + r.totalQty + ' | ' + r.recipes.slice(0, 3).join('、') + ' |');
  }
}
