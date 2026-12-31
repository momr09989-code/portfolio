/* Deterministic synthetic March 2026 dataset — 1,420 Cairo specialty cafe orders */
(function () {
  'use strict';

  // Mulberry32 deterministic PRNG
  function createRng(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s + 0x6D2B79F5) >>> 0;
      var t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  var rng = createRng(20260331);
  var TOTAL_ORDERS = 1420;
  var TARGET_REVENUE = 184500;
  var TARGET_PROFIT = 40590;
  var TARGET_WASTE = 9312;

  // March 2026 daily traffic weights (Mar 1, 2026 = Sunday).
  // Captures Cairo Thu/Fri/Sat weekend surges, a mid-month lull (days 9-12),
  // and a late-month commercial rebound (days 20-31).
  var dayWeights = [];
  var weightSum = 0;
  for (var d = 1; d <= 31; d++) {
    var dow = (d - 1) % 7; // 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat
    var weekendBoost = dow === 4 ? 1.24 : dow === 5 ? 1.42 : dow === 6 ? 1.31 : dow === 0 ? 0.96 : 0.86;
    var wave =
      d <= 7 ? 1.02 + d * 0.012 :
      d <= 13 ? 0.80 + Math.sin(d * 0.9) * 0.06 :
      d <= 22 ? 1.06 + (d - 13) * 0.028 :
      1.18 + Math.cos(d * 0.7) * 0.09;
    var jitter = 0.91 + rng() * 0.18;
    var w = weekendBoost * wave * jitter;
    dayWeights.push(w);
    weightSum += w;
  }

  // Allocate exact 1,420 order counts across days 1..31
  var dayCounts = [];
  var allocated = 0;
  var remainders = [];
  for (var i = 0; i < 31; i++) {
    var exact = (dayWeights[i] / weightSum) * TOTAL_ORDERS;
    var base = Math.max(22, Math.floor(exact));
    dayCounts.push(base);
    allocated += base;
    remainders.push({ idx: i, frac: exact - Math.floor(exact) });
  }
  remainders.sort(function (a, b) { return b.frac - a.frac; });
  var diff = TOTAL_ORDERS - allocated;
  for (var k = 0; k < Math.abs(diff); k++) {
    var targetIdx = remainders[k % 31].idx;
    if (diff > 0) dayCounts[targetIdx]++;
    else if (dayCounts[targetIdx] > 20) dayCounts[targetIdx]--;
  }

  // Products:
  // 0: Iced/Hot Spanish Latte, 1: Espresso & Turkish, 2: Pastry & Croissant Pairing,
  // 3: Cold Brew & Matcha, 4: Specialty Beans & Sharing Box
  var basePrice = [118, 78, 146, 134, 218];
  var priceSpread = [36, 28, 44, 38, 68];
  var grossMarginRate = [0.275, 0.335, 0.255, 0.285, 0.245];

  // Branch product mix preferences (0: Maadi, 1: Nasr City, 2: Sheikh Zayed)
  var branchProductCdf = [
    [0.30, 0.54, 0.74, 0.90, 1.00], // Maadi: balanced coffee & espresso
    [0.36, 0.50, 0.80, 0.92, 1.00], // Nasr City: heavy milk-latte & pastry mix (high waste exposure)
    [0.27, 0.43, 0.65, 0.86, 1.00]  // Sheikh Zayed: higher cold brew/matcha & specialty boxes
  ];
  var branchTicketMult = [0.97, 0.95, 1.11];
  var branchGrossAdj = [1.04, 0.96, 1.03];

  var rows = [];

  for (var day = 1; day <= 31; day++) {
    var count = dayCounts[day - 1];
    var dowDay = (day - 1) % 7;
    var isWeekend = dowDay === 4 || dowDay === 5 || dowDay === 6;

    // Branch traffic share shifts over the month (Zayed ramps up late month, Nasr City busy mid-week)
    var pB0 = 0.33 - (day / 31) * 0.03;
    var pB1 = isWeekend ? 0.36 : 0.41;

    for (var n = 0; n < count; n++) {
      var rb = rng();
      var branch = rb < pB0 ? 0 : rb < pB0 + pB1 ? 1 : 2;

      var rp = rng();
      var cdf = branchProductCdf[branch];
      var product = 0;
      while (product < 4 && rp > cdf[product]) product++;

      var weekendTicket = isWeekend ? 1.05 : 0.98;
      var rawRev = (basePrice[product] + rng() * priceSpread[product]) * branchTicketMult[branch] * weekendTicket;
      var revenue = Math.max(60, Math.round(rawRev));

      // Waste model: Branch 1 suffers chronic milk & evening pastry spoilage spikes
      var wasteProb =
        branch === 1 ? (product === 0 || product === 2 ? 0.46 : 0.24) :
        branch === 2 ? (product === 2 ? 0.22 : 0.12) :
        (product === 2 ? 0.19 : 0.10);

      // Mid-month equipment/storage spike in Branch 1 (days 11-18)
      if (branch === 1 && day >= 11 && day <= 18) wasteProb += 0.12;

      var waste = 0;
      if (rng() < wasteProb) {
        var severity = branch === 1 ? (0.10 + rng() * 0.22) : (0.06 + rng() * 0.13);
        waste = Math.max(4, Math.round(revenue * severity));
      }

      var gross = Math.round(revenue * grossMarginRate[product] * branchGrossAdj[branch] * (0.93 + rng() * 0.14));
      rows.push({
        day: day,
        branch: branch,
        product: product,
        revenue: revenue,
        gross: gross,
        waste: waste
      });
    }
  }

  // Scale and reconcile exact integer totals cleanly
  var sumRev = 0;
  var sumWaste = 0;
  for (var rIdx = 0; rIdx < rows.length; rIdx++) {
    sumRev += rows[rIdx].revenue;
    sumWaste += rows[rIdx].waste;
  }

  var revScale = TARGET_REVENUE / sumRev;
  var wasteScale = TARGET_WASTE / sumWaste;
  sumRev = 0;
  sumWaste = 0;

  for (var sIdx = 0; sIdx < rows.length; sIdx++) {
    var item = rows[sIdx];
    item.revenue = Math.max(55, Math.round(item.revenue * revScale));
    item.waste = item.waste > 0 ? Math.min(item.revenue - 25, Math.max(3, Math.round(item.waste * wasteScale))) : 0;
    sumRev += item.revenue;
    sumWaste += item.waste;
  }

  // Exact revenue reconciliation
  var revDelta = TARGET_REVENUE - sumRev;
  var step = 0;
  while (revDelta !== 0) {
    var rowR = rows[(step * 37) % rows.length];
    if (revDelta > 0) {
      rowR.revenue += 1;
      revDelta -= 1;
    } else if (rowR.revenue > rowR.waste + 45) {
      rowR.revenue -= 1;
      revDelta += 1;
    }
    step++;
  }

  // Exact waste reconciliation
  var wasteDelta = TARGET_WASTE - sumWaste;
  step = 0;
  while (wasteDelta !== 0) {
    var rowW = rows[(step * 29 + 7) % rows.length];
    if (wasteDelta > 0 && rowW.waste > 0 && rowW.waste < rowW.revenue - 35) {
      rowW.waste += 1;
      wasteDelta -= 1;
    } else if (wasteDelta < 0 && rowW.waste > 4) {
      rowW.waste -= 1;
      wasteDelta += 1;
    }
    step++;
  }

  // Compute gross profit proportional to final revenue so COGS is strictly positive,
  // then set profit = gross - waste and reconcile exact TARGET_PROFIT = 40,590
  var TARGET_GROSS = TARGET_PROFIT + TARGET_WASTE;
  var sumGross = 0;
  for (var gIdx = 0; gIdx < rows.length; gIdx++) {
    var gRow = rows[gIdx];
    gRow.gross = Math.min(
      gRow.revenue - 20,
      Math.max(12, Math.round(gRow.revenue * grossMarginRate[gRow.product] * branchGrossAdj[gRow.branch]))
    );
    sumGross += gRow.gross;
  }

  var grossScale = TARGET_GROSS / sumGross;
  sumGross = 0;
  for (var gsIdx = 0; gsIdx < rows.length; gsIdx++) {
    var gsRow = rows[gsIdx];
    gsRow.gross = Math.min(gsRow.revenue - 18, Math.max(10, Math.round(gsRow.gross * grossScale)));
    sumGross += gsRow.gross;
  }

  var grossDelta = TARGET_GROSS - sumGross;
  step = 0;
  while (grossDelta !== 0) {
    var rowG = rows[(step * 43 + 11) % rows.length];
    if (grossDelta > 0 && rowG.gross < rowG.revenue - 18) {
      rowG.gross += 1;
      grossDelta -= 1;
    } else if (grossDelta < 0 && rowG.gross > 12) {
      rowG.gross -= 1;
      grossDelta += 1;
    }
    step++;
  }

  var finalRows = new Array(rows.length);
  for (var fIdx = 0; fIdx < rows.length; fIdx++) {
    var src = rows[fIdx];
    finalRows[fIdx] = {
      day: src.day,
      branch: src.branch,
      product: src.product,
      revenue: src.revenue,
      profit: src.gross - src.waste,
      waste: src.waste
    };
  }

  if (typeof window !== 'undefined') {
    window.cafeRows = finalRows;
  }
})();
