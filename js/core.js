/* SokeriPregnant core: pure functions for units, dates, gestational age, profiles, metrics, AGP and validation. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.Sokeri = root.Sokeri || {}; root.Sokeri.core = factory(); }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const MMOL_FACTOR = 18.016;
  const DAY_MS = 86400000;
  const MIN_MS = 60000;
  const VERSION = 1;
  const APP_ID = 'SokeriPregnant';
  const SOURCES = ['cgm', 'sample', 'fingerstick', 'other'];
  const CGM_SOURCES = { cgm: true, sample: true };
  const MANUAL_SOURCES = { fingerstick: true, other: true };
  const BAND_KEYS = ['veryLow', 'low', 'inRange', 'high', 'veryHigh'];
  const DEFAULT_CONVENTION = { firstEnd: '13w6d', secondEnd: '27w6d' };
  const SUPPORTED_LANGUAGES = ['en', 'tr', 'es', 'fr', 'de', 'ar'];
  const DEFAULT_SETTINGS = {
    onboarded: false,
    language: 'en',
    unit: 'mg/dL',
    theme: 'light',
    largeText: false,
    hideNumbers: false,
    emergencyNumber: '112',
    overnightStart: '00:00',
    overnightEnd: '06:00',
    splitOvernight: false,
    cgmInterval: 'auto',
    gapLimit: 20,
    includeManual: false,
    coverageWarn: 70,
    trimesterFirstEnd: '13w6d',
    trimesterSecondEnd: '27w6d',
    timeline: { mode: 'planning', method: 'edd', datingDate: '', deliveryDate: '' },
    autoLockMinutes: 5
  };

  /* ---------- small helpers ---------- */
  function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }
  function round(v, decimals) { const f = Math.pow(10, decimals || 0); return Math.round((v + Number.EPSILON) * f) / f; }
  function pad2(n) { return String(n).padStart(2, '0'); }
  function isObj(v) { return v !== null && typeof v === 'object' && !Array.isArray(v); }
  function isFiniteNum(v) { return typeof v === 'number' && Number.isFinite(v); }
  function lowerBound(arr, ts) {
    let lo = 0, hi = arr.length;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (arr[mid].ts < ts) lo = mid + 1; else hi = mid; }
    return lo;
  }

  /* ---------- units (canonical: mg/dL) ---------- */
  function mmolToMgdl(v) { return v * MMOL_FACTOR; }
  function mgdlToMmol(v) { return v / MMOL_FACTOR; }
  function toCanonical(value, unit) { return unit === 'mmol/L' ? mmolToMgdl(value) : value; }
  function fromCanonical(mgdl, unit) { return unit === 'mmol/L' ? mgdlToMmol(mgdl) : mgdl; }
  function displayGlucose(mgdl, unit) { return unit === 'mmol/L' ? round(mgdlToMmol(mgdl), 1) : Math.round(mgdl); }

  /* ---------- calendar dates (YYYY-MM-DD, local calendar days) ---------- */
  function isValidYMD(s) {
    if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
    const [y, m, d] = s.split('-').map(Number);
    if (y < 1900 || y > 2200 || m < 1 || m > 12 || d < 1) return false;
    const dim = new Date(Date.UTC(y, m, 0)).getUTCDate();
    return d <= dim;
  }
  function ymdToSerial(ymd) { const [y, m, d] = ymd.split('-').map(Number); return Math.floor(Date.UTC(y, m - 1, d) / DAY_MS); }
  function serialToYmd(serial) {
    const dt = new Date(serial * DAY_MS);
    return `${dt.getUTCFullYear()}-${pad2(dt.getUTCMonth() + 1)}-${pad2(dt.getUTCDate())}`;
  }
  function addDaysYMD(ymd, n) { return serialToYmd(ymdToSerial(ymd) + n); }
  function diffCalendarDays(fromYMD, toYMD) { return ymdToSerial(toYMD) - ymdToSerial(fromYMD); }
  function dateToYMD(d) { return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`; }
  function todayYMD(nowMs) { return dateToYMD(new Date(nowMs === undefined ? Date.now() : nowMs)); }
  function localMidnight(ymd) { const [y, m, d] = ymd.split('-').map(Number); return new Date(y, m - 1, d, 0, 0, 0, 0).getTime(); }
  function nextMidnight(ymd) { return localMidnight(addDaysYMD(ymd, 1)); }
  function ymdOfTs(ts) { return dateToYMD(new Date(ts)); }
  function validTimeHM(s) { return typeof s === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(s); }
  function parseHM(s) { if (!validTimeHM(s)) return 0; const [h, m] = s.split(':').map(Number); return h * 60 + m; }
  function formatHM(min) { const m = ((Math.round(min) % 1440) + 1440) % 1440; return `${pad2(Math.floor(m / 60))}:${pad2(m % 60)}`; }

  /* ---------- gestational age ---------- */
  function parseTrimesterConvention(input) {
    const src = input || DEFAULT_CONVENTION;
    function parseOne(s, fallbackDays) {
      const m = /^(\d{1,2})w([0-6])d$/.exec(typeof s === 'string' ? s.trim() : '');
      return m ? Number(m[1]) * 7 + Number(m[2]) : fallbackDays;
    }
    return {
      firstEndDays: parseOne(src.firstEnd, 97),   // 13w6d
      secondEndDays: parseOne(src.secondEnd, 195), // 27w6d
      firstEnd: src.firstEnd || DEFAULT_CONVENTION.firstEnd,
      secondEnd: src.secondEnd || DEFAULT_CONVENTION.secondEnd
    };
  }
  function validateTrimesterConvention(firstEnd, secondEnd) {
    const re = /^(\d{1,2})w([0-6])d$/;
    const a = re.exec(String(firstEnd || '').trim());
    const b = re.exec(String(secondEnd || '').trim());
    if (!a || !b) return 'convention.format';
    const f = Number(a[1]) * 7 + Number(a[2]);
    const s = Number(b[1]) * 7 + Number(b[2]);
    if (f < 6) return 'convention.firstTooEarly';
    if (s <= f) return 'convention.order';
    if (s > 293) return 'convention.secondTooLate';
    return null;
  }
  function trimesterForGaDays(gaDays, conv) {
    if (!isFiniteNum(gaDays) || gaDays < 0) return null;
    if (gaDays <= conv.firstEndDays) return 1;
    if (gaDays <= conv.secondEndDays) return 2;
    return 3;
  }
  function getDating(timeline) {
    if (!timeline || timeline.mode !== 'pregnant' || !isValidYMD(timeline.datingDate)) return null;
    const edd = timeline.method === 'lmp' ? addDaysYMD(timeline.datingDate, 280) : timeline.datingDate;
    return { edd, lmp: addDaysYMD(edd, -280) };
  }
  function timelineForDate(timeline, ymd, conv) {
    const c = conv || parseTrimesterConvention(null);
    const dating = getDating(timeline);
    if (!dating) return { hasDating: false, status: 'planning', gaDays: null, weeks: null, days: null, trimester: null };
    const base = { hasDating: true, edd: dating.edd, lmp: dating.lmp };
    if (timeline.deliveryDate && isValidYMD(timeline.deliveryDate) && ymd > timeline.deliveryDate) {
      return Object.assign(base, { status: 'postpartum', gaDays: null, weeks: null, days: null, trimester: null });
    }
    const gaDays = diffCalendarDays(dating.lmp, ymd);
    if (gaDays < 0) {
      return Object.assign(base, { status: 'before', gaDays, weeks: null, days: null, trimester: null });
    }
    return Object.assign(base, {
      status: 'pregnant', gaDays, weeks: Math.floor(gaDays / 7), days: gaDays % 7,
      trimester: trimesterForGaDays(gaDays, c)
    });
  }
  function overallStatus(timeline, ymd, conv) {
    return timelineForDate(timeline, ymd, conv).status;
  }

  /* ---------- range profiles ---------- */
  function validateProfile(profile, allProfiles, editingId) {
    const errors = [];
    const err = (key, params) => errors.push({ key, params: params || {} });
    if (!isObj(profile)) { err('profile.err.generic'); return errors; }
    const name = typeof profile.name === 'string' ? profile.name.trim() : '';
    if (name.length < 1 || name.length > 60) err('profile.err.name');
    const required = ['low', 'targetLow', 'targetHigh', 'high'];
    const optional = ['veryLow', 'veryHigh'];
    let boundsOk = true;
    required.forEach((k) => {
      const v = profile[k];
      if (!isFiniteNum(v)) { err('profile.err.required', { field: k }); boundsOk = false; }
      else if (v < 20 || v > 600) { err('profile.err.bounds', { field: k }); boundsOk = false; }
    });
    optional.forEach((k) => {
      const v = profile[k];
      if (v === null || v === undefined || v === '') return;
      if (!isFiniteNum(v)) { err('profile.err.required', { field: k }); boundsOk = false; }
      else if (v < 20 || v > 600) { err('profile.err.bounds', { field: k }); boundsOk = false; }
    });
    if (boundsOk) {
      if (profile.targetLow >= profile.targetHigh) err('profile.err.targetOrder');
      if (profile.low > profile.targetLow) err('profile.err.lowOrder');
      if (profile.high < profile.targetHigh) err('profile.err.highOrder');
      const hasVLow = isFiniteNum(profile.veryLow);
      const hasVHigh = isFiniteNum(profile.veryHigh);
      if (hasVLow && !(profile.veryLow < profile.low)) err('profile.err.vlowOrder');
      if (hasVHigh && !(profile.veryHigh > profile.high)) err('profile.err.vhighOrder');
      if (hasVLow && hasVHigh && profile.veryLow >= profile.veryHigh) err('profile.err.order');
    }
    const sd = profile.startDate || '';
    if (sd && !isValidYMD(sd)) err('profile.err.startDate');
    if (!sd && errors.length === 0) {
      // Only one profile may be open-ended.
      if ((allProfiles || []).some((p) => p.id !== editingId && !p.startDate)) err('profile.err.startDup');
    }
    if (sd) {
      if ((allProfiles || []).some((p) => p.id !== editingId && p.startDate === sd)) err('profile.err.startDup');
    }
    return errors;
  }
  function sortProfiles(profiles) {
    return (profiles || []).slice().sort((a, b) => {
      const sa = a.startDate || '';
      const sb = b.startDate || '';
      if (sa !== sb) return sa < sb ? -1 : 1;
      const ca = a.createdAt || 0, cb = b.createdAt || 0;
      if (ca !== cb) return ca - cb;
      return String(a.name || '').localeCompare(String(b.name || ''));
    });
  }
  function resolveProfileForDate(profiles, ymd) {
    if (!profiles || profiles.length === 0) return null;
    const sorted = sortProfiles(profiles);
    let chosen = null;
    for (const p of sorted) {
      const s = p.startDate || '';
      if (!s || s <= ymd) chosen = p;
    }
    if (!chosen) chosen = sorted[0]; // earliest profile applies before its start date (retroactive)
    return chosen;
  }
  function resolveProfileForTs(profiles, ts, forcedId) {
    if (forcedId) return (profiles || []).find((p) => p.id === forcedId) || null;
    return resolveProfileForDate(profiles, ymdOfTs(ts));
  }
  function classifyGlucose(mgdl, profile) {
    if (!profile) return null;
    if (mgdl < profile.targetLow) {
      return (isFiniteNum(profile.veryLow) && mgdl < profile.veryLow) ? 'veryLow' : 'low';
    }
    if (mgdl > profile.targetHigh) {
      return (isFiniteNum(profile.veryHigh) && mgdl > profile.veryHigh) ? 'veryHigh' : 'high';
    }
    return 'inRange';
  }

  /* ---------- periods ---------- */
  function dayPeriod(startDate, endDate) {
    return { startMs: localMidnight(startDate), endMs: nextMidnight(endDate), startDate, endDate };
  }
  function buildPeriod(spec, ctx) {
    const nowMs = ctx && ctx.nowMs !== undefined ? ctx.nowMs : Date.now();
    const today = todayYMD(nowMs);
    const conv = (ctx && ctx.convention) || parseTrimesterConvention(null);
    const timeline = ctx && ctx.timeline;
    const dating = getDating(timeline);
    const deliveryEnd = timeline && timeline.deliveryDate && isValidYMD(timeline.deliveryDate)
      ? nextMidnight(timeline.deliveryDate) : null;
    const type = spec && spec.type ? spec.type : 'last30';
    let startDate, endDate, ok = true, reason = null;

    function capDelivery(sd, ed) {
      if (!deliveryEnd) return [sd, ed];
      if (localMidnight(sd) > deliveryEnd) return null;
      return [sd, ymdOfTs(Math.min(nextMidnight(ed), deliveryEnd))];
    }

    if (type === 'last7' || type === 'last14' || type === 'last30') {
      const n = type === 'last7' ? 7 : type === 'last14' ? 14 : 30;
      startDate = addDaysYMD(today, -(n - 1)); endDate = today;
    } else if (type === 'custom') {
      if (!spec.startDate || !spec.endDate || !isValidYMD(spec.startDate) || !isValidYMD(spec.endDate) || spec.startDate > spec.endDate) {
        ok = false; reason = 'badCustom';
      } else { startDate = spec.startDate; endDate = spec.endDate; }
    } else if (type === 'pregnancy') {
      if (!dating) { ok = false; reason = 'needDating'; }
      else {
        startDate = dating.lmp;
        const lastDay = timeline.deliveryDate && isValidYMD(timeline.deliveryDate)
          ? timeline.deliveryDate : (today > dating.edd ? today : dating.edd);
        endDate = lastDay;
      }
    } else if (type === 'gestWeek') {
      if (!dating) { ok = false; reason = 'needDating'; }
      else {
        const week = clamp(Number(spec.week) || 0, 0, 42);
        startDate = addDaysYMD(dating.lmp, week * 7);
        endDate = addDaysYMD(dating.lmp, (week + 1) * 7 - 1);
        const capped = capDelivery(startDate, endDate);
        if (!capped) { ok = false; reason = 'outsidePregnancy'; }
        else { startDate = capped[0]; endDate = capped[1]; }
      }
    } else if (type === 'trimester') {
      if (!dating) { ok = false; reason = 'needDating'; }
      else {
        const t = Number(spec.trimester) === 2 ? 2 : Number(spec.trimester) === 3 ? 3 : 1;
        let gs, ge;
        if (t === 1) { gs = 0; ge = conv.firstEndDays + 1; }
        else if (t === 2) { gs = conv.firstEndDays + 1; ge = conv.secondEndDays + 1; }
        else { gs = conv.secondEndDays + 1; ge = Math.max(294, gs + 1); }
        startDate = addDaysYMD(dating.lmp, gs);
        endDate = addDaysYMD(dating.lmp, ge - 1);
        const capped = capDelivery(startDate, endDate);
        if (!capped) { ok = false; reason = 'outsidePregnancy'; }
        else { startDate = capped[0]; endDate = capped[1]; }
      }
    } else {
      ok = false; reason = 'badPeriod';
    }

    if (!ok) return { ok: false, type, reason, spec };
    const startMs = localMidnight(startDate);
    const endMs = nextMidnight(endDate);
    let labelKey = 'period.' + type, labelParams = {};
    if (type === 'gestWeek') { labelParams = { week: clamp(Number(spec.week) || 0, 0, 42) }; }
    if (type === 'trimester') labelParams = { n: Number(spec.trimester) === 2 ? 2 : Number(spec.trimester) === 3 ? 3 : 1 };
    return { ok: true, type, startMs, endMs, startDate, endDate, labelKey, labelParams };
  }
  function previousBW(preset, nowMs) {
    const today = todayYMD(nowMs === undefined ? Date.now() : nowMs);
    const n = preset === 'last14' || preset === 'prev14' ? 14 : preset === 'last30' || preset === 'prev30' ? 30 : 7;
    if (preset.indexOf('prev') === 0) return dayPeriod(addDaysYMD(today, -(2 * n - 1)), addDaysYMD(today, -n));
    return dayPeriod(addDaysYMD(today, -(n - 1)), today);
  }
  const COMPARE_PERIODS = ['last7', 'prev7', 'last14', 'prev14', 'last30', 'prev30'];
  function buildComparePeriod(key, nowMs) {
    if (COMPARE_PERIODS.indexOf(key) === -1) key = 'last7';
    const p = previousBW(key, nowMs);
    return Object.assign({ ok: true, type: key, labelKey: 'compare.' + key, labelParams: {} }, p);
  }

  /* ---------- percentages ---------- */
  function roundPercents(values) {
    const total = values.reduce((a, b) => a + b, 0);
    if (!(total > 0)) return values.map(() => 0);
    const raw = values.map((v) => (v / total) * 100);
    const floors = raw.map((v) => Math.floor(v));
    let remaining = 100 - floors.reduce((a, b) => a + b, 0);
    const order = raw.map((v, i) => ({ i, frac: v - floors[i] })).sort((a, b) => b.frac - a.frac || a.i - b.i);
    for (let k = 0; k < order.length && remaining > 0; k++, remaining--) floors[order[k].i] += 1;
    return floors;
  }

  /* ---------- time-of-day window ---------- */
  function inOvernight(ts, startMin, endMin) {
    if (startMin === endMin) return false;
    const d = new Date(ts);
    const m = d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60;
    return startMin < endMin ? (m >= startMin && m < endMin) : (m >= startMin || m < endMin);
  }
  function windowBoundaryAfter(ts, startMin, endMin) {
    if (startMin === endMin) return Infinity;
    const d = new Date(ts);
    const current = inOvernight(ts, startMin, endMin);
    const candidates = [];
    for (let add = 0; add <= 2; add++) {
      for (const min of [startMin, endMin]) {
        const c = new Date(d.getFullYear(), d.getMonth(), d.getDate() + add, Math.floor(min / 60), min % 60, 0, 0).getTime();
        if (c > ts) candidates.push(c);
      }
    }
    candidates.sort((a, b) => a - b);
    for (const c of candidates) if (inOvernight(c, startMin, endMin) !== current) return c;
    return Infinity;
  }

  /* ---------- expected interval ---------- */
  function snapInterval(min) { return [1, 5, 15].reduce((best, c) => Math.abs(c - min) < Math.abs(best - min) ? c : best, 5); }
  function deriveExpectedIntervalMin(cgmReadings) {
    const gaps = [];
    for (let i = 1; i < cgmReadings.length; i++) {
      const g = (cgmReadings[i].ts - cgmReadings[i - 1].ts) / MIN_MS;
      if (g > 0 && g <= 45) gaps.push(g);
    }
    if (gaps.length === 0) return 5;
    gaps.sort((a, b) => a - b);
    const mid = Math.floor(gaps.length / 2);
    const median = gaps.length % 2 ? gaps[mid] : (gaps[mid - 1] + gaps[mid]) / 2;
    return snapInterval(median);
  }

  /* ---------- metrics ---------- */
  function emptyMetrics(nowMs, coverageWarn) {
    return {
      count: 0, cgmCount: 0, hasData: false, hasTime: false, hasRange: false,
      bands: { veryLow: 0, low: 0, inRange: 0, high: 0, veryHigh: 0 },
      pcts: { veryLow: 0, low: 0, inRange: 0, high: 0, veryHigh: 0 },
      belowPct: 0, inRangePct: 0, abovePct: 0,
      rounded: { veryLow: 0, low: 0, inRange: 0, high: 0, veryHigh: 0, below: 0, above: 0 },
      meanMgdl: null, sdMgdl: null, cvPct: null, minMgdl: null, maxMgdl: null,
      coveredMs: 0, periodMs: 0, coveragePct: 0, expectedIntervalMin: 5, expectedReadings: 0,
      profileIdsUsed: [], lowCoverage: false, coverageWarn: coverageWarn === undefined ? 70 : coverageWarn,
      window: null, effectiveStart: null, effectiveEnd: null
    };
  }

  function computeMetrics(readings, period, opts) {
    const o = opts || {};
    const nowMs = o.nowMs === undefined ? Date.now() : o.nowMs;
    const start = period.startMs;
    const end = Math.min(period.endMs, nowMs);
    const warn = o.coverageWarn === undefined ? 70 : o.coverageWarn;
    const out = emptyMetrics(nowMs, warn);
    out.effectiveStart = start; out.effectiveEnd = end;
    const gapMs = (o.gapLimitMin === undefined ? 20 : o.gapLimitMin) * MIN_MS;
    const includeAll = o.sourceMode === 'all';
    const profiles = o.profiles || [];
    const conv = o.convention || parseTrimesterConvention(null);
    const win = o.window && o.window.mode ? o.window : null;
    out.window = win ? { mode: win.mode, startMin: win.startMin, endMin: win.endMin } : null;
    if (!(end > start)) return out;

    const usable = (readings || []).filter((r) => includeAll ? true : !!CGM_SOURCES[r.source]);
    usable.sort((a, b) => a.ts - b.ts);

    const startMin = win ? win.startMin : 0, endMin = win ? win.endMin : 0;
    const inWin = (ts) => !win || (win.mode === 'overnight'
      ? inOvernight(ts, startMin, endMin)
      : !inOvernight(ts, startMin, endMin));

    const allCgm = usable.filter((r) => !!CGM_SOURCES[r.source]);

    // Coverage uses CGM readings in the effective period (not window-restricted).
    const cgmInPeriod = [];
    for (let i = lowerBound(allCgm, start); i < allCgm.length && allCgm[i].ts < end; i++) cgmInPeriod.push(allCgm[i]);
    let expMin;
    if (o.expectedInterval === 'auto' || o.expectedInterval === undefined || o.expectedInterval === null) {
      expMin = deriveExpectedIntervalMin(cgmInPeriod);
    } else {
      expMin = [1, 5, 15].indexOf(Number(o.expectedInterval)) >= 0 ? Number(o.expectedInterval) : 5;
    }
    out.expectedIntervalMin = expMin;
    out.cgmCount = cgmInPeriod.length;
    out.expectedReadings = (end - start) / (expMin * MIN_MS);
    out.coveragePct = round(clamp(out.expectedReadings > 0 ? (cgmInPeriod.length / out.expectedReadings) * 100 : 0, 0, 100), 1);
    out.periodMs = end - start;
    out.lowCoverage = !win && out.coveragePct < warn;

    const series = usable.filter((r) => inWin(r.ts));
    const idx = lowerBound(series, start);
    let lastIdx = -1;
    for (let i = lowerBound(series, end) - 1; i >= 0; i--) { lastIdx = i; break; }

    // Walk from the reading before the period (carry-in) through all readings before the effective end.
    const from = Math.max(0, idx - 1);
    const to = lowerBound(series, end) - 1;
    const forced = o.forcedProfileId ? profiles.find((p) => p.id === o.forcedProfileId) : null;
    const used = {};
    let covered = 0;
    let rangeCovered = 0;
    const bands = out.bands;

    for (let i = from; i <= to && i < series.length; i++) {
      const cur = series[i];
      if (cur.ts >= end) break;
      if (i < idx && cur.ts < start && i !== idx - 1) continue;
      const next = series[i + 1];
      let ivEnd = Math.min(cur.ts + gapMs, end);
      if (next) ivEnd = Math.min(ivEnd, next.ts);
      if (win) ivEnd = Math.min(ivEnd, windowBoundaryAfter(cur.ts, startMin, endMin));
      const ivStart = Math.max(cur.ts, start);
      const dur = ivEnd - ivStart;
      if (dur > 0) {
        covered += dur;
        const prof = forced || resolveProfileForDate(profiles, ymdOfTs(cur.ts));
        if (prof) {
          const band = classifyGlucose(cur.mgdl, prof);
          bands[band] += dur;
          rangeCovered += dur;
          used[prof.id] = true;
        }
      }
    }

    // Summary statistics over selected readings inside the period.
    const inPeriod = [];
    for (let i = lowerBound(series, start); i < series.length && series[i].ts < end; i++) inPeriod.push(series[i]);
    out.count = inPeriod.length;
    out.hasData = out.count > 0;
    out.coveredMs = covered;
    out.profileIdsUsed = Object.keys(used);
    if (out.count > 0) {
      let sum = 0, mn = Infinity, mx = -Infinity;
      for (const r of inPeriod) { sum += r.mgdl; if (r.mgdl < mn) mn = r.mgdl; if (r.mgdl > mx) mx = r.mgdl; }
      const mean = sum / out.count;
      let sq = 0;
      for (const r of inPeriod) sq += (r.mgdl - mean) * (r.mgdl - mean);
      const sd = out.count > 1 ? Math.sqrt(sq / (out.count - 1)) : 0;
      out.meanMgdl = mean; out.sdMgdl = sd; out.cvPct = mean > 0 ? (sd / mean) * 100 : 0;
      out.minMgdl = mn; out.maxMgdl = mx;
    }
    out.hasTime = rangeCovered > 0;
    out.hasRange = profiles.length > 0 && out.hasTime;
    if (rangeCovered > 0) {
      for (const k of BAND_KEYS) out.pcts[k] = (bands[k] / rangeCovered) * 100;
      out.belowPct = out.pcts.veryLow + out.pcts.low;
      out.inRangePct = out.pcts.inRange;
      out.abovePct = out.pcts.high + out.pcts.veryHigh;
      const r = roundPercents(BAND_KEYS.map((k) => bands[k]));
      out.rounded = {
        veryLow: r[0], low: r[1], inRange: r[2], high: r[3], veryHigh: r[4],
        below: r[0] + r[1], above: r[3] + r[4]
      };
    }
    return out;
  }

  /* ---------- percentiles and AGP ---------- */
  function percentileSorted(sorted, p) {
    if (!sorted.length) return null;
    if (sorted.length === 1) return sorted[0];
    const pos = (sorted.length - 1) * p;
    const lo = Math.floor(pos), hi = Math.ceil(pos);
    if (lo === hi) return sorted[lo];
    return sorted[lo] + (sorted[hi] - sorted[lo]) * (pos - lo);
  }
  function percentiles(values) {
    const sorted = values.slice().sort((a, b) => a - b);
    return {
      p10: percentileSorted(sorted, 0.10), p25: percentileSorted(sorted, 0.25), p50: percentileSorted(sorted, 0.50),
      p75: percentileSorted(sorted, 0.75), p90: percentileSorted(sorted, 0.90)
    };
  }
  function computeAgp(readings, period, opts) {
    const o = opts || {};
    const nowMs = o.nowMs === undefined ? Date.now() : o.nowMs;
    const start = period.startMs, end = Math.min(period.endMs, nowMs);
    const includeAll = o.sourceMode === 'all';
    const bins = [];
    for (let b = 0; b < 48; b++) bins.push({ index: b, startMin: b * 30, endMin: (b + 1) * 30, values: [] });
    if (end > start) {
      for (const r of (readings || [])) {
        if (!includeAll && !CGM_SOURCES[r.source]) continue;
        if (r.ts < start || r.ts >= end) continue;
        const d = new Date(r.ts);
        const mins = d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60;
        const b = clamp(Math.floor(mins / 30), 0, 47);
        bins[b].values.push(r.mgdl);
      }
    }
    let count = 0;
    const allVals = [];
    const result = bins.map((b) => {
      count += b.values.length;
      for (const v of b.values) allVals.push(v);
      if (!b.values.length) return { index: b.index, startMin: b.startMin, endMin: b.endMin, count: 0 };
      return Object.assign({ index: b.index, startMin: b.startMin, endMin: b.endMin, count: b.values.length }, percentiles(b.values));
    });
    const overall = allVals.length ? percentiles(allVals) : null;
    return { bins: result, count, overall };
  }

  /* ---------- weekly stats by gestational week ---------- */
  function buildWeeklyStats(readings, period, opts) {
    const o = opts || {};
    const nowMs = o.nowMs === undefined ? Date.now() : o.nowMs;
    const conv = o.convention || parseTrimesterConvention(null);
    const dating = getDating(o.timeline);
    if (!dating) return [];
    const deliveryEnd = o.timeline && o.timeline.deliveryDate && isValidYMD(o.timeline.deliveryDate) ? nextMidnight(o.timeline.deliveryDate) : Infinity;
    const hardEnd = Math.min(period.endMs, nowMs, deliveryEnd);
    if (!(hardEnd > period.startMs)) return [];
    const weeks = [];
    for (let k = 0; k <= 42; k++) {
      const weekStart = localMidnight(addDaysYMD(dating.lmp, k * 7));
      const weekEnd = localMidnight(addDaysYMD(dating.lmp, (k + 1) * 7));
      const s = Math.max(weekStart, period.startMs);
      const e = Math.min(weekEnd, hardEnd);
      if (e <= s) continue;
      const m = computeMetrics(readings, { startMs: s, endMs: e }, Object.assign({}, o, { nowMs: nowMs, window: null }));
      weeks.push({ week: k, startMs: s, endMs: e, metrics: m });
    }
    return weeks;
  }

  /* ---------- calendar ---------- */
  function monthMatrix(year, monthIndex) {
    const firstSerial = Math.floor(Date.UTC(year, monthIndex, 1) / DAY_MS);
    const firstDow = (new Date(Date.UTC(year, monthIndex, 1)).getUTCDay() + 6) % 7; // Monday = 0
    const startSerial = firstSerial - firstDow;
    const weeks = [];
    for (let w = 0; w < 6; w++) {
      const row = [];
      for (let d = 0; d < 7; d++) {
        const ymd = serialToYmd(startSerial + w * 7 + d);
        const [y, m, day] = ymd.split('-').map(Number);
        row.push({ ymd, day, inMonth: y === year && m - 1 === monthIndex });
      }
      weeks.push(row);
    }
    return weeks;
  }

  /* ---------- settings normalization ---------- */
  function normalizeSettings(input) {
    const s = Object.assign({}, DEFAULT_SETTINGS, { timeline: Object.assign({}, DEFAULT_SETTINGS.timeline) });
    if (!isObj(input)) return s;
    const src = input;
    if (typeof src.onboarded === 'boolean') s.onboarded = src.onboarded;
    if (SUPPORTED_LANGUAGES.indexOf(src.language) >= 0) s.language = src.language;
    if (src.unit === 'mg/dL' || src.unit === 'mmol/L') s.unit = src.unit;
    if (['auto', 'light', 'dark'].indexOf(src.theme) >= 0) s.theme = src.theme;
    ['largeText', 'hideNumbers', 'splitOvernight', 'includeManual'].forEach((k) => { if (typeof src[k] === 'boolean') s[k] = src[k]; });
    if (typeof src.emergencyNumber === 'string' && /^[0-9+() -]{1,20}$/.test(src.emergencyNumber.trim()) && src.emergencyNumber.trim()) s.emergencyNumber = src.emergencyNumber.trim();
    if (validTimeHM(src.overnightStart)) s.overnightStart = src.overnightStart;
    if (validTimeHM(src.overnightEnd)) s.overnightEnd = src.overnightEnd;
    if (src.cgmInterval === 'auto' || [1, 5, 15].indexOf(Number(src.cgmInterval)) >= 0) s.cgmInterval = src.cgmInterval === 'auto' ? 'auto' : Number(src.cgmInterval);
    if (isFiniteNum(Number(src.gapLimit)) && Number(src.gapLimit) >= 5 && Number(src.gapLimit) <= 180) s.gapLimit = Number(src.gapLimit);
    if (isFiniteNum(Number(src.coverageWarn)) && Number(src.coverageWarn) >= 0 && Number(src.coverageWarn) <= 100) s.coverageWarn = Number(src.coverageWarn);
    const convErr = validateTrimesterConvention(src.trimesterFirstEnd, src.trimesterSecondEnd);
    if (!convErr) { s.trimesterFirstEnd = src.trimesterFirstEnd; s.trimesterSecondEnd = src.trimesterSecondEnd; }
    if (isFiniteNum(Number(src.autoLockMinutes)) && Number(src.autoLockMinutes) >= 0 && Number(src.autoLockMinutes) <= 240) s.autoLockMinutes = Number(src.autoLockMinutes);
    if (isObj(src.timeline)) {
      const t = src.timeline;
      s.timeline = {
        mode: t.mode === 'pregnant' ? 'pregnant' : 'planning',
        method: t.method === 'lmp' ? 'lmp' : 'edd',
        datingDate: isValidYMD(t.datingDate) ? t.datingDate : '',
        deliveryDate: isValidYMD(t.deliveryDate) ? t.deliveryDate : ''
      };
      if (s.timeline.mode === 'pregnant' && !s.timeline.datingDate) { s.timeline.mode = 'planning'; }
    }
    return s;
  }
  function freshState() {
    return { settings: normalizeSettings(null), profiles: [], readings: [], questions: '', sample: null, version: VERSION };
  }

  /* ---------- backup validation ---------- */
  function validateBackup(obj) {
    const errors = [];
    const err = (key, params) => { if (errors.length < 20) errors.push({ key, params: params || {} }); };
    if (!isObj(obj)) { err('import.err.notObject'); return { ok: false, errors }; }
    if (obj.app !== APP_ID) err('import.err.app');
    if (obj.schemaVersion !== VERSION) err('import.err.version');
    if (typeof obj.exportedAt !== 'undefined' && typeof obj.exportedAt !== 'string') err('import.err.generic');
    const settings = normalizeSettings(obj.settings);
    const rawSettings = obj.settings;
    if (rawSettings !== undefined) {
      if (!isObj(rawSettings)) err('import.err.settings');
      else {
        if (rawSettings.language !== undefined && SUPPORTED_LANGUAGES.indexOf(rawSettings.language) === -1) err('import.err.settings');
        if (rawSettings.unit !== undefined && ['mg/dL', 'mmol/L'].indexOf(rawSettings.unit) === -1) err('import.err.settings');
        if (rawSettings.theme !== undefined && ['auto', 'light', 'dark'].indexOf(rawSettings.theme) === -1) err('import.err.settings');
        if (rawSettings.cgmInterval !== undefined && rawSettings.cgmInterval !== 'auto' && [1, 5, 15].indexOf(rawSettings.cgmInterval) === -1) err('import.err.settings');
        if (rawSettings.emergencyNumber !== undefined && !(typeof rawSettings.emergencyNumber === 'string' && /^[0-9+() -]{1,20}$/.test(rawSettings.emergencyNumber.trim()))) err('import.err.settings');
        if (rawSettings.trimesterFirstEnd !== undefined || rawSettings.trimesterSecondEnd !== undefined) {
          if (validateTrimesterConvention(rawSettings.trimesterFirstEnd, rawSettings.trimesterSecondEnd)) err('import.err.settings');
        }
        if (rawSettings.timeline !== undefined && !isObj(rawSettings.timeline)) err('import.err.settings');
      }
    }
    if (!Array.isArray(obj.readings)) err('import.err.readings');
    const readings = [];
    if (Array.isArray(obj.readings)) {
      if (obj.readings.length > 500000) err('import.err.tooLarge');
      obj.readings.forEach((r, i) => {
        const n = i + 1;
        if (!isObj(r)) { err('import.err.reading', { n }); return; }
        if (!isFiniteNum(r.ts) || r.ts < Date.UTC(2000, 0, 1) || r.ts > Date.UTC(2100, 0, 1)) { err('import.err.readingTime', { n }); return; }
        if (!isFiniteNum(r.mgdl) || r.mgdl < 20 || r.mgdl > 600) { err('import.err.readingValue', { n }); return; }
        if (['cgm', 'fingerstick', 'other'].indexOf(r.source) === -1) { err('import.err.readingSource', { n }); return; }
        if (r.id !== undefined && (typeof r.id !== 'string' || r.id.length < 1 || r.id.length > 90)) { err('import.err.reading', { n }); return; }
        const item = { ts: Math.round(r.ts), mgdl: r.mgdl, source: r.source, id: r.id || ('r_' + Math.round(r.ts).toString(36) + '_' + r.source) };
        if (isFiniteNum(r.createdAt)) item.createdAt = r.createdAt;
        readings.push(item);
      });
    }
    if (!Array.isArray(obj.profiles)) err('import.err.profiles');
    const profiles = [];
    if (Array.isArray(obj.profiles)) {
      if (obj.profiles.length > 50) err('import.err.tooLarge');
      const ids = {};
      obj.profiles.forEach((p, i) => {
        const n = i + 1;
        if (!isObj(p)) { err('import.err.profile', { n }); return; }
        if (typeof p.id !== 'string' || !p.id || p.id.length > 80 || ids[p.id]) { err('import.err.profile', { n }); return; }
        ids[p.id] = true;
        const clean = {
          id: p.id, name: typeof p.name === 'string' ? p.name.trim() : '', startDate: p.startDate || '',
          low: p.low, targetLow: p.targetLow, targetHigh: p.targetHigh, high: p.high,
          veryLow: p.veryLow === undefined || p.veryLow === null || p.veryLow === '' ? null : p.veryLow,
          veryHigh: p.veryHigh === undefined || p.veryHigh === null || p.veryHigh === '' ? null : p.veryHigh
        };
        const pe = validateProfile(clean, profiles, null);
        if (pe.length) {
          pe.forEach((e) => err(e.key, Object.assign({ n }, e.params || {})));
          return;
        }
        clean.createdAt = isFiniteNum(p.createdAt) ? p.createdAt : i + 1;
        profiles.push(clean);
      });
    }
    if (typeof obj.questions !== 'undefined' && typeof obj.questions !== 'string') err('import.err.generic');
    if (errors.length) return { ok: false, errors };
    return {
      ok: true, errors: [],
      data: { settings, profiles, readings, questions: typeof obj.questions === 'string' ? obj.questions.slice(0, 10000) : '' }
    };
  }

  /* ---------- fictional sample data ---------- */
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function generateSample(nowMs, profileName) {
    const now = nowMs === undefined ? Date.now() : nowMs;
    const today = todayYMD(now);
    const edd = addDaysYMD(today, 70);
    const startYmd = addDaysYMD(today, -59);
    const start = localMidnight(startYmd);
    const step = 5 * MIN_MS;
    const rnd = mulberry32(20260317);
    const readings = [];
    const gapDay = addDaysYMD(today, -24);
    const gapStart = localMidnight(gapDay) + 9 * 60 * MIN_MS;
    const gapEnd = gapStart + 6 * 60 * MIN_MS;
    let drift = 0.7;
    for (let ts = start; ts < now; ts += step) {
      if (ts >= gapStart && ts < gapEnd) continue;
      if (rnd() < 0.004) continue;
      const d = new Date(ts);
      const h = d.getHours() + d.getMinutes() / 60;
      drift = drift * 0.96 + (rnd() - 0.5) * 0.9;
      let v = 104 + drift * 6;
      // Dawn rise between 04:00 and 09:00.
      v += 20 * Math.exp(-Math.pow(h - 7.2, 2) / 3.2);
      // Meal rises with a smooth rise and slower fall.
      const meals = [[8, 44, 1.0], [12.7, 52, 1.4], [18.8, 48, 1.7]];
      for (const [t0, amp, k] of meals) {
        let dt = h - t0;
        if (dt < 0) dt += 24;
        if (dt < 5) v += amp * Math.exp(-Math.pow((dt - 0.95) / k, 2));
      }
      // Gentle activity dip in late afternoon.
      v -= 13 * Math.exp(-Math.pow((h - 17.1) / 0.9, 2));
      // A few days with overnight lows and a few with higher days.
      const dayIdx = Math.round((localMidnight(dateToYMD(d)) - start) / DAY_MS);
      if (dayIdx % 9 === 3 && (h < 5 || h > 22.5)) v -= 24;
      if (dayIdx % 11 === 6) v += 16;
      v += (rnd() - 0.5) * 13;
      v = clamp(Math.round(v), 48, 278);
      readings.push({ id: 's_' + ts.toString(36), ts, mgdl: v, source: 'sample', createdAt: now });
    }
    const profile = {
      id: '__sample__', name: profileName || 'Sample profile (fictional)', startDate: '', low: 60,
      targetLow: 70, targetHigh: 150, high: 180, veryLow: 50, veryHigh: 250, createdAt: 1
    };
    const timeline = { mode: 'pregnant', method: 'edd', datingDate: edd, deliveryDate: '' };
    return { readings, profile, timeline };
  }

  return {
    MMOL_FACTOR, DAY_MS, MIN_MS, VERSION, APP_ID, SOURCES, CGM_SOURCES, MANUAL_SOURCES, BAND_KEYS,
    DEFAULT_CONVENTION, DEFAULT_SETTINGS, COMPARE_PERIODS,
    clamp, round, pad2, isObj, isFiniteNum,
    mmolToMgdl, mgdlToMmol, toCanonical, fromCanonical, displayGlucose,
    isValidYMD, ymdToSerial, serialToYmd, addDaysYMD, diffCalendarDays, dateToYMD, todayYMD,
    localMidnight, nextMidnight, ymdOfTs, validTimeHM, parseHM, formatHM,
    parseTrimesterConvention, validateTrimesterConvention, trimesterForGaDays, getDating, timelineForDate, overallStatus,
    validateProfile, sortProfiles, resolveProfileForDate, resolveProfileForTs, classifyGlucose,
    buildPeriod, buildComparePeriod, dayPeriod, roundPercents,
    inOvernight, windowBoundaryAfter, deriveExpectedIntervalMin, computeMetrics, percentileSorted, percentiles,
    computeAgp, buildWeeklyStats, monthMatrix,
    normalizeSettings, freshState, validateBackup, generateSample
  };
});
