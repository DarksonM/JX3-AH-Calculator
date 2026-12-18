#!/usr/bin/env node
/**
 * 清理目录里同一 JX3BOX 物品 key 的重复物品：
 *   node scripts/dedupe-catalog-items.mjs --dry-run   # 只列出要合并的物品
 *   node scripts/dedupe-catalog-items.mjs             # 写回 Web / 小程序 / 小工具目录
 *
 * 保留被配方引用的物品，删掉孤儿条目，并在 meta.itemAliases 记录 旧 ID → 保留 ID；
 * seedVersion 随之更新，让已打开过的网页 / 小工具 / 小程序把本机目录切到新版本，
 * 本机以旧 ID 保存的手动价、固定价、自定义配方按别名迁移（见 core.js / engine.js）。
 * 只改目录结构，不刷新价格。运行后再执行 node scripts/build-access-data.mjs 同步获取方式标签。
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { readDataFromFile, writeWebData } from './sync-prices-to-dev.mjs';
import { shanghaiTimestamp } from './lib/price-history.mjs';

const require = createRequire(import.meta.url);
const { dedupeCatalogItems } = require('./lib/catalog-items.cjs');

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DRY = process.argv.includes('--dry-run');
const MINITOOL_DATA = path.join(ROOT, 'minitool/assets/data.js');

function nextSeedVersion(meta, date) {
  const next = String(meta.catalogVersion || 'catalog') + '-' + date;
  return next === meta.seedVersion ? next + '-dedupe' : next;
}

// 小工具目录不是价格机器人每轮都写的文件（机器人跑 --web-only），这里原地去重并保持原有格式，
// 不顺带刷新它的价格或物品范围。
function dedupeMinitool(seedVersion, date) {
  if (!fs.existsSync(MINITOOL_DATA)) return [];
  const text = fs.readFileSync(MINITOOL_DATA, 'utf8').replace(/\r\n/g, '\n');
  const marker = 'window.JX3Data = ';
  const offset = text.indexOf(marker);
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(text, sandbox);
  const data = JSON.parse(JSON.stringify(sandbox.window.JX3Data));
  const { removed } = dedupeCatalogItems(data);
  if (!removed.length || DRY) return removed;
  data.meta.seedVersion = seedVersion || nextSeedVersion(data.meta, date);
  const pretty = text.startsWith(marker + '{\n', offset);
  fs.writeFileSync(MINITOOL_DATA, text.slice(0, offset) + marker + (pretty ? JSON.stringify(data, null, 2) : JSON.stringify(data)) + ';\n');
  return removed;
}

function main() {
  const data = readDataFromFile(ROOT);
  const { removed } = dedupeCatalogItems(data);
  const date = shanghaiTimestamp().slice(0, 10);
  let webSeedVersion = null;
  if (!removed.length) {
    console.log('assets/data.js 没有重复物品');
  } else {
    removed.forEach((r) => console.log(`[dedupe] ${r.from} → ${r.to}（${r.key}）`));
    if (!DRY) {
      webSeedVersion = nextSeedVersion(data.meta, date);
      data.meta.seedVersion = webSeedVersion;
      const written = writeWebData(ROOT, data);
      console.log(`已写入 assets/data.js（${data.items.length} 项）、小程序核心目录 ${written.miniCore.items.length} 项、行情目录 ${written.marketCore.items.length} 项；seedVersion ${webSeedVersion}`);
    }
  }
  const mini = dedupeMinitool(webSeedVersion, date);
  if (mini.length) console.log(`minitool/assets/data.js ${DRY ? '待合并' : '已合并'} ${mini.length} 项重复物品`);
  if (DRY) console.log('[dry-run] 未写入文件');
  else if (removed.length || mini.length) console.log('下一步：node scripts/build-access-data.mjs');
}

main();
