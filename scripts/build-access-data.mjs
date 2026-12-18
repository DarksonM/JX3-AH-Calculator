#!/usr/bin/env node
/**
 * 生成 assets/access-data.js：物品获取方式/商店/硬缺口/稀有来源。
 * 数据源：assets/data.js + scripts/item-access-source.json。
 *
 * 商店口径（v=1）：
 * - c=gold 金币商店常驻；c=token 天工币等代币商店；c=limited 冬至等限时商店。
 * - 只有金币商店物品按 NPC 售价计价：vendorPrices 里人工核实的售价写成 p（金）/ pv（核实日期）/ ps（依据）；
 *   没有核实售价时页面标「NPC 可买·售价待核」，计算暂按该物品跨服最低的已接受报价估算，
 *   全服都没有报价就按缺价处理，不再用目录 base（梦江南交易行价）冒充商店价。
 * - 代币 / 限时商店按行情价估算，只在界面标注来源。
 * 同时写出小工具子集 minitool/assets/access-data.js 和小程序 miniapp/src/shared/access.json（只含商店物品）。
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcPath = path.join(ROOT, 'assets/data.js');
const src = fs.readFileSync(srcPath, 'utf8');
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(src, sandbox);
const DATA = sandbox.window.JX3Data;
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/item-access-source.json'), 'utf8'));

const gatherOut = new Set();
for (const r of DATA.recipes || []) {
  if (r.kind !== 'gather') continue;
  for (const o of r.outputs || []) gatherOut.add(o.item);
}
const craftOut = new Set();
for (const r of DATA.recipes || []) {
  if (r.kind !== 'craft') continue;
  for (const o of r.outputs || []) craftOut.add(o.item);
}
const vendor = new Set(cfg.vendor || []);
const tokenVendors = new Set(cfg.tokenVendors || []);
const limitedVendors = new Set(cfg.limitedVendors || []);
const vendorSources = cfg.vendorSources || {};
const hard = cfg.hard || {};
const rare = cfg.rare || {};
const items = {};
for (const it of DATA.items || []) {
  let type = 'unknown';
  let source = '交易行/采集';
  let vendorFlag = false;
  if (hard[it.id]) { type = 'hard'; source = hard[it.id].source || '无稳定来源'; }
  else if (vendor.has(it.id)) {
    type = 'vendor';
    vendorFlag = true;
    source = tokenVendors.has(it.id) ? '天工币商店（代币）'
      : (vendorSources[it.id] || (limitedVendors.has(it.id) ? '限时商店' : '主城商店'));
  }
  else if (rare[it.id]) { type = 'rare'; source = rare[it.id].source || '稀有来源'; }
  else if (gatherOut.has(it.id)) { type = 'gather'; source = '采集'; }
  else if (craftOut.has(it.id) || it.kind === 'product') { type = 'craft'; source = '制造'; }
  items[it.id] = { t: type, s: source, v: vendorFlag ? 1 : 0 };
  // c=gold：金币商店常驻；c=token：代币商店；c=limited：限时商店。后两者不能直接套用金币商店价。
  if (vendorFlag) items[it.id].c = tokenVendors.has(it.id) ? 'token' : limitedVendors.has(it.id) ? 'limited' : 'gold';
}

// 人工核实的 NPC 售价：{ itemId: { gold, source, verifiedAt } }，价格机器人不会改写这份数据。
const priceErrors = [];
for (const [id, entry] of Object.entries(cfg.vendorPrices || {})) {
  const gold = Number(entry && entry.gold);
  if (!items[id]) priceErrors.push(id + '：目录里没有这个物品');
  else if (items[id].c !== 'gold') priceErrors.push(id + '：只能给金币商店常驻物品（vendor 且不在 tokenVendors / limitedVendors）填写售价');
  else if (!(gold > 0) || !Number.isFinite(gold)) priceErrors.push(id + '：gold 必须是大于 0 的金币数（1 银 = 0.01 金）');
  else {
    items[id].p = Math.round(gold * 10000) / 10000;
    if (entry.verifiedAt) items[id].pv = String(entry.verifiedAt);
    if (entry.source) items[id].ps = String(entry.source);
  }
}
if (priceErrors.length) {
  console.error('item-access-source.json 的 vendorPrices 有误：\n  - ' + priceErrors.join('\n  - '));
  process.exit(1);
}
const out = { meta: { verifiedAt: cfg.verifiedAt || '', policy: cfg.policy || 'vendor-first' }, items };
const text = '/* 物品获取方式 · 由 scripts/build-access-data.mjs 生成 */\nwindow.JX3Access = ' + JSON.stringify(out, null, 1) + ';\n';
fs.writeFileSync(path.join(ROOT, 'assets/access-data.js'), text);

// 小工具使用同一份获取方式标签，但只保留它自己的目录物品。
const miniFile = path.join(ROOT, 'minitool/assets/data.js');
if (fs.existsSync(miniFile)) {
  const miniSandbox = { window: {} };
  vm.createContext(miniSandbox);
  vm.runInContext(fs.readFileSync(miniFile, 'utf8'), miniSandbox);
  const miniData = miniSandbox.window.JX3Data || {};
  const miniOutFile = path.join(ROOT, 'minitool/assets/access-data.js');
  // 保持小工具既有子集，避免把网页端 1117 项全部塞进离线包。
  let miniKeys = null;
  try {
    const prev = { window: {} };
    vm.createContext(prev);
    vm.runInContext(fs.readFileSync(miniOutFile, 'utf8'), prev);
    miniKeys = new Set(Object.keys(prev.window.JX3Access.items || {}));
  } catch (e) { /* 首次生成时没有旧文件 */ }
  const miniItems = {};
  for (const it of miniData.items || []) {
    // 商店标签始终带上：否则新标记的商店材料在小工具里会退回交易行价。
    if (items[it.id] && (!miniKeys || miniKeys.has(it.id) || items[it.id].v)) miniItems[it.id] = items[it.id];
  }
  const miniOut = { meta: out.meta, items: miniItems };
  fs.writeFileSync(miniOutFile,
    '/* 物品获取方式 · 由 scripts/build-access-data.mjs 生成 */\nwindow.JX3Access = ' + JSON.stringify(miniOut, null, 1) + ';\n');
  console.log('wrote minitool/assets/access-data.js', Object.keys(miniItems).length, 'items');
}

// 小程序计算内核只需要商店物品的口径（金币/代币/限时、来源、已核实售价），按核心目录过滤，控制主包体积。
const miniappCatalog = path.join(ROOT, 'miniapp/src/shared/catalog.json');
if (fs.existsSync(miniappCatalog)) {
  const catalogIds = new Set((JSON.parse(fs.readFileSync(miniappCatalog, 'utf8')).items || []).map((it) => it.id));
  const appItems = {};
  Object.keys(items).sort().forEach((id) => {
    const a = items[id];
    if (!a.v || !catalogIds.has(id)) return;
    appItems[id] = Object.assign({ c: a.c, s: a.s }, a.p ? { p: a.p } : {}, a.pv ? { pv: a.pv } : {});
  });
  fs.writeFileSync(path.join(ROOT, 'miniapp/src/shared/access.json'), JSON.stringify({ meta: out.meta, items: appItems }) + '\n');
  console.log('wrote miniapp/src/shared/access.json', Object.keys(appItems).length, 'vendor items');
}
console.log('wrote assets/access-data.js', Object.keys(items).length, 'items');
