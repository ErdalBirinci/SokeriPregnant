/* SokeriPregnant hand-written SVG charts. No external chart library. */
(function (root) {
  'use strict';
  const I = root.Sokeri.i18n;
  let seq = 0;
  function uid() { seq += 1; return 'ch' + seq; }
  function esc(s) { return String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  function T(lang, k, p) { return I.t(lang, k, p); }
  const BANDS = ['veryLow', 'low', 'inRange', 'high', 'veryHigh'];
  function clampPct(v) { const n = Number(v); return Number.isFinite(n) ? Math.min(100, Math.max(0, n)) : 0; }

  function patterns(u) {
    return `<defs>
      <pattern id="${u}-vlow" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" class="pat-bg pat-vlow"/><circle cx="1.8" cy="1.8" r="1.15" class="pat-fg pat-vlow-fg"/><circle cx="4.8" cy="4.8" r="1.15" class="pat-fg pat-vlow-fg"/></pattern>
      <pattern id="${u}-low" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" class="pat-bg pat-low"/><path d="M-2 7 L7 -2 M1 10 L10 1" class="pat-stroke pat-low-fg" stroke-width="1.7"/></pattern>
      <pattern id="${u}-inRange" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" class="pat-bg pat-in"/><path d="M-2 2 L2 -2 M0 8 L8 0 M6 10 L10 6" class="pat-stroke pat-in-fg" stroke-width="1.5"/></pattern>
      <pattern id="${u}-high" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" class="pat-bg pat-high"/><path d="M-2 7 L7 -2 M1 10 L10 1" class="pat-stroke pat-high-fg" stroke-width="1.7"/></pattern>
      <pattern id="${u}-veryHigh" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" class="pat-bg pat-vhigh"/><path d="M-1 1 L1 -1 M0 6 L6 0 M5 7 L7 5 M-1 5 L5 -1 M1 7 L7 1" class="pat-stroke pat-vhigh-fg" stroke-width="1.3"/></pattern>
    </defs>`;
  }

  function stackedBar(opts) {
    const u = uid();
    const b = opts.bands || {};
    const lang = opts.lang, hide = !!opts.hide;
    const below = b.below || 0, inR = b.inRange || 0, above = b.above || 0;
    const aria = hide ? T(lang, 'chart.hiddenAria') : T(lang, 'chart.stackAria', {
      below: I.pct(lang, below), inRange: I.pct(lang, inR), above: I.pct(lang, above)
    });
    let offset = 0;
    const parts = ['vlow', 'low', 'inRange', 'high', 'veryHigh'].map((k) => {
      const w = clampPct(b[k]) / 100 * 720;
      if (w <= 0) return '';
      const rect = `<rect x="${offset.toFixed(2)}" y="14" width="${w.toFixed(2)}" height="36" fill="url(#${u}-${k})"/>`;
      offset += w;
      return rect;
    }).join('');
    // Guard against legacy rows where the visible bands do not add up to 100.
    const track = offset > 0 && offset < 719.5 ? `<rect x="${offset.toFixed(2)}" y="14" width="${(720 - offset).toFixed(2)}" height="36" class="bar-track"/>` : '';
    return `<svg class="chart chart-stack" viewBox="0 0 720 64" role="img" aria-label="${esc(aria)}" preserveAspectRatio="none">
      ${patterns(u)}<defs><clipPath id="${u}-clip"><rect x="0" y="14" width="720" height="36" rx="10"/></clipPath></defs>
      <rect x="0" y="14" width="720" height="36" rx="10" class="bar-track"/>
      <g clip-path="url(#${u}-clip)">${parts}${track}</g>
      <rect x="0.5" y="14.5" width="719" height="35" rx="9.5" class="bar-outline"/>
    </svg>`;
  }

  function tickValues(min, max, count) {
    const out = [];
    for (let i = 0; i < count; i++) out.push(min + ((max - min) * i) / (count - 1));
    return out;
  }

  function glucoseDomain(values, profile) {
    let vals = values.slice();
    if (profile) {
      ['veryLow', 'low', 'targetLow', 'targetHigh', 'high', 'veryHigh'].forEach((k) => {
        if (Number.isFinite(profile[k])) vals.push(profile[k]);
      });
    }
    if (!vals.length) vals = [70, 180];
    let lo = Math.min.apply(null, vals), hi = Math.max.apply(null, vals);
    let minD = Math.max(20, Math.floor((lo - 15) / 20) * 20);
    let maxD = Math.min(600, Math.ceil((hi + 15) / 20) * 20);
    if (maxD - minD < 60) { maxD = Math.min(600, minD + 60); if (maxD - minD < 60) minD = Math.max(20, maxD - 60); }
    return { minD, maxD };
  }

  function dailyTrace(opts) {
    const u = uid();
    const lang = opts.lang, hide = !!opts.hide, unit = opts.unit, profile = opts.profile || null;
    const W = 720, H = 310, left = 54, right = 16, top = 18, bottom = 38;
    const iw = W - left - right, ih = H - top - bottom;
    const dayStart = opts.dayStart, dayEnd = opts.dayEnd;
    const readings = (opts.readings || []).slice().sort((a, b) => a.ts - b.ts);
    const cgm = readings.filter((r) => r.source === 'cgm' || r.source === 'sample');
    const manual = readings.filter((r) => r.source === 'fingerstick' || r.source === 'other');
    const gapMs = (opts.gapLimitMin || 20) * 60000;
    const dom = glucoseDomain(cgm.map((r) => r.mgdl), profile);
    const y = (v) => top + ih - ((v - dom.minD) / (dom.maxD - dom.minD)) * ih;
    const x = (ts) => left + ((ts - dayStart) / (dayEnd - dayStart)) * iw;
    const yTicks = tickValues(dom.minD, dom.maxD, 5);
    const hidden = '•••';
    const yLabel = (v) => hide ? hidden : I.num(lang, unit === 'mmol/L' ? v / 18.016 : v, unit === 'mmol/L' ? 1 : 0);

    let g = '';
    let pts = '';
    for (const v of yTicks) {
      const yy = y(v).toFixed(1);
      g += `<line x1="${left}" y1="${yy}" x2="${W - right}" y2="${yy}" class="grid-line"/>`;
      g += `<text x="${left - 8}" y="${(y(v) + 4).toFixed(1)}" text-anchor="end" class="axis-text">${esc(yLabel(v))}</text>`;
    }
    for (let i = 0; i < 5; i++) {
      const f = i / 4;
      const xx = left + f * iw;
      const label = i === 4 ? '24:00' : I.formatTime(lang, dayStart + f * (dayEnd - dayStart));
      g += `<line x1="${xx.toFixed(1)}" y1="${top}" x2="${xx.toFixed(1)}" y2="${top + ih}" class="grid-line grid-v"/>`;
      g += `<text x="${xx.toFixed(1)}" y="${H - 14}" text-anchor="${i === 0 ? 'start' : i === 4 ? 'end' : 'middle'}" class="axis-text">${esc(label)}</text>`;
    }
    if (profile) {
      const yHigh = y(profile.targetHigh), yLow = y(profile.targetLow);
      g += `<rect x="${left}" y="${yHigh.toFixed(1)}" width="${iw}" height="${(yLow - yHigh).toFixed(1)}" class="band-target"/>`;
      g += `<line x1="${left}" y1="${yLow.toFixed(1)}" x2="${W - right}" y2="${yLow.toFixed(1)}" class="thr-line thr-target"/>`;
      g += `<line x1="${left}" y1="${yHigh.toFixed(1)}" x2="${W - right}" y2="${yHigh.toFixed(1)}" class="thr-line thr-target"/>`;
      if (Number.isFinite(profile.low)) g += `<line x1="${left}" y1="${y(profile.low).toFixed(1)}" x2="${W - right}" y2="${y(profile.low).toFixed(1)}" class="thr-line thr-low"/>`;
      if (Number.isFinite(profile.high)) g += `<line x1="${left}" y1="${y(profile.high).toFixed(1)}" x2="${W - right}" y2="${y(profile.high).toFixed(1)}" class="thr-line thr-high"/>`;
      if (Number.isFinite(profile.veryLow)) g += `<line x1="${left}" y1="${y(profile.veryLow).toFixed(1)}" x2="${W - right}" y2="${y(profile.veryLow).toFixed(1)}" class="thr-line thr-vlow"/>`;
      if (Number.isFinite(profile.veryHigh)) g += `<line x1="${left}" y1="${y(profile.veryHigh).toFixed(1)}" x2="${W - right}" y2="${y(profile.veryHigh).toFixed(1)}" class="thr-line thr-vhigh"/>`;
    }

    // CGM line, broken at gaps longer than the gap limit.
    let d = '';
    for (let i = 0; i < cgm.length; i++) {
      const r = cgm[i];
      const px = x(r.ts).toFixed(1), py = y(r.mgdl).toFixed(1);
      if (i === 0 || r.ts - cgm[i - 1].ts > gapMs) d += `M${px} ${py}`;
      else d += ` L${px} ${py}`;
    }
    if (d) g += `<path d="${d}" class="trace-line"/>`;

    const activeIdx = readings.length ? Math.max(0, Math.min(readings.length - 1, Number.isInteger(opts.activeIndex) ? opts.activeIndex : 0)) : 0;
    // One point is in the tab order at a time (roving tabindex); the arrow keys move between points.
    readings.forEach((r, idx) => {
      const px = x(r.ts), py = y(r.mgdl);
      const isCgm = r.source === 'cgm' || r.source === 'sample';
      const srcKey = isCgm ? 'cgm' : (r.source === 'fingerstick' ? 'fingerstick' : 'other');
      const srcLabel = T(lang, 'source.' + (r.source === 'sample' ? 'cgm' : r.source));
      const val = I.glucose(lang, unit, r.mgdl, hide);
      const aria = T(lang, 'trace.pointAria', { time: I.formatTime(lang, r.ts), value: val + ' ' + unit, source: srcLabel });
      let mark;
      // Dense CGM days hide individual dots so the curve stays readable; the hit target remains.
      if (isCgm) mark = cgm.length > 96 ? '' : `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="2.8" class="pt-visual pt-cgm"/>`;
      else if (r.source === 'fingerstick') mark = `<path d="M${px.toFixed(1)} ${(py - 6).toFixed(1)} L${(px + 6).toFixed(1)} ${py.toFixed(1)} L${px.toFixed(1)} ${(py + 6).toFixed(1)} L${(px - 6).toFixed(1)} ${py.toFixed(1)} Z" class="pt-visual pt-finger"/>`;
      else mark = `<rect x="${(px - 5).toFixed(1)}" y="${(py - 5).toFixed(1)}" width="10" height="10" rx="1.5" class="pt-visual pt-other"/>`;
      pts += `<g class="pt pt-${srcKey}" data-pt="${idx}" tabindex="${idx === activeIdx ? '0' : '-1'}" role="button" aria-label="${esc(aria)}">${mark}<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="12" class="pt-hit"/></g>`;
    });
    const aria = hide ? T(lang, 'chart.hiddenAria') : (opts.ariaLabel || T(lang, 'nav.trace'));
    const described = opts.ariaDescribedBy ? ` aria-describedby="${esc(opts.ariaDescribedBy)}"` : '';
    return `<svg class="chart chart-trace" viewBox="0 0 ${W} ${H}" role="group" aria-label="${esc(aria)}"${described} data-chart="trace">
      <g aria-hidden="true" focusable="false">${g}</g>
      <g class="trace-points">${pts}</g>
    </svg>`;
  }

  function agpChart(opts) {
    const lang = opts.lang, hide = !!opts.hide, unit = opts.unit, profile = opts.profile || null;
    const bins = opts.bins || [];
    const W = 720, H = 310, left = 54, right = 16, top = 18, bottom = 38;
    const iw = W - left - right, ih = H - top - bottom;
    const drawable = bins.filter((b) => b.count >= 3);
    const vals = [];
    drawable.forEach((b) => { vals.push(b.p10, b.p90); });
    const dom = glucoseDomain(vals, profile);
    const xMin = (m) => left + (m / 1440) * iw;
    const y = (v) => top + ih - ((v - dom.minD) / (dom.maxD - dom.minD)) * ih;
    const hidden = '•••';
    const yLabel = (v) => hide ? hidden : I.num(lang, unit === 'mmol/L' ? v / 18.016 : v, unit === 'mmol/L' ? 1 : 0);
    let g = '';
    tickValues(dom.minD, dom.maxD, 5).forEach((v) => {
      g += `<line x1="${left}" y1="${y(v).toFixed(1)}" x2="${W - right}" y2="${y(v).toFixed(1)}" class="grid-line"/>`;
      g += `<text x="${left - 8}" y="${(y(v) + 4).toFixed(1)}" text-anchor="end" class="axis-text">${esc(yLabel(v))}</text>`;
    });
    [0, 360, 720, 1080, 1440].forEach((m, i) => {
      const xx = xMin(m).toFixed(1);
      const tickLabel = ['00:00', '06:00', '12:00', '18:00', '24:00'][i];
      g += `<line x1="${xx}" y1="${top}" x2="${xx}" y2="${top + ih}" class="grid-line grid-v"/>`;
      g += `<text x="${xx}" y="${H - 14}" text-anchor="${i === 0 ? 'start' : i === 4 ? 'end' : 'middle'}" class="axis-text">${tickLabel}</text>`;
    });
    if (profile) {
      const yHigh = y(profile.targetHigh), yLow = y(profile.targetLow);
      g += `<rect x="${left}" y="${yHigh.toFixed(1)}" width="${iw}" height="${(yLow - yHigh).toFixed(1)}" class="band-target"/>`;
      if (Number.isFinite(profile.low)) g += `<line x1="${left}" y1="${y(profile.low).toFixed(1)}" x2="${W - right}" y2="${y(profile.low).toFixed(1)}" class="thr-line thr-low"/>`;
      if (Number.isFinite(profile.high)) g += `<line x1="${left}" y1="${y(profile.high).toFixed(1)}" x2="${W - right}" y2="${y(profile.high).toFixed(1)}" class="thr-line thr-high"/>`;
      if (Number.isFinite(profile.veryLow)) g += `<line x1="${left}" y1="${y(profile.veryLow).toFixed(1)}" x2="${W - right}" y2="${y(profile.veryLow).toFixed(1)}" class="thr-line thr-vlow"/>`;
      if (Number.isFinite(profile.veryHigh)) g += `<line x1="${left}" y1="${y(profile.veryHigh).toFixed(1)}" x2="${W - right}" y2="${y(profile.veryHigh).toFixed(1)}" class="thr-line thr-vhigh"/>`;
    }
    // Contiguous groups of drawable 30-minute bins.
    const groups = [];
    let cur = [];
    for (const b of bins) {
      if (b.count >= 3) cur.push(b);
      else if (cur.length) { groups.push(cur); cur = []; }
    }
    if (cur.length) groups.push(cur);
    const cx = (b) => xMin((b.startMin + b.endMin) / 2);
    const linePath = (arr, key) => arr.map((b, i) => `${i === 0 ? 'M' : 'L'}${cx(b).toFixed(1)} ${y(b[key]).toFixed(1)}`).join(' ');
    const bandPath = (arr, upperKey, lowerKey) => {
      const topPath = arr.map((b, i) => `${i === 0 ? 'M' : 'L'}${cx(b).toFixed(1)} ${y(b[upperKey]).toFixed(1)}`).join(' ');
      const bottomPath = arr.slice().reverse().map((b) => `L${cx(b).toFixed(1)} ${y(b[lowerKey]).toFixed(1)}`).join(' ');
      return topPath + ' ' + bottomPath + ' Z';
    };
    groups.forEach((grp) => {
      if (grp.length >= 1) {
        g += `<path d="${bandPath(grp, 'p90', 'p10')}" class="agp-outer"/>`;
        g += `<path d="${bandPath(grp, 'p75', 'p25')}" class="agp-inner"/>`;
        g += `<path d="${linePath(grp, 'p50')}" class="agp-median"/>`;
      }
    });
    if (!groups.length) {
      g += `<text x="${left + iw / 2}" y="${top + ih / 2}" text-anchor="middle" class="chart-empty-text">${esc(T(lang, 'agp.noBands'))}</text>`;
    }
    const aria = hide ? T(lang, 'chart.hiddenAria') : (opts.ariaLabel || T(lang, 'nav.agp'));
    return `<svg class="chart chart-agp" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(aria)}" data-chart="agp">
      ${g}
    </svg>`;
  }

  function weeklyBars(opts) {
    const u = uid();
    const lang = opts.lang, hide = !!opts.hide;
    const weeks = opts.weeks || [];
    const W = 720, H = 286, left = 42, right = 14, top = 26, bottom = 42;
    const iw = W - left - right, ih = H - top - bottom;
    const first = weeks.length ? weeks[0].week : 0;
    const last = weeks.length ? weeks[weeks.length - 1].week : 0;
    const span = Math.max(1, last - first + 1);
    const slot = iw / span;
    const barW = Math.max(4, Math.min(26, slot * 0.62));
    const xCenter = (w) => left + (w - first + 0.5) * slot;
    const yPct = (p) => top + ih - (p / 100) * ih;
    const hidden = '•••';
    let g = '';
    let bars = '';
    for (const p of [0, 25, 50, 75, 100]) {
      const yy = yPct(p).toFixed(1);
      g += `<line x1="${left}" y1="${yy}" x2="${W - right}" y2="${yy}" class="grid-line"/>`;
      g += `<text x="${left - 8}" y="${(yPct(p) + 4).toFixed(1)}" text-anchor="end" class="axis-text">${hide ? hidden : esc(I.pct(lang, p))}</text>`;
    }
    // Trimester separators at exact gestational-day boundaries (which can fall inside a plotted week).
    const conv = opts.convention;
    // Continuous week coordinate: week k spans [k, k+1]; bars are centered at k + 0.5.
    const b1 = (conv.firstEndDays + 1) / 7, b2 = (conv.secondEndDays + 1) / 7;
    const xDom = (u) => left + (u - first) * slot;
    const clips = [];
    for (const b of [b1, b2]) if (b > first && b < last + 1) clips.push(b);
    const edges = [first].concat(clips, [last + 1]);
    edges.slice(0, -1).forEach((e, i) => {
      const a = Math.max(e, first), b = Math.min(edges[i + 1], last + 1);
      if (b - a < 1.2) return;
      const tri = trimesterForPosition((a + b) / 2, conv);
      const cx = left + (((a + b) / 2) - first) * slot;
      g += `<text x="${cx.toFixed(1)}" y="16" text-anchor="middle" class="tri-label">${esc(T(lang, 'timeline.trimester', { n: tri }))}</text>`;
    });
    for (const b of clips) {
      const xx = xDom(b).toFixed(1);
      g += `<line x1="${xx}" y1="${top - 4}" x2="${xx}" y2="${top + ih}" class="week-sep"/>`;
    }
    weeks.forEach((w) => {
      const m = w.metrics;
      const cx = xCenter(w.week);
      let bar = '';
      let wkAria;
      if (m && m.hasTime && m.hasRange) {
        let cum = 0;
        for (const k of ['veryLow', 'low', 'inRange', 'high', 'veryHigh']) {
          const pct = m.rounded[k] || 0;
          if (pct <= 0) continue;
          const h = (pct / 100) * ih;
          const yy = top + ih - (cum / 100) * ih - h;
          bar += `<rect x="${(cx - barW / 2).toFixed(1)}" y="${yy.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" fill="url(#${u}-${k})"/>`;
          cum += pct;
        }
        wkAria = T(lang, 'chart.weekAria', {
          week: w.week, inRange: I.pct(lang, m.rounded.inRange), below: I.pct(lang, m.rounded.below), above: I.pct(lang, m.rounded.above)
        });
      } else {
        bar = `<line x1="${(cx - barW / 2).toFixed(1)}" y1="${top + ih}" x2="${(cx + barW / 2).toFixed(1)}" y2="${top + ih}" class="week-empty"/>`;
        wkAria = T(lang, 'chart.weekNoData', { week: w.week });
      }
      bars += hide ? `<g class="week-group" aria-hidden="true">${bar}</g>` : `<g class="week-group" role="img" aria-label="${esc(wkAria)}">${bar}</g>`;
      const showLabel = span <= 16 || (w.week - first) % (span > 28 ? 3 : 2) === 0 || w.week === last;
      if (showLabel) {
        g += `<text x="${cx.toFixed(1)}" y="${H - 22}" text-anchor="middle" class="axis-text">${w.week}</text>`;
      }
    });
    g += `<text x="${left + iw / 2}" y="${H - 4}" text-anchor="middle" class="axis-title">${esc(T(lang, 'weeks.xAxis'))}</text>`;
    const rootAria = hide ? T(lang, 'chart.hiddenAria') : (opts.ariaLabel || T(lang, 'nav.weeks'));
    return `<svg class="chart chart-weeks" viewBox="0 0 ${W} ${H}" role="group" aria-label="${esc(rootAria)}" data-chart="weeks">
      ${patterns(u)}<g aria-hidden="true" focusable="false">${g}</g><g class="week-bars">${bars}</g>
    </svg>`;
  }

  function trimesterForPosition(posWeek, conv) {
    const day = posWeek * 7;
    if (day < conv.firstEndDays + 1) return 1;
    if (day < conv.secondEndDays + 1) return 2;
    return 3;
  }

  root.Sokeri.charts = { stackedBar, dailyTrace, agpChart, weeklyBars };
})(typeof globalThis !== 'undefined' ? globalThis : this);
