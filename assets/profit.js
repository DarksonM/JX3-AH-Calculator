/* 制作收益 · 当前赛季落地校验（纯计算，无第三方依赖） */
(function () {
  'use strict';
  const C = window.JX3Core;
  const U = C && C.U ? C.U : {
    fmt: function (v, d) { return Number(v).toFixed(d == null ? 2 : d); }
  };
  const DATA = window.JX3Data || {};
  const ACCESS = window.JX3Access || { items: {} };
  const TAX_DEFAULT = 0.05;
  const MAX_DEPTH = 4;

  const itemById = Object.create(null);
  (DATA.items || []).forEach(function (item) { itemById[item.id] = item; });
  const recipeByOutput = Object.create(null);
  (DATA.recipes || []).forEach(function (r) {
    if (r.kind !== 'craft') return;
    (r.outputs || []).forEach(function (o) {
      if (!recipeByOutput[o.item]) recipeByOutput[o.item] = r;
    });
  });

  const season = {
    expansion: (DATA.meta && DATA.meta.expansion) || '苍生铸世',
    levelCap: (DATA.meta && DATA.meta.levelCap) || 50,
    label: ((DATA.meta && DATA.meta.expansion) || '苍生铸世') + ' · ' + ((DATA.meta && DATA.meta.levelCap) || 50) + ' 级',
    verified: (DATA.meta && DATA.meta.verifiedAt) || ''
  };

  function quote(point, itemId) {
    if (!point || !point.quotes) return null;
    const v = Number(point.quotes[itemId]);
    return v > 0 ? v : null;
  }

  function accessOf(itemId) {
    return (ACCESS.items && ACCESS.items[itemId]) || null;
  }

  // 固定价：用户在「固定物价」里拍板的价格，优先于商店/行情/历史快照。
  // 构建期 audit 没有 Store，会自动跳过；网页/小工具运行时读取当前状态。
  function fixedPrice(itemId) {
    try {
      const C = window.JX3Core;
      const store = C && C.Store;
      if (!store || typeof store.fixedPrice !== 'function') return null;
      const f = store.fixedPrice(itemId);
      const v = Number(f && f.v);
      return v > 0 ? v : null;
    } catch (e) {
      return null;
    }
  }

  function outputSettings() {
    try {
      const C = window.JX3Core;
      const s = C && C.Store && C.Store.state && C.Store.state.settings;
      const mult = Number(s && s.outputQtyMultiplier);
      const crit = Number(s && s.critRate);
      return {
        mult: Number.isFinite(mult) && mult > 0 ? Math.min(5, mult) : 1,
        crit: Number.isFinite(crit) && crit > 0 ? Math.min(1, crit) : 0
      };
    } catch (e) {
      return { mult: 1, crit: 0 };
    }
  }

  function outputBaseQty(o) {
    if (!o) return 1;
    const min = Number(o.qtyMin), max = Number(o.qtyMax);
    const base = min > 0 && max > min ? (min + max) / 2 : Number(o.qty) || 0;
    const mods = outputSettings();
    return base * mods.mult * (1 + mods.crit);
  }

  function outputChance(o) {
    if (!o || o.chance == null) return 1;
    const c = Number(o.chance);
    return Number.isFinite(c) ? Math.max(0, Math.min(1, c)) : 0;
  }

  // 商店价：只用于金币商店常驻物品（与 core.js 同一口径）。
  // 已核实 NPC 售价（access.p）优先；否则「售价待核」，暂按当前各服已接受报价的最低值估算；
  // 全服都没有报价时返回 value=null，按缺价处理，不再用 point.catalog / item.base（交易行价）冒充商店价。
  // 代币 / 限时商店返回 null，按行情价估算。
  function vendorInfo(point, itemId) {
    const a = accessOf(itemId);
    if (!a || (a.t !== 'vendor' && !a.v) || (a.c && a.c !== 'gold')) return null;
    const source = a.s || '主城商店';
    const verified = Number(a.p);
    if (verified > 0) return { value: verified, source: source, verified: true, pending: false };
    const estimate = crossServerMinQuote(itemId);
    return { value: estimate > 0 ? estimate : null, source: source, verified: false, pending: true };
  }

  function crossServerMinQuote(itemId) {
    const all = DATA.serverPrices || {};
    let min = 0;
    Object.keys(all).forEach(function (sid) {
      const v = Number(all[sid] && all[sid][itemId]);
      if (v > 0 && (!min || v < min)) min = v;
    });
    return min;
  }

  function vendorPrice(point, itemId) {
    const v = vendorInfo(point, itemId);
    return v && v.value > 0 ? v.value : null;
  }

  function taxRate(value) {
    const n = Number(value);
    return Number.isFinite(n) ? Math.max(0, Math.min(1, n)) : TAX_DEFAULT;
  }

  function recipeFor(itemId) { return recipeByOutput[itemId] || null; }

  function outputFor(recipe, itemId) {
    return (recipe.outputs || []).filter(function (o) { return o.item === itemId; })[0] || null;
  }

  function build(itemId, point, qty, stack) {
    // 用户固定价优先于商店/行情，且不参与历史报价的比较。
    const fixed = fixedPrice(itemId);
    if (fixed != null) {
      return {
        ok: true, itemId: itemId, qty: qty, quote: fixed, purchase: true, fixed: true,
        cost: fixed * qty, energy: 0, selfCraft: false,
        chain: [{ itemId: itemId, qty: qty, quote: fixed, path: '固定', energy: 0, fixed: true }]
      };
    }
    // 商店可购物品优先使用商店价（已核实售价或待核估价），不被本服拍卖报价覆盖；
    // 待核且全服无报价时不算商店价，继续按本服报价 / 自造 / 缺价处理。
    const vendor = vendorInfo(point, itemId);
    if (vendor && vendor.value > 0) {
      const path = vendor.pending ? '商店·待核' : '商店';
      return {
        ok: true, itemId: itemId, qty: qty, quote: vendor.value, purchase: true, vendor: true,
        vendorSource: vendor.source, vendorPending: vendor.pending, cost: vendor.value * qty, energy: 0, selfCraft: false,
        chain: [{ itemId: itemId, qty: qty, quote: vendor.value, path: path, energy: 0, vendor: true, vendorPending: vendor.pending, vendorSource: vendor.source }]
      };
    }
    const market = quote(point, itemId);
    if (market != null) {
      return {
        ok: true, itemId: itemId, qty: qty, quote: market, purchase: true,
        cost: market * qty, energy: 0, selfCraft: false,
        chain: [{ itemId: itemId, qty: qty, quote: market, path: '购买', energy: 0 }]
      };
    }
    const recipe = recipeFor(itemId);
    if (!recipe || stack.indexOf(itemId) !== -1 || stack.length >= MAX_DEPTH) {
      return { ok: false, itemId: itemId, qty: qty, reason: '缺一线材料报价', missingItem: itemId };
    }
    const yieldQty = (recipe.outputs || []).reduce(function (sum, o) {
      return sum + (o.item === itemId ? outputBaseQty(o) * outputChance(o) : 0);
    }, 0);
    if (!(yieldQty > 0)) return { ok: false, itemId: itemId, qty: qty, reason: '配方产出异常' };
    const crafts = Math.max(1, Math.ceil(qty / yieldQty));
    let cost = (Number(recipe.fee) || 0) * crafts, energy = recipe.energy * crafts;
    const chain = [];
    for (const m of (recipe.materials || [])) {
      const sub = build(m.item, point, m.qty * crafts, stack.concat([itemId]));
      if (!sub.ok) return sub;
      cost += sub.cost;
      energy += sub.energy;
      (sub.chain || []).forEach(function (row) { chain.push(row); });
    }
    chain.unshift({
      itemId: itemId, qty: qty, quote: null, path: '含自造', energy: recipe.energy * crafts,
      recipe: recipe.name, level: recipe.level
    });
    return {
      ok: true, itemId: itemId, qty: qty, quote: null, purchase: false,
      cost: cost, energy: energy, selfCraft: true, crafts: crafts, chain: chain
    };
  }

  function evaluate(itemId, point, tax) {
    const item = itemById[itemId];
    if (!item) return { ok: false, reason: '物品不存在' };
    const recipe = recipeFor(itemId);
    if (!recipe) return { ok: false, reason: '该物品不是可制作产物', item: item };
    const out = outputFor(recipe, itemId);
    const fixedSale = fixedPrice(itemId);
    const sale = fixedSale != null ? fixedSale : quote(point, itemId);
    if (sale == null) {
      return { ok: false, reason: '成品当前无本服报价', item: item, recipe: recipe, missing: 'output' };
    }
    // 区间产量取中点，并乘产物掉率；否则 2~3 × 95% 会被当成 2×100%。
    const qty = outputBaseQty(out);
    const chance = outputChance(out);
    let cost = 0, extraEnergy = 0, selfCraft = false, vendorUsed = false;
    const chain = [];
    for (const m of (recipe.materials || [])) {
      const sub = build(m.item, point, m.qty, [itemId]);
      if (!sub.ok) {
        return { ok: false, reason: sub.reason || '材料缺价', item: item, recipe: recipe, missing: sub.missingItem };
      }
      cost += sub.cost;
      extraEnergy += sub.energy;
      if (sub.selfCraft) selfCraft = true;
      if (sub.vendor) vendorUsed = true;
      (sub.chain || []).forEach(function (row) { chain.push(row); });
    }
    const outputs = (recipe.outputs || []).map(function (o) {
      const fixed = o.item === itemId ? fixedSale : fixedPrice(o.item);
      const unit = o.item === itemId ? sale : fixed == null ? quote(point, o.item) : fixed;
      const expectedQty = outputBaseQty(o) * outputChance(o);
      return { itemId: o.item, unit: unit, expectedQty: expectedQty, fixed: fixed != null, sub: unit == null ? null : unit * expectedQty };
    });
    chain.unshift(...outputs.map(function (o) {
      const byproduct = o.itemId !== itemId;
      return {
        itemId: o.itemId, qty: o.expectedQty, quote: o.unit, root: true, byproduct: byproduct,
        path: o.fixed ? '固定' : o.unit == null ? '缺价' : '行情',
        energy: byproduct ? 0 : recipe.energy, recipe: recipe.name
      };
    }));
    const gross = outputs.reduce(function (sum, o) { return sum + (o.sub || 0); }, 0);
    const net = gross * (1 - taxRate(tax));
    const profit = net - cost - (recipe.fee || 0);
    const energy = recipe.energy + extraEnergy;
    return {
      ok: true, item: item, recipe: recipe, qty: qty, chance: chance, sale: sale, gross: gross, net: net,
      cost: cost, fee: recipe.fee || 0, profit: profit, energy: energy,
      perEnergy: energy > 0 ? profit / energy : null,
      purchase: !selfCraft, selfCraft: selfCraft, vendorUsed: vendorUsed, fixed: fixedSale != null,
      outputs: outputs, chain: chain, path: selfCraft ? '含自造' : (vendorUsed ? '商店+购买' : (fixedSale != null ? '固定价' : '购买可落地'))
    };
  }

  function history(itemId, points, tax) {
    return (points || []).map(function (point) {
      const ev = evaluate(itemId, point, tax);
      return { at: point.at, point: point, ev: ev };
    });
  }

  function median(values) {
    const v = (values || []).filter(function (n) { return Number.isFinite(n); }).slice().sort(function (a, b) { return a - b; });
    if (!v.length) return null;
    return v[Math.floor((v.length - 1) / 2)];
  }

  function quantile(values, q) {
    const v = (values || []).filter(function (n) { return Number.isFinite(n); }).slice().sort(function (a, b) { return a - b; });
    if (!v.length) return null;
    return v[Math.min(v.length - 1, Math.floor((v.length - 1) * q))];
  }

  function skillTop(skillId, point, tax, limit) {
    const rows = [];
    const seen = Object.create(null);
    const seenRecipes = new Set();
    (DATA.recipes || []).forEach(function (r) {
      if (r.kind !== 'craft' || r.skillId !== skillId) return;
      (r.outputs || []).forEach(function (o) {
        const item = itemById[o.item];
        if (!item || item.kind !== 'product' || seen[o.item]) return;
        seen[o.item] = true;
        const ev = evaluate(o.item, point, tax);
        if (ev.ok && !seenRecipes.has(ev.recipe.id)) {
          seenRecipes.add(ev.recipe.id);
          rows.push(ev);
        }
      });
    });
    rows.sort(function (a, b) {
      if (b.perEnergy !== a.perEnergy) return b.perEnergy - a.perEnergy;
      if (a.energy !== b.energy) return a.energy - b.energy;
      return String(a.item.name).localeCompare(String(b.item.name), 'zh-CN');
    });
    return rows.slice(0, limit || 10);
  }

  function crossServer(itemId, servers, columns, tax) {
    const rows = [];
    (servers || []).forEach(function (s) {
      const points = s.points || [];
      const last = points[points.length - 1];
      if (!last) return;
      const ev = evaluate(itemId, last, tax);
      rows.push({ server: s, point: last, ev: ev });
    });
    const nodes = (columns || []).map(function (at) {
      const vals = [];
      (servers || []).forEach(function (s) {
        const point = (s.points || []).filter(function (p) { return p.at === at; })[0];
        if (!point) return;
        const ev = evaluate(itemId, point, tax);
        if (ev.ok && ev.perEnergy != null) vals.push(ev.perEnergy);
      });
      return { at: at, median: median(vals), p25: quantile(vals, 0.25), p75: quantile(vals, 0.75), count: vals.length };
    });
    const feasible = rows.filter(function (r) { return r.ev.ok; });
    const vals = feasible.map(function (r) { return r.ev.perEnergy; });
    return {
      rows: rows, feasible: feasible, nodes: nodes,
      median: median(vals), p25: quantile(vals, 0.25), p75: quantile(vals, 0.75),
      feasibleCount: feasible.length, total: rows.length
    };
  }

  function chainHasMissing(ev) {
    return !ev.ok || (ev.chain || []).some(function (row) { return row.path === '含自造'; });
  }

  window.JX3Profit = {
    season: season,
    taxRate: taxRate,
    quote: quote,
    vendorInfo: vendorInfo,
    vendorPrice: vendorPrice,
    accessOf: accessOf,
    recipeFor: recipeFor,
    item: function (id) { return itemById[id] || null; },
    evaluate: evaluate,
    history: history,
    skillTop: skillTop,
    crossServer: crossServer,
    median: median,
    quantile: quantile,
    format: U.fmt
  };
})();
