/* SokeriPregnant self-tests. Run in a browser with tests.html or in Node with: node js/tests.js */
(function (root) {
  'use strict';
  const isNode = typeof module === 'object' && module.exports && typeof require === 'function';
  const C = isNode ? require('./core.js') : root.Sokeri.core;
  const CS = isNode ? require('./csv-core.js') : root.Sokeri.csvCore;
  const F = isNode ? require('./csv-fixtures.js') : root.Sokeri.csvFixtures;
  const ST = isNode ? require('./storage.js') : root.Sokeri.storage;
  const I = isNode ? require('./i18n.js') : root.Sokeri.i18n;
  const tests = [];
  function test(name, fn) { tests.push({ name, fn }); }
  function assert(cond, msg) { if (!cond) throw new Error(msg || 'Assertion failed'); }
  function eq(a, b, msg) { if (a !== b) throw new Error((msg || 'Expected equal') + ': got ' + JSON.stringify(a) + ', expected ' + JSON.stringify(b)); }
  function near(a, b, eps, msg) { if (Math.abs(a - b) > (eps === undefined ? 1e-6 : eps)) throw new Error((msg || 'Expected close') + ': got ' + a + ', expected ' + b); }
  function local(y, m, d, h, mi) { return new Date(y, m - 1, d, h || 0, mi || 0, 0, 0).getTime(); }
  function mk(profile) { return Object.assign({ id: 'p1', name: 'Test', startDate: '', veryLow: null, low: 54, targetLow: 70, targetHigh: 180, high: 250, veryHigh: null, createdAt: 1 }, profile || {}); }
  function r(ts, mgdl, source) { return { id: 'r' + ts + (source || 'cgm'), ts, mgdl, source: source || 'cgm' }; }
  function mapAll(recs, lay) { return recs.slice(lay.headerRowIndex >= 0 ? lay.headerRowIndex + 1 : 0).map((row) => CS.mapCsvRow(row, lay.mapping)); }
  async function rejectionCode(fn) { try { await fn(); return null; } catch (e) { return e && (e.code || e.message); } }

  /* ---------- units ---------- */
  test('Unit conversion: 1 mmol/L = 18.016 mg/dL', () => {
    near(C.mmolToMgdl(1), 18.016, 1e-12);
    near(C.mgdlToMmol(18.016), 1, 1e-12);
    eq(C.displayGlucose(100.8896, 'mmol/L'), 5.6);
    eq(C.displayGlucose(100.4, 'mg/dL'), 100);
  });
  test('Unit conversion round trips', () => {
    for (const mmol of [1.1, 3.5, 5.6, 7.8, 10.0, 20.5, 33.3]) {
      const mg = C.toCanonical(mmol, 'mmol/L');
      near(C.fromCanonical(mg, 'mmol/L'), mmol, 1e-9);
      near(C.toCanonical(C.fromCanonical(mg, 'mg/dL'), 'mg/dL'), mg, 1e-9);
    }
    for (const mg of [20, 63, 100, 140, 180, 250, 600]) near(C.toCanonical(mg, 'mg/dL'), mg, 0);
    eq(C.toCanonical(5.5, 'mmol/L'), 5.5 * 18.016);
  });

  /* ---------- gestational age ---------- */
  test('Gestational age: 280-day convention from EDD and LMP', () => {
    const edd = '2026-06-01';
    const lmp = C.addDaysYMD(edd, -280);
    eq(C.diffCalendarDays(lmp, edd), 280);
    const tlE = { mode: 'pregnant', method: 'edd', datingDate: edd, deliveryDate: '' };
    const tlL = { mode: 'pregnant', method: 'lmp', datingDate: lmp, deliveryDate: '' };
    eq(C.getDating(tlE).lmp, lmp);
    eq(C.getDating(tlL).edd, edd);
    const conv = C.parseTrimesterConvention(null);
    let info = C.timelineForDate(tlE, lmp, conv);
    eq(info.gaDays, 0); eq(info.weeks, 0); eq(info.days, 0); eq(info.trimester, 1);
    info = C.timelineForDate(tlL, edd, conv);
    eq(info.gaDays, 280); eq(info.weeks, 40); eq(info.days, 0); eq(info.trimester, 3);
    eq(C.timelineForDate(tlE, C.addDaysYMD(lmp, -1), conv).status, 'before');
    eq(C.timelineForDate({ mode: 'planning', method: 'edd', datingDate: '', deliveryDate: '' }, edd, conv).status, 'planning');
  });
  test('Trimester boundary dates (13w6d / 14w0d / 27w6d / 28w0d)', () => {
    const edd = '2026-06-01', lmp = C.addDaysYMD(edd, -280);
    const tl = { mode: 'pregnant', method: 'edd', datingDate: edd, deliveryDate: '' };
    const conv = C.parseTrimesterConvention(null);
    eq(conv.firstEndDays, 97); eq(conv.secondEndDays, 195);
    eq(C.trimesterForGaDays(97, conv), 1);
    eq(C.trimesterForGaDays(98, conv), 2);
    eq(C.trimesterForGaDays(195, conv), 2);
    eq(C.trimesterForGaDays(196, conv), 3);
    eq(C.timelineForDate(tl, C.addDaysYMD(lmp, 97), conv).trimester, 1);
    eq(C.timelineForDate(tl, C.addDaysYMD(lmp, 98), conv).trimester, 2);
    eq(C.timelineForDate(tl, C.addDaysYMD(lmp, 195), conv).trimester, 2);
    eq(C.timelineForDate(tl, C.addDaysYMD(lmp, 196), conv).trimester, 3);
    const custom = C.parseTrimesterConvention({ firstEnd: '12w6d', secondEnd: '26w6d' });
    eq(C.trimesterForGaDays(90, custom), 1); eq(C.trimesterForGaDays(91, custom), 2); eq(C.trimesterForGaDays(189, custom), 3);
    eq(C.validateTrimesterConvention('13w6d', '27w6d'), null);
    assert(C.validateTrimesterConvention('28w0d', '13w6d'), 'order must be validated');
    assert(C.validateTrimesterConvention('bad', '27w6d'), 'format must be validated');
  });
  test('Postpartum: gestational labels stop after delivery date', () => {
    const tl = { mode: 'pregnant', method: 'edd', datingDate: '2026-06-01', deliveryDate: '2026-05-20' };
    const conv = C.parseTrimesterConvention(null);
    eq(C.timelineForDate(tl, '2026-05-20', conv).status, 'pregnant');
    const info = C.timelineForDate(tl, '2026-05-21', conv);
    eq(info.status, 'postpartum'); eq(info.gaDays, null); eq(info.weeks, null);
  });

  /* ---------- profiles ---------- */
  test('Range profile validation (ordering, bounds, duplicate start dates)', () => {
    eq(C.validateProfile(mk({ name: 'A' }), [], null).length, 0);
    assert(C.validateProfile(mk({ targetLow: 180, targetHigh: 70 }), [], null).some((e) => e.key === 'profile.err.targetOrder'));
    assert(C.validateProfile(mk({ low: 80 }), [], null).some((e) => e.key === 'profile.err.lowOrder'));
    assert(C.validateProfile(mk({ high: 170 }), [], null).some((e) => e.key === 'profile.err.highOrder'));
    assert(C.validateProfile(mk({ veryLow: 60 }), [], null).some((e) => e.key === 'profile.err.vlowOrder'));
    assert(C.validateProfile(mk({ veryHigh: 240 }), [], null).some((e) => e.key === 'profile.err.vhighOrder'));
    assert(C.validateProfile(mk({ targetLow: 10 }), [], null).some((e) => e.key === 'profile.err.bounds'));
    assert(C.validateProfile(mk({ name: '' }), [], null).some((e) => e.key === 'profile.err.name'));
    const p1 = mk({ id: 'a', name: 'Old' });
    assert(C.validateProfile(mk({ id: 'b', name: 'New', startDate: '' }), [p1], 'b').some((e) => e.key === 'profile.err.startDup'));
    const p2 = mk({ id: 'c', name: 'Other', startDate: '2026-02-01' });
    assert(C.validateProfile(mk({ id: 'd', name: 'Dup', startDate: '2026-02-01' }), [p1, p2], 'd').some((e) => e.key === 'profile.err.startDup'));
    eq(C.validateProfile(mk({ id: 'a', name: 'Old edited', startDate: '2026-03-01' }), [p1, p2], 'a').length, 0);
  });
  test('Profile by date selection (scheduled profiles, retroactive earliest)', () => {
    const p1 = mk({ id: 'p1', name: 'First', targetLow: 70, targetHigh: 140, startDate: '2026-01-10' });
    const p2 = mk({ id: 'p2', name: 'Second', targetLow: 63, targetHigh: 120, startDate: '2026-02-01' });
    const p0 = mk({ id: 'p0', name: 'Before', targetLow: 80, targetHigh: 150, startDate: '2025-12-01' });
    eq(C.resolveProfileForDate([p2, p1, p0], '2025-11-15').id, 'p0');
    eq(C.resolveProfileForDate([p2, p1, p0], '2026-01-09').id, 'p0');
    eq(C.resolveProfileForDate([p2, p1, p0], '2026-01-10').id, 'p1');
    eq(C.resolveProfileForDate([p2, p1, p0], '2026-01-31').id, 'p1');
    eq(C.resolveProfileForDate([p2, p1, p0], '2026-02-01').id, 'p2');
    eq(C.resolveProfileForDate([p2, p1, p0], '2027-01-01').id, 'p2');
    const open = mk({ id: 'open', name: 'Open', startDate: '' });
    eq(C.resolveProfileForDate([p1, open], '2020-01-01').id, 'open');
    eq(C.resolveProfileForDate([p1, open], '2026-01-10').id, 'p1');
    eq(C.resolveProfileForDate([], '2026-01-10'), null);
  });
  test('Glucose classification boundaries', () => {
    const p = mk({ veryLow: 54, low: 60, targetLow: 70, targetHigh: 140, high: 180, veryHigh: 250 });
    eq(C.classifyGlucose(53.9, p), 'veryLow'); eq(C.classifyGlucose(54, p), 'low'); eq(C.classifyGlucose(69.9, p), 'low');
    eq(C.classifyGlucose(70, p), 'inRange'); eq(C.classifyGlucose(140, p), 'inRange'); eq(C.classifyGlucose(140.1, p), 'high');
    eq(C.classifyGlucose(180, p), 'high'); eq(C.classifyGlucose(250, p), 'high'); eq(C.classifyGlucose(250.1, p), 'veryHigh');
  });

  /* ---------- metrics ---------- */
  test('Time-weighted range metrics: weights, gap handling, coverage, mean/SD/CV', () => {
    const base = local(2026, 3, 1, 0, 0);
    const readings = [r(base, 100), r(base + 5 * 60000, 100), r(base + 10 * 60000, 200), r(base + 15 * 60000, 200), r(base + 95 * 60000, 100)];
    const period = { startMs: base, endMs: base + 120 * 60000 };
    const p = mk({ targetLow: 70, targetHigh: 180 });
    const m = C.computeMetrics(readings, period, { profiles: [p], nowMs: base + 200 * 60000, gapLimitMin: 20, expectedInterval: 5, coverageWarn: 70 });
    // in: 0-5, 5-10, 95-115 = 30 min; high: 10-15, 15-35 = 25 min; gap 35-95 (60 min) missing.
    near(m.coveredMs / 60000, 55, 1e-9);
    near(m.inRangePct, 30 / 55 * 100, 1e-9);
    near(m.abovePct, 25 / 55 * 100, 1e-9);
    near(m.belowPct, 0, 1e-9);
    eq(m.count, 5); eq(m.cgmCount, 5);
    near(m.coveragePct, (5 / 24) * 100, 0.05);
    eq(m.expectedIntervalMin, 5);
    eq(m.hasRange, true); eq(m.hasTime, true); eq(m.lowCoverage, true);
    const mean = (100 + 100 + 200 + 200 + 100) / 5;
    near(m.meanMgdl, mean, 1e-9);
    const sd = Math.sqrt(((100 - mean) ** 2 * 3 + (200 - mean) ** 2 * 2) / 4);
    near(m.sdMgdl, sd, 1e-9); near(m.cvPct, sd / mean * 100, 1e-9);
    eq(m.minMgdl, 100); eq(m.maxMgdl, 200);
    eq(m.rounded.inRange + m.rounded.below + m.rounded.above, 100);
    eq(m.rounded.inRange, 55); eq(m.rounded.above, 45);
  });
  test('Gaps longer than the gap limit are missing, not in range', () => {
    const base = local(2026, 3, 1, 0, 0);
    const p = mk({ targetLow: 70, targetHigh: 180 });
    // Two in-range readings about 3 hours apart: 20 minutes after the first and 5 minutes after the second count; the long gap is missing.
    const m = C.computeMetrics([r(base, 100), r(base + 175 * 60000, 100)], { startMs: base, endMs: base + 180 * 60000 }, { profiles: [p], nowMs: base + 400 * 60000, gapLimitMin: 20, expectedInterval: 5 });
    near(m.coveredMs / 60000, 25, 1e-9);
    near(m.inRangePct, 100, 1e-9);
    near(m.coveragePct, 2 / 36 * 100, 0.05);
    eq(m.hasTime, true);
    // With no range profile, no range percentages are produced.
    const m2 = C.computeMetrics([r(base, 100), r(base + 5 * 60000, 110)], { startMs: base, endMs: base + 20 * 60000 }, { profiles: [], nowMs: base + 400 * 60000 });
    eq(m2.hasRange, false); eq(m2.hasData, true); eq(m2.inRangePct, 0); near(m2.meanMgdl, 105, 1e-9);
  });
  test('Time weighting is truncated at now and handles carry-in readings', () => {
    const base = local(2026, 3, 1, 0, 0);
    const p = mk({ targetLow: 70, targetHigh: 180 });
    // Reading at 23:55 (in range) covers the start of the period. Reading at 00:05 is high.
    const period = { startMs: base, endMs: base + 3600000 }; // only 00:00-01:00
    const m = C.computeMetrics([r(base - 5 * 60000, 100), r(base + 5 * 60000, 200)], period, { profiles: [p], nowMs: base + 30 * 60000 });
    // 00:00-00:05 in (5 min), 00:05-00:25 high (20 min); 00:25-00:30 has no next reading so missing.
    near(m.inRangePct, 20, 1e-9); near(m.abovePct, 80, 1e-9);
    // Period end in the future is clamped to now.
    const m2 = C.computeMetrics([r(base, 100)], { startMs: base, endMs: base + 120 * 60000 }, { profiles: [p], nowMs: base + 15 * 60000, gapLimitMin: 20, expectedInterval: 5 });
    near(m2.coveredMs / 60000, 15, 1e-9);
    near(m2.coveragePct, 100 / 3, 0.05);
  });
  test('Sources: CGM only vs all readings; fingersticks kept separate', () => {
    const base = local(2026, 3, 1, 0, 0);
    const p = mk({ targetLow: 70, targetHigh: 180 });
    const readings = [r(base, 100), r(base + 5 * 60000, 200, 'fingerstick'), r(base + 10 * 60000, 100), r(base + 15 * 60000, 100)];
    const period = { startMs: base, endMs: base + 20 * 60000 };
    const cgm = C.computeMetrics(readings, period, { profiles: [p], nowMs: base + 400 * 60000, sourceMode: 'cgm' });
    eq(cgm.count, 3); eq(cgm.cgmCount, 3); near(cgm.coveredMs / 60000, 20, 1e-9); near(cgm.abovePct, 0, 1e-9); near(cgm.inRangePct, 100, 1e-9);
    const all = C.computeMetrics(readings, period, { profiles: [p], nowMs: base + 400 * 60000, sourceMode: 'all' });
    eq(all.count, 4); eq(all.cgmCount, 3); near(all.coveredMs / 60000, 20, 1e-9); near(all.abovePct, 25, 1e-9); near(all.inRangePct, 75, 1e-9);
    const manualOnly = C.computeMetrics([r(base, 100, 'fingerstick')], { startMs: base, endMs: base + 5 * 60000 }, { profiles: [p], nowMs: base + 400 * 60000, sourceMode: 'all', gapLimitMin: 20 });
    eq(manualOnly.hasRange, true); near(manualOnly.inRangePct, 100, 1e-9);
  });
  test('Profile active on each reading date is used (range change over time)', () => {
    const pOld = mk({ id: 'old', targetLow: 70, targetHigh: 120, startDate: '2026-01-01' });
    const pNew = mk({ id: 'new', targetLow: 70, targetHigh: 180, startDate: '2026-01-02' });
    const base = local(2026, 1, 1, 23, 50); // old profile, high value
    const readings = [r(base, 150), r(base + 5 * 60000, 150), r(base + 10 * 60000, 150), r(base + 15 * 60000, 150), r(base + 20 * 60000, 150), r(base + 25 * 60000, 150)];
    const period = { startMs: base, endMs: local(2026, 1, 2, 0, 30) };
    const auto = C.computeMetrics(readings, period, { profiles: [pOld, pNew], nowMs: local(2026, 1, 3), gapLimitMin: 20 });
    eq(auto.profileIdsUsed.sort().join(','), 'new,old');
    // 23:50-00:00 (10 min) under old -> high; 00:00-00:30 (30 min) under new -> in range.
    near(auto.abovePct, 25, 1e-9); near(auto.inRangePct, 75, 1e-9);
    const forced = C.computeMetrics(readings, period, { profiles: [pOld, pNew], nowMs: local(2026, 1, 3), gapLimitMin: 20, forcedProfileId: 'new' });
    near(forced.inRangePct, 100, 1e-9); eq(forced.profileIdsUsed.join(','), 'new');
  });
  test('Overnight / daytime split window boundaries and edge cap', () => {
    const base = local(2026, 3, 1, 0, 0);
    const p = mk({ targetLow: 70, targetHigh: 180 });
    const readings = [];
    for (let i = 0; i < 288; i++) readings.push(r(base + i * 5 * 60000, i < 72 ? 200 : 100)); // 00:00-06:00 high, rest in range
    const period = { startMs: base, endMs: base + 24 * 60 * 60000 };
    const opts = { profiles: [p], nowMs: base + 48 * 3600000, gapLimitMin: 20, expectedInterval: 5 };
    const night = C.computeMetrics(readings, period, Object.assign({ window: { mode: 'overnight', startMin: 0, endMin: 360 } }, opts));
    const day = C.computeMetrics(readings, period, Object.assign({ window: { mode: 'daytime', startMin: 0, endMin: 360 } }, opts));
    near(night.abovePct, 100, 1e-9); near(night.coveredMs / 60000, 360, 1e-6);
    near(day.inRangePct, 100, 1e-9); near(day.coveredMs / 60000, 1080, 1e-6);
    eq(night.count, 72); eq(day.count, 216);
    eq(C.inOvernight(local(2026, 3, 1, 5, 59), 0, 360), true);
    eq(C.inOvernight(local(2026, 3, 1, 6, 0), 0, 360), false);
    assert(C.windowBoundaryAfter(local(2026, 3, 1, 5, 55), 0, 360) === local(2026, 3, 1, 6, 0), 'boundary should be 06:00');
  });
  test('Percentage rounding always sums to 100', () => {
    const out = C.roundPercents([1, 1, 1]);
    eq(out.reduce((a, b) => a + b, 0), 100); assert(out.every((x) => x === 33 || x === 34));
    eq(C.roundPercents([0, 0, 0]).join(','), '0,0,0');
    eq(C.roundPercents([0.5, 0.5]).reduce((a, b) => a + b, 0), 100);
    eq(C.roundPercents([100, 0, 0]).join(','), '100,0,0');
  });

  /* ---------- percentiles / AGP ---------- */
  test('Percentile interpolation', () => {
    eq(C.percentileSorted([10, 20, 30, 40], 0.5), 25);
    near(C.percentileSorted([10, 20, 30, 40], 0.25), 17.5, 1e-12);
    near(C.percentileSorted([10, 20, 30, 40], 0.75), 32.5, 1e-12);
    const p = C.percentiles([40, 10, 30, 20, 50]);
    eq(p.p10, 14); eq(p.p25, 20); eq(p.p50, 30); eq(p.p75, 40); eq(p.p90, 46);
    eq(C.percentileSorted([], 0.5), null);
    eq(C.percentileSorted([7], 0.9), 7);
  });
  test('AGP computation: 30-minute bins across days', () => {
    const d1 = local(2026, 3, 1, 0, 5), d2 = local(2026, 3, 2, 0, 10), d3 = local(2026, 3, 3, 0, 15);
    const readings = [r(d1, 100), r(d2, 120), r(d3, 140), r(local(2026, 3, 3, 6, 7), 180), r(local(2026, 3, 3, 13, 31), 150)];
    const period = { startMs: local(2026, 3, 1, 0, 0), endMs: local(2026, 3, 4, 0, 0) };
    const agp = C.computeAgp(readings, period, { nowMs: local(2026, 3, 5), sourceMode: 'cgm' });
    eq(agp.count, 5);
    const b0 = agp.bins[0];
    eq(b0.startMin, 0); eq(b0.endMin, 30); eq(b0.count, 3); eq(b0.p50, 120); eq(b0.p10, 104); eq(b0.p90, 136);
    eq(agp.bins[12].count, 1); eq(agp.bins[12].p50, 180);
    eq(agp.bins[27].count, 1); eq(agp.bins[27].p50, 150);
    eq(agp.bins[1].count, 0); eq(agp.bins[1].p50, undefined);
    eq(agp.overall.p50, 140);
    const none = C.computeAgp([r(local(2026, 3, 3, 0, 0), 100, 'fingerstick')], period, { nowMs: local(2026, 3, 5), sourceMode: 'cgm' });
    eq(none.count, 0);
  });
  test('Expected interval derivation and coverage warning level', () => {
    const base = local(2026, 3, 1, 0, 0);
    const arr = [];
    for (let i = 0; i < 12; i++) arr.push(r(base + i * 15 * 60000, 100));
    eq(C.deriveExpectedIntervalMin(arr), 15);
    eq(C.deriveExpectedIntervalMin([r(base, 100), r(base + 5 * 60000, 100)]), 5);
    eq(C.deriveExpectedIntervalMin([r(base, 100)]), 5);
    const p = mk();
    const m = C.computeMetrics(arr, { startMs: base, endMs: base + 12 * 15 * 60000 }, { profiles: [p], nowMs: base + 48 * 3600000, expectedInterval: 'auto' });
    eq(m.expectedIntervalMin, 15); near(m.coveragePct, 100, 0.01); eq(m.lowCoverage, false);
    const m2 = C.computeMetrics(arr, { startMs: base, endMs: base + 12 * 15 * 60000 }, { profiles: [p], nowMs: base + 48 * 3600000, expectedInterval: 5, coverageWarn: 95 });
    near(m2.coveragePct, 100 / 3, 0.05); eq(m2.lowCoverage, true);
  });

  /* ---------- CSV parsing and mapping ---------- */
  test('CSV parsing: BOM, delimiter detection, quotes, CRLF, metadata rows', async () => {
    const lib = '\uFEFFGlucose Data\r\nGenerated,2026-03-01\r\nDevice,Serial Number,Device Timestamp,Record Type,Historic Glucose mg/dL,Scan Glucose mg/dL\r\nFreeStyle,123,01-03-2026 08:00,0,98,\r\nFreeStyle,123,01-03-2026 08:05,0,104,\r\nFreeStyle,123,01-03-2026 08:07,1,,112\r\nFreeStyle,123,01-03-2026 08:10,3,,\r\n';
    eq(CS.detectDelimiter(lib), ',');
    const rows = await CS.parseCsvText(lib, ',');
    eq(rows.length, 7); eq(rows[2][2], 'Device Timestamp'); eq(rows[3][4], '98');
    eq(CS.detectDelimiter('a;b;c\n1;2;3'), ';');
    eq(CS.detectDelimiter('a\tb\tc\n1\t2\t3'), '\t');
    const rows2 = await CS.parseCsvText('"a;b";"c ""quoted"""\r\n"line\nbreak";2\r\n', ';');
    eq(rows2[0][0], 'a;b'); eq(rows2[0][1], 'c "quoted"'); eq(rows2[1][0], 'line\nbreak'); eq(rows2[1][1], '2');
  });
  test('Decimal commas, empty cells and sanity filter 20–600 mg/dL', async () => {
    eq(CS.parseGlucose('5,6', 'mmol/L').mgdl, 5.6 * 18.016);
    eq(CS.parseGlucose('100,4', 'mg/dL').status, 'ok');
    eq(CS.parseGlucose('', 'mg/dL').status, 'empty');
    eq(CS.parseGlucose('abc', 'mg/dL').status, 'invalid');
    eq(CS.parseGlucose('19.9', 'mg/dL').status, 'outOfRange');
    eq(CS.parseGlucose('600.1', 'mg/dL').status, 'outOfRange');
    eq(CS.parseGlucose('1,0', 'mmol/L').status, 'outOfRange'); // 18.016 mg/dL
    eq(CS.parseGlucose('3,5', 'mmol/L').status, 'ok');
    const mapping = { single: true, timeCol: 0, dateCol: -1, clockCol: -1, glucoseCol: 1, unit: 'mmol/L', format: 'dmy_dot', timezone: 'local', filterCol: -1, filterValue: '' };
    eq(CS.mapCsvRow(['01.03.2026 08:00', '5,6'], mapping).mgdl, 5.6 * 18.016);
    eq(CS.mapCsvRow(['01.03.2026 08:05', ''], mapping).reason, 'emptyGlucose');
    eq(CS.mapCsvRow(['01.03.2026 08:10', 'x'], mapping).reason, 'nonNumericGlucose');
    eq(CS.mapCsvRow(['01.03.2026 08:15', '40'], mapping).reason, 'outOfRange');
  });
  test('Timestamp formats, 12-hour clock and timezone treatment', () => {
    eq(CS.parseTimestamp('2026-03-01T08:05:00', 'iso', 'local'), local(2026, 3, 1, 8, 5));
    eq(CS.parseTimestamp('2026-03-01T08:05:00', 'iso', 'utc'), Date.UTC(2026, 2, 1, 8, 5));
    eq(CS.parseTimestamp('2026-03-01T08:05:00Z', 'iso', 'local'), Date.UTC(2026, 2, 1, 8, 5));
    eq(CS.parseTimestamp('2026-03-01T10:05:00+02:00', 'iso', 'local'), Date.UTC(2026, 2, 1, 8, 5));
    eq(CS.parseTimestamp('01-03-2026 08:05', 'dmy', 'local'), local(2026, 3, 1, 8, 5));
    eq(CS.parseTimestamp('03/01/2026 08:05', 'mdy', 'local'), local(2026, 3, 1, 8, 5));
    eq(CS.parseTimestamp('01.03.2026 08:05', 'dmy_dot', 'local'), local(2026, 3, 1, 8, 5));
    eq(CS.parseTimestamp('03/01/2026 08:05 PM', 'mdy_12', 'local'), local(2026, 3, 1, 20, 5));
    eq(CS.parseTimestamp('03/01/2026 12:05 AM', 'mdy_12', 'local'), local(2026, 3, 1, 0, 5));
    eq(CS.parseTimestamp('01-03-2026 12:05 PM', 'dmy_12', 'local'), local(2026, 3, 1, 12, 5));
    eq(CS.parseTimestamp('31-02-2026 08:05', 'dmy', 'local'), null);
    eq(CS.parseTimestamp('03/01/2026 08:05', 'dmy', 'local'), local(2026, 1, 3, 8, 5));
    eq(CS.detectDateFormat(['01-03-2026 08:05', '02-03-2026 08:10'], 'libre'), 'dmy');
    eq(CS.detectDateFormat(['03/01/2026 08:05 PM', '03/02/2026 08:10 PM'], 'carelink'), 'mdy_12');
    eq(CS.detectDateFormat(['2026-03-01T08:05:00'], 'dexcom'), 'iso');
  });
  test('Known layouts: FreeStyle Libre, Dexcom Clarity, Medtronic CareLink', async () => {
    // FreeStyle Libre with metadata rows and mixed record types.
    const libre = 'Glucose Data\nGenerated,2026-03-01\nDevice,Serial Number,Device Timestamp,Record Type,Historic Glucose mg/dL,Scan Glucose mg/dL\nFreeStyle,123,01-03-2026 08:00,0,98,\nFreeStyle,123,01-03-2026 08:05,0,104,\nFreeStyle,123,01-03-2026 08:07,1,,112\nFreeStyle,123,01-03-2026 08:10,3,,\n';
    let recs = await CS.parseCsvText(libre, ',');
    let lay = CS.detectCsvLayout(recs, ',');
    eq(lay.headerRowIndex, 2); eq(lay.mapping.layout, 'libre'); eq(lay.mapping.timeCol, 2); eq(lay.mapping.glucoseCol, 4); eq(lay.mapping.unit, 'mg/dL');
    eq(lay.mapping.format, 'dmy'); eq(lay.mapping.filterCol, 3); eq(lay.mapping.filterValue, '0'); eq(lay.totalDataRows, 4);
    let mapped = lay.previewRows.map((row) => CS.mapCsvRow(row, lay.mapping));
    eq(mapped[0].status, 'ok'); eq(mapped[0].mgdl, 98); eq(mapped[1].status, 'ok'); eq(mapped[2].reason, 'nonGlucoseRow'); eq(mapped[3].reason, 'nonGlucoseRow');
    // Dexcom Clarity
    const dex = 'Index,Timestamp (YYYY-MM-DDThh:mm:ss),Event Type,Glucose Value (mg/dL)\n1,2026-03-01T08:00:00,EGV,110\n2,2026-03-01T08:05:00,EGV,115\n3,2026-03-01T08:07:00,Calibration,,\n';
    recs = await CS.parseCsvText(dex, ','); lay = CS.detectCsvLayout(recs, ',');
    eq(lay.mapping.layout, 'dexcom'); eq(lay.mapping.format, 'iso'); eq(lay.mapping.filterValue, 'EGV'); eq(lay.mapping.glucoseCol, 3);
    mapped = lay.previewRows.map((row) => CS.mapCsvRow(row, lay.mapping));
    eq(mapped[0].ts, local(2026, 3, 1, 8, 0)); eq(mapped[1].mgdl, 115); eq(mapped[2].reason, 'nonGlucoseRow');
    // Medtronic CareLink: separate date and time columns, US 12-hour clock
    const care = 'Data as of,2026-03-01\nIndex,Date,Time,Sensor Glucose (mg/dL),ISIG Value,Event Type\n1,03/01/2026,08:05 AM,132,10.5,Glucose\n2,03/01/2026,08:10 AM,128,10.2,Glucose\n';
    recs = await CS.parseCsvText(care, ','); lay = CS.detectCsvLayout(recs, ',');
    eq(lay.mapping.layout, 'carelink'); eq(lay.mapping.single, false); eq(lay.mapping.dateCol, 1); eq(lay.mapping.clockCol, 2); eq(lay.mapping.format, 'mdy_12'); eq(lay.mapping.unit, 'mg/dL');
    mapped = lay.previewRows.map((row) => CS.mapCsvRow(row, lay.mapping));
    eq(mapped[0].ts, local(2026, 3, 1, 8, 5)); eq(mapped[0].mgdl, 132); eq(mapped[1].ts, local(2026, 3, 1, 8, 10));
  });
  test('CSV fixtures: LibreView US Libre 3 (19 columns, 12-hour clock, mg/dL)', async () => {
    const txt = F.libreUS;
    eq(CS.detectDelimiter(txt), ',');
    const recs = await CS.parseCsvText(txt, ',');
    const lay = CS.detectCsvLayout(recs, ',');
    eq(lay.headerRowIndex, 1); eq(lay.mapping.layout, 'libre'); eq(lay.mapping.single, true);
    eq(lay.mapping.timeCol, 2); eq(lay.mapping.glucoseCol, 4); eq(lay.mapping.unit, 'mg/dL');
    eq(lay.mapping.format, 'mdy_12'); eq(lay.mapping.filterCol, 3); eq(lay.mapping.filterValue, '0'); eq(lay.totalDataRows, 5);
    const mapped = mapAll(recs, lay);
    eq(mapped[0].status, 'ok'); eq(mapped[0].ts, local(2026, 3, 1, 0, 5)); eq(mapped[0].mgdl, 102);
    eq(mapped[1].status, 'ok'); eq(mapped[1].ts, local(2026, 3, 1, 0, 20)); eq(mapped[1].mgdl, 106);
    eq(mapped[2].reason, 'nonGlucoseRow');
    eq(mapped[3].status, 'ok'); eq(mapped[3].ts, local(2026, 3, 1, 13, 5)); eq(mapped[3].mgdl, 124);
    eq(mapped[4].reason, 'nonGlucoseRow');
  });
  test('CSV fixtures: LibreView German and Spanish exports (semicolon, decimal comma, localized headers)', async () => {
    const deTxt = F.libreDE;
    eq(CS.detectDelimiter(deTxt), ';');
    let recs = await CS.parseCsvText(deTxt, ';');
    let lay = CS.detectCsvLayout(recs, ';');
    eq(lay.headerRowIndex, 1); eq(lay.mapping.layout, 'libre'); eq(lay.mapping.unit, 'mmol/L'); eq(lay.mapping.format, 'dmy_dot');
    eq(lay.mapping.timeCol, 2); eq(lay.mapping.glucoseCol, 4); eq(lay.mapping.filterCol, 3); eq(lay.mapping.filterValue, '0'); eq(lay.totalDataRows, 5);
    let mapped = mapAll(recs, lay);
    eq(mapped[0].status, 'ok'); eq(mapped[0].ts, local(2026, 3, 1, 8, 0)); near(mapped[0].mgdl, 5.4 * 18.016, 1e-9);
    eq(mapped[1].ts, local(2026, 3, 1, 8, 5)); near(mapped[1].mgdl, 6.1 * 18.016, 1e-9);
    eq(mapped[2].reason, 'nonGlucoseRow');
    eq(mapped[3].ts, local(2026, 3, 1, 8, 10)); near(mapped[3].mgdl, 12.4 * 18.016, 1e-9);
    eq(mapped[4].reason, 'nonGlucoseRow');
    const esTxt = F.libreES;
    eq(CS.detectDelimiter(esTxt), ';');
    recs = await CS.parseCsvText(esTxt, ';');
    lay = CS.detectCsvLayout(recs, ';');
    eq(lay.headerRowIndex, 1); eq(lay.mapping.layout, 'libre'); eq(lay.mapping.unit, 'mg/dL'); eq(lay.mapping.format, 'dmy');
    eq(lay.mapping.timeCol, 2); eq(lay.mapping.glucoseCol, 4); eq(lay.mapping.filterCol, 3); eq(lay.mapping.filterValue, '0'); eq(lay.totalDataRows, 5);
    mapped = mapAll(recs, lay);
    eq(mapped[0].status, 'ok'); eq(mapped[0].ts, local(2026, 3, 1, 8, 0)); eq(mapped[0].mgdl, 98);
    eq(mapped[1].ts, local(2026, 3, 1, 8, 15)); eq(mapped[1].mgdl, 104);
    eq(mapped[2].reason, 'nonGlucoseRow');
    eq(mapped[3].ts, local(2026, 3, 1, 8, 30)); eq(mapped[3].mgdl, 118);
    eq(mapped[4].reason, 'nonGlucoseRow');
  });
  test('CSV fixtures: Dexcom Clarity US export (BOM, quotes, metadata, EGV filter)', async () => {
    const txt = F.clarityUS;
    eq(txt.charCodeAt(0), 0xFEFF);
    eq(CS.detectDelimiter(txt), ',');
    const recs = await CS.parseCsvText(txt, ',');
    const lay = CS.detectCsvLayout(recs, ',');
    eq(lay.headerRowIndex, 11); eq(lay.headers[0], 'Index'); eq(lay.mapping.layout, 'dexcom'); eq(lay.mapping.format, 'iso');
    eq(lay.mapping.timeCol, 1); eq(lay.mapping.glucoseCol, 7); eq(lay.mapping.unit, 'mg/dL'); eq(lay.mapping.filterCol, 2); eq(lay.mapping.filterValue, 'EGV'); eq(lay.totalDataRows, 5);
    const mapped = mapAll(recs, lay);
    eq(mapped[0].status, 'ok'); eq(mapped[0].ts, local(2026, 3, 1, 8, 0)); eq(mapped[0].mgdl, 110);
    eq(mapped[1].status, 'ok'); eq(mapped[1].ts, local(2026, 3, 1, 8, 5)); eq(mapped[1].mgdl, 115);
    eq(mapped[2].reason, 'nonGlucoseRow'); eq(mapped[3].reason, 'nonGlucoseRow'); eq(mapped[4].reason, 'nonNumericGlucose');
  });
  test('CSV fixtures: Dexcom Clarity German and Spanish exports (semicolon, decimal comma, localized headers)', async () => {
    const deTxt = F.clarityDE;
    eq(CS.detectDelimiter(deTxt), ';');
    let recs = await CS.parseCsvText(deTxt, ';');
    let lay = CS.detectCsvLayout(recs, ';');
    eq(lay.headerRowIndex, 12); eq(lay.mapping.layout, 'dexcom'); eq(lay.mapping.format, 'iso'); eq(lay.mapping.unit, 'mmol/L');
    eq(lay.mapping.timeCol, 1); eq(lay.mapping.glucoseCol, 7); eq(lay.mapping.filterCol, 2); eq(lay.mapping.filterValue, 'EGV'); eq(lay.totalDataRows, 4);
    let mapped = mapAll(recs, lay);
    eq(mapped[0].status, 'ok'); eq(mapped[0].ts, new Date(2026, 0, 1, 0, 4, 45, 0).getTime()); near(mapped[0].mgdl, 6.3 * 18.016, 1e-9);
    eq(mapped[1].ts, new Date(2026, 0, 1, 9, 9, 44, 0).getTime()); near(mapped[1].mgdl, 7.8 * 18.016, 1e-9);
    eq(mapped[2].reason, 'nonNumericGlucose'); eq(mapped[3].reason, 'nonGlucoseRow');
    const esTxt = F.clarityES;
    eq(CS.detectDelimiter(esTxt), ';');
    recs = await CS.parseCsvText(esTxt, ';');
    lay = CS.detectCsvLayout(recs, ';');
    eq(lay.headerRowIndex, 12); eq(lay.mapping.layout, 'dexcom'); eq(lay.mapping.format, 'iso'); eq(lay.mapping.unit, 'mg/dL');
    eq(lay.mapping.glucoseCol, 7); eq(lay.mapping.filterCol, 2); eq(lay.mapping.filterValue, 'EGV'); eq(lay.totalDataRows, 3);
    mapped = mapAll(recs, lay);
    eq(mapped[0].status, 'ok'); eq(mapped[0].ts, local(2026, 3, 1, 8, 0)); eq(mapped[0].mgdl, 104);
    eq(mapped[1].ts, local(2026, 3, 1, 8, 5)); eq(mapped[1].mgdl, 109);
    eq(mapped[2].reason, 'nonGlucoseRow');
  });
  test('CSV fixtures: CareLink 780G sectioned export (Pump and Sensor sections, YYYY/MM/DD)', async () => {
    const txt = F.carelink780G;
    eq(CS.detectDelimiter(txt), ';');
    const recs = await CS.parseCsvText(txt, ';');
    const lay = CS.detectCsvLayout(recs, ';');
    eq(lay.headerRowIndex, 4); eq(lay.mapping.layout, 'carelink'); eq(lay.mapping.single, false);
    eq(lay.mapping.dateCol, 1); eq(lay.mapping.clockCol, 2); eq(lay.headers[lay.mapping.glucoseCol], 'Sensor Glucose (mg/dL)');
    eq(lay.mapping.format, 'ymd'); eq(lay.mapping.unit, 'mg/dL'); eq(lay.totalDataRows, 9);
    const mapped = mapAll(recs, lay);
    const ok = mapped.filter((x) => x.status === 'ok');
    eq(ok.length, 3);
    eq(ok[0].ts, local(2026, 7, 5, 3, 43)); eq(ok[0].mgdl, 108);
    eq(ok[1].ts, local(2026, 7, 5, 3, 38)); eq(ok[1].mgdl, 105);
    eq(ok[2].ts, local(2026, 7, 5, 3, 33)); eq(ok[2].mgdl, 105);
    eq(mapped.filter((x) => x.reason === 'emptyGlucose').length, 5);
    eq(mapped.filter((x) => x.reason === 'nonNumericGlucose').length, 1);
  });
  test('CSV fixtures: CareLink regional exports (EU day-first mmol/L; US 12-hour comma)', async () => {
    const euTxt = F.carelinkEU;
    eq(CS.detectDelimiter(euTxt), ';');
    let recs = await CS.parseCsvText(euTxt, ';');
    let lay = CS.detectCsvLayout(recs, ';');
    eq(lay.headerRowIndex, 1); eq(lay.mapping.layout, 'carelink'); eq(lay.mapping.single, false); eq(lay.mapping.format, 'dmy');
    eq(lay.mapping.dateCol, 1); eq(lay.mapping.clockCol, 2); eq(lay.mapping.glucoseCol, 3); eq(lay.mapping.unit, 'mmol/L'); eq(lay.totalDataRows, 4);
    let mapped = mapAll(recs, lay);
    eq(mapped[0].status, 'ok'); eq(mapped[0].ts, local(2026, 7, 4, 3, 48)); near(mapped[0].mgdl, 6.0 * 18.016, 1e-9);
    eq(mapped[1].ts, local(2026, 7, 4, 3, 53)); near(mapped[1].mgdl, 6.3 * 18.016, 1e-9);
    eq(mapped[2].ts, local(2026, 7, 4, 3, 58)); near(mapped[2].mgdl, 5.9 * 18.016, 1e-9);
    eq(mapped[3].reason, 'emptyGlucose');
    const usTxt = F.carelinkUS;
    eq(CS.detectDelimiter(usTxt), ',');
    recs = await CS.parseCsvText(usTxt, ',');
    lay = CS.detectCsvLayout(recs, ',');
    eq(lay.headerRowIndex, 1); eq(lay.mapping.layout, 'carelink'); eq(lay.mapping.single, false); eq(lay.mapping.format, 'mdy_12'); eq(lay.mapping.unit, 'mg/dL'); eq(lay.totalDataRows, 3);
    mapped = mapAll(recs, lay);
    eq(mapped[0].status, 'ok'); eq(mapped[0].ts, local(2026, 3, 1, 8, 5)); eq(mapped[0].mgdl, 132);
    eq(mapped[1].ts, local(2026, 3, 1, 12, 10)); eq(mapped[1].mgdl, 128);
    eq(mapped[2].ts, local(2026, 3, 2, 0, 5)); eq(mapped[2].mgdl, 119);
  });
  test('Generic CSV: semicolon delimiter, decimal commas, Turkish headers, mmol/L', async () => {
    const txt = '"Glukoz (mmol/L)";"Tarih";"Not"\n"5,6";"01.03.2026 08:00";"açlık"\n"6,1";"01.03.2026 08:05";""\n"çok yüksek";"01.03.2026 08:10";"x"\n';
    eq(CS.detectDelimiter(txt), ';');
    const recs = await CS.parseCsvText(txt, ';');
    const lay = CS.detectCsvLayout(recs, ';');
    eq(lay.headerRowIndex, 0); eq(lay.mapping.layout, 'generic'); eq(lay.mapping.glucoseCol, 0); eq(lay.mapping.timeCol, 1); eq(lay.mapping.unit, 'mmol/L'); eq(lay.mapping.format, 'dmy_dot');
    const mapped = lay.previewRows.map((row) => CS.mapCsvRow(row, lay.mapping));
    eq(mapped[0].status, 'ok'); near(mapped[0].mgdl, 5.6 * 18.016, 1e-9); near(mapped[1].mgdl, 6.1 * 18.016, 1e-9); eq(mapped[2].reason, 'nonNumericGlucose');
    // Headerless generic file: first row is data, columns are numbered.
    const noHead = await CS.parseCsvText('2026-03-01 08:00,100\n2026-03-01 08:05,110\n', ',');
    const lay2 = CS.detectCsvLayout(noHead, ',');
    eq(lay2.headerRowIndex, -1); eq(lay2.headers[0], 'Column 1'); eq(lay2.totalDataRows, 2);
    const map2 = Object.assign({}, lay2.mapping, { format: 'iso' });
    eq(CS.mapCsvRow(noHead[0], map2).mgdl, 100);
  });
  test('Duplicate detection on re-import (timestamp + source)', () => {
    const t1 = local(2026, 3, 1, 8, 0), t2 = local(2026, 3, 1, 8, 5);
    const fileRows = [{ ts: t1, mgdl: 100, source: 'cgm' }, { ts: t2, mgdl: 110, source: 'cgm' }, { ts: t2, mgdl: 110, source: 'cgm' }, { ts: t1, mgdl: 99, source: 'fingerstick' }];
    const existing = [t1 + '|cgm', '1|cgm'];
    const out = CS.dedupeMappedRows(fileRows, existing);
    eq(out.readings.length, 2); eq(out.duplicates, 2);
    eq(out.readings[0].ts, t2); eq(out.readings[0].source, 'cgm'); eq(out.readings[1].source, 'fingerstick');
    const again = CS.dedupeMappedRows(out.readings, existing.concat(out.readings.map((x) => x.ts + '|' + x.source)));
    eq(again.readings.length, 0); eq(again.duplicates, 2);
  });

  /* ---------- periods ---------- */
  test('Period builder: last N days, custom, gestational week, trimester, clamp to delivery', () => {
    const now = local(2026, 3, 10, 12, 0);
    const conv = C.parseTrimesterConvention(null);
    let p = C.buildPeriod({ type: 'last7' }, { timeline: null, convention: conv, nowMs: now });
    eq(p.startDate, '2026-03-04'); eq(p.endDate, '2026-03-10'); eq(p.startMs, local(2026, 3, 4)); eq(p.endMs, local(2026, 3, 11));
    const lmp = C.addDaysYMD('2026-06-01', -280); // 2025-08-25
    const tl = { mode: 'pregnant', method: 'edd', datingDate: '2026-06-01', deliveryDate: '' };
    p = C.buildPeriod({ type: 'gestWeek', week: 10 }, { timeline: tl, convention: conv, nowMs: now });
    eq(p.startDate, C.addDaysYMD(lmp, 70)); eq(p.endDate, C.addDaysYMD(lmp, 76));
    p = C.buildPeriod({ type: 'trimester', trimester: 1 }, { timeline: tl, convention: conv, nowMs: now });
    eq(p.startDate, lmp); eq(p.endDate, C.addDaysYMD(lmp, 97));
    p = C.buildPeriod({ type: 'trimester', trimester: 2 }, { timeline: tl, convention: conv, nowMs: now });
    eq(p.startDate, C.addDaysYMD(lmp, 98)); eq(p.endDate, C.addDaysYMD(lmp, 195));
    p = C.buildPeriod({ type: 'trimester', trimester: 3 }, { timeline: tl, convention: conv, nowMs: now });
    eq(p.startDate, C.addDaysYMD(lmp, 196)); eq(p.endDate, C.addDaysYMD(lmp, 293));
    assert(C.buildPeriod({ type: 'gestWeek', week: 5 }, { timeline: { mode: 'planning' }, convention: conv, nowMs: now }).reason === 'needDating');
    assert(!C.buildPeriod({ type: 'custom', startDate: '2026-03-10', endDate: '2026-03-01' }, { timeline: tl, convention: conv, nowMs: now }).ok);
    const tlD = { mode: 'pregnant', method: 'edd', datingDate: '2026-06-01', deliveryDate: C.addDaysYMD(lmp, 271) };
    p = C.buildPeriod({ type: 'gestWeek', week: 40 }, { timeline: tlD, convention: conv, nowMs: local(2026, 6, 10) });
    assert(!p.ok && p.reason === 'outsidePregnancy', 'week after delivery should be outside pregnancy');
    const whole = C.buildPeriod({ type: 'pregnancy' }, { timeline: tlD, convention: conv, nowMs: local(2026, 6, 10) });
    eq(whole.endDate, C.addDaysYMD(lmp, 271));
  });
  test('Weekly stats by gestational week and calendar matrix', () => {
    const lmp = C.addDaysYMD('2026-06-01', -280);
    const tl = { mode: 'pregnant', method: 'edd', datingDate: '2026-06-01', deliveryDate: '' };
    const conv = C.parseTrimesterConvention(null);
    const readings = [];
    for (let d = 0; d < 14; d++) for (let i = 0; i < 288; i++) readings.push(r(local(2026, 3, 1 + d, 0, 0) + i * 5 * 60000, 100));
    const period = { startMs: local(2026, 3, 1), endMs: local(2026, 3, 15) };
    const weeks = C.buildWeeklyStats(readings, period, { timeline: tl, convention: conv, profiles: [mk()], nowMs: local(2026, 3, 20), expectedInterval: 5, gapLimitMin: 20 });
    assert(weeks.length >= 2, 'expected at least two gestational weeks');
    const totalCount = weeks.reduce((a, w) => a + w.metrics.count, 0);
    eq(totalCount, readings.length);
    assert(weeks.every((w) => w.metrics.hasRange)); near(weeks[0].metrics.inRangePct, 100, 1e-9);
    eq(C.buildWeeklyStats(readings, period, { timeline: { mode: 'planning' }, convention: conv, profiles: [mk()], nowMs: local(2026, 3, 20) }).length, 0);
    // 2026-03-01 is a Sunday; a Monday-first March 2026 calendar starts with Monday 2026-02-23.
    const mat = C.monthMatrix(2026, 2);
    eq(mat.length, 6); eq(mat[0][0].ymd, '2026-02-23'); eq(mat[0][0].inMonth, false); eq(mat[0][6].ymd, '2026-03-01'); eq(mat[0][6].inMonth, true);
    eq(mat[5][2].ymd, '2026-04-01'); eq(mat[5][2].inMonth, false);
  });

  /* ---------- backup validation ---------- */
  function validBackup() {
    return {
      app: 'SokeriPregnant', schemaVersion: 1, exportedAt: '2026-03-01T10:00:00.000Z',
      settings: { language: 'en', unit: 'mmol/L', theme: 'dark', cgmInterval: 5, gapLimit: 20, coverageWarn: 70, trimesterFirstEnd: '13w6d', trimesterSecondEnd: '27w6d', timeline: { mode: 'pregnant', method: 'edd', datingDate: '2026-06-01', deliveryDate: '' }, emergencyNumber: '112' },
      profiles: [mk({ id: 'p1', name: 'Clinic' })],
      readings: [{ ts: local(2026, 3, 1, 8, 0), mgdl: 100, source: 'cgm' }, { ts: local(2026, 3, 1, 8, 5), mgdl: 5.6 * 18.016, source: 'fingerstick' }],
      questions: 'Ask about nights.'
    };
  }
  test('JSON backup validation: valid files, defaults and round trips', () => {
    const res = C.validateBackup(validBackup());
    eq(res.ok, true); eq(res.errors.length, 0); eq(res.data.readings.length, 2); eq(res.data.settings.unit, 'mmol/L'); eq(res.data.settings.cgmInterval, 5);
    eq(res.data.readings[0].id.indexOf('r_'), 0); eq(res.data.profiles[0].name, 'Clinic');
    const minimal = validBackup(); delete minimal.settings; minimal.readings = []; minimal.profiles = [];
    const r2 = C.validateBackup(minimal);
    eq(r2.ok, true); eq(r2.data.settings.language, 'en'); eq(r2.data.settings.unit, 'mg/dL');
    // Simulate export -> JSON text -> validate.
    const exported = JSON.parse(JSON.stringify(validBackup()));
    eq(C.validateBackup(exported).ok, true);
  });
  test('JSON backup validation: strict rejection of bad files', () => {
    assert(!C.validateBackup(null).ok);
    assert(!C.validateBackup([]).ok);
    let b = validBackup(); b.app = 'OtherApp'; assert(C.validateBackup(b).errors.some((e) => e.key === 'import.err.app'));
    b = validBackup(); b.schemaVersion = 2; assert(C.validateBackup(b).errors.some((e) => e.key === 'import.err.version'));
    b = validBackup(); b.readings[0].mgdl = 900; assert(C.validateBackup(b).errors.some((e) => e.key === 'import.err.readingValue'));
    b = validBackup(); b.readings[0].mgdl = 10; assert(!C.validateBackup(b).ok);
    b = validBackup(); b.readings[0].source = 'sample'; assert(C.validateBackup(b).errors.some((e) => e.key === 'import.err.readingSource'));
    b = validBackup(); b.readings[0].ts = 'not a time'; assert(C.validateBackup(b).errors.some((e) => e.key === 'import.err.readingTime'));
    b = validBackup(); b.readings = {}; assert(C.validateBackup(b).errors.some((e) => e.key === 'import.err.readings'));
    b = validBackup(); b.profiles[0].targetLow = 200; b.profiles[0].targetHigh = 100; assert(C.validateBackup(b).errors.some((e) => e.key === 'profile.err.targetOrder'));
    b = validBackup(); b.profiles.push(Object.assign({}, b.profiles[0])); assert(C.validateBackup(b).errors.some((e) => e.key === 'import.err.profile'));
    b = validBackup(); b.settings.language = 'xx'; assert(C.validateBackup(b).errors.some((e) => e.key === 'import.err.settings'));
    for (const code of ['en', 'tr', 'es', 'fr', 'de', 'ar']) { b = validBackup(); b.settings.language = code; eq(C.validateBackup(b).ok, true, 'language ' + code + ' must be accepted'); }
    b = validBackup(); b.settings.cgmInterval = 7; assert(C.validateBackup(b).errors.some((e) => e.key === 'import.err.settings'));
    b = validBackup(); b.settings.emergencyNumber = '<script>'; assert(C.validateBackup(b).errors.some((e) => e.key === 'import.err.settings'));
    b = validBackup(); b.questions = 42; assert(C.validateBackup(b).errors.some((e) => e.key === 'import.err.generic'));
    b = validBackup(); b.readings[0].ts = 0; assert(C.validateBackup(b).errors.some((e) => e.key === 'import.err.readingTime'));
  });
  test('Encrypted JSON backup: WebCrypto round trip, validation and tamper checks', async () => {
    const source = validBackup();
    const enc1 = await ST.encryptBackup(source, 'correct horse battery');
    eq(enc1.app, 'SokeriPregnant'); eq(enc1.format, 'encrypted-backup'); eq(enc1.v, 1); eq(enc1.enc, 'aes-gcm'); eq(enc1.kdf, 'PBKDF2-SHA256'); eq(enc1.iterations, ST.PBKDF2_ITERATIONS);
    eq(ST.isEncryptedBackup(enc1), true); eq(ST.isEncryptedRecord(enc1), false); eq(C.validateBackup(enc1).ok, false);
    const wire = JSON.stringify(enc1);
    assert(wire.indexOf('Clinic') === -1 && wire.indexOf('nights') === -1 && wire.indexOf('2026-03-01') === -1, 'encrypted backup must not contain plaintext');
    const enc2 = await ST.encryptBackup(source, 'correct horse battery');
    assert(enc1.salt !== enc2.salt && enc1.iv !== enc2.iv && enc1.ciphertext !== enc2.ciphertext, 'fresh salt, IV and ciphertext expected');
    const dec = await ST.decryptBackup(JSON.parse(wire), 'correct horse battery');
    const res = C.validateBackup(dec);
    eq(res.ok, true); eq(res.data.readings.length, 2); eq(res.data.profiles[0].name, 'Clinic'); eq(res.data.questions, 'Ask about nights.'); eq(res.data.settings.unit, 'mmol/L');
    eq(await rejectionCode(() => ST.decryptBackup(enc1, 'wrong password')), 'BAD_PASSWORD');
    const tampered = JSON.parse(wire);
    const mid = Math.floor(tampered.ciphertext.length / 2);
    tampered.ciphertext = tampered.ciphertext.slice(0, mid) + (tampered.ciphertext[mid] === 'A' ? 'B' : 'A') + tampered.ciphertext.slice(mid + 1);
    eq(await rejectionCode(() => ST.decryptBackup(tampered, 'correct horse battery')), 'BAD_PASSWORD');
  });
  test('Encrypted JSON backup: strict format rejection and unavailable crypto', async () => {
    eq(ST.isEncryptedBackup(validBackup()), false);
    eq(ST.isEncryptedBackup(null), false); eq(ST.isEncryptedBackup({}), false);
    const salt = ST.bytesToB64(new Uint8Array(16)), iv = ST.bytesToB64(new Uint8Array(12)), ct = ST.bytesToB64(new Uint8Array(16));
    const base = { app: 'SokeriPregnant', format: 'encrypted-backup', v: 1, enc: 'aes-gcm', kdf: 'PBKDF2-SHA256', iterations: ST.PBKDF2_ITERATIONS, salt: salt, iv: iv, ciphertext: ct };
    let bad = JSON.parse(JSON.stringify(base)); bad.app = 'OtherApp';
    eq(ST.isEncryptedBackup(bad), false); eq(await rejectionCode(() => ST.decryptBackup(bad, 'password')), 'NOT_ENCRYPTED_BACKUP');
    bad = JSON.parse(JSON.stringify(base)); bad.iterations = 1000; eq(ST.isEncryptedBackup(bad), false);
    bad = JSON.parse(JSON.stringify(base)); bad.ciphertext = ''; eq(ST.isEncryptedBackup(bad), false);
    bad = JSON.parse(JSON.stringify(base)); bad.iv = 'AAAA'; eq(ST.isEncryptedBackup(bad), true); eq(await rejectionCode(() => ST.decryptBackup(bad, 'password')), 'CORRUPT_BACKUP');
    const plain = ST.makePlainRecord(C.freshState()); eq(ST.isEncryptedBackup(plain), false);
    const lockShape = { app: 'SokeriPregnant', format: 'encrypted', enc: 'aes-gcm', kdf: 'PBKDF2-SHA256', iterations: 600000, salt: salt, iv: iv, ciphertext: ct };
    eq(ST.isEncryptedRecord(lockShape), true); eq(ST.isEncryptedBackup(lockShape), false); eq(await rejectionCode(() => ST.decryptBackup(lockShape, '1234')), 'NOT_ENCRYPTED_BACKUP');
    ST.setCryptoForTests({});
    try {
      eq(ST.cryptoAvailable(), false);
      eq(await rejectionCode(() => ST.encryptBackup(validBackup(), 'correct horse battery')), 'NO_CRYPTO');
      eq(await rejectionCode(() => ST.decryptBackup(base, 'correct horse battery')), 'NO_CRYPTO');
    } finally { ST.setCryptoForTests(null); }
    eq(ST.cryptoAvailable(), true);
  });

  /* ---------- sample data & settings ---------- */
  test('Fictional sample data: about 60 days, valid values, deterministic', () => {
    const now = local(2026, 3, 10, 15, 0);
    const s1 = C.generateSample(now, 'Sample'), s2 = C.generateSample(now, 'Sample');
    assert(s1.readings.length > 15000 && s1.readings.length < 18000, 'expected about 17k CGM readings, got ' + s1.readings.length);
    eq(s1.readings.length, s2.readings.length);
    assert(s1.readings.every((x) => x.source === 'sample' && x.mgdl >= 20 && x.mgdl <= 600));
    eq(C.getDating(s1.timeline).edd, C.addDaysYMD('2026-03-10', 70));
    eq(s1.profile.id, '__sample__'); eq(C.validateProfile(s1.profile, [], null).length, 0);
    eq(s1.readings[0].ts, local(2026, 1, 10, 0, 0)); // 59 days before 2026-03-10
    assert(s1.readings.some((x) => x.mgdl < s1.profile.targetLow) && s1.readings.some((x) => x.mgdl > s1.profile.targetHigh), 'sample should include in, below and above values');
  });
  test('Settings normalization handles bad or partial data', () => {
    const d = C.normalizeSettings(null);
    eq(d.language, 'en'); eq(d.unit, 'mg/dL'); eq(d.theme, 'light'); eq(d.cgmInterval, 'auto'); eq(d.gapLimit, 20); eq(d.coverageWarn, 70);
    eq(d.timeline.mode, 'planning');
    const s = C.normalizeSettings({ language: 'en', unit: 'mmol/L', theme: 'neon', cgmInterval: 7, gapLimit: 999, coverageWarn: -5, emergencyNumber: '<b>', trimesterFirstEnd: '27w6d', trimesterSecondEnd: '13w6d', timeline: { mode: 'pregnant', method: 'lmp', datingDate: 'bad' } });
    eq(s.language, 'en'); eq(s.unit, 'mmol/L'); eq(s.theme, 'light'); eq(s.cgmInterval, 'auto'); eq(s.gapLimit, 20); eq(s.coverageWarn, 70);
    eq(s.emergencyNumber, '112'); eq(s.trimesterFirstEnd, '13w6d'); eq(s.timeline.mode, 'planning'); eq(s.timeline.datingDate, '');
  });

  test('Languages: six languages, English default, complete translations', () => {
    const codes = ['en', 'tr', 'es', 'fr', 'de', 'ar'];
    eq(I.DEFAULT_LANG, 'en'); eq(I.languages().map((l) => l.code).join(','), codes.join(','));
    eq(codes.every((c) => I.isLang(c)), true); eq(I.isLang('xx'), false);
    const enKeys = Object.keys(I.I18N.en);
    eq(enKeys.length, 737);
    const ph = (s) => (String(s).match(/\{\w+\}/g) || []).sort().join(',');
    const critical = ['urgent.body', 'urgent.note', 'gate.onboard.p1b', 'gate.onboard.p2b', 'gate.onboard.p3b', 'gate.onboard.privacyMore', 'gate.lock.forgotNote', 'gate.lock.resetConfirm', 'settings.lockHonest', 'settings.lockNoCrypto', 'backup.noCrypto', 'backup.wrongPassword', 'settings.aboutBody', 'settings.aboutData', 'settings.resetBody', 'data.deleteAllConfirm2', 'data.exportNote', 'data.encExport.note', 'data.json.replaceNote', 'data.json.lockNote', 'range.requiredBody', 'home.aboutBody', 'settings.coverageWarnHint', 'summary.footer'];
    for (const code of codes) {
      const table = I.I18N[code];
      eq(Object.keys(table).length, enKeys.length, code + ' key count');
      for (const k of enKeys) {
        assert(typeof table[k] === 'string' && table[k].trim().length > 0, code + ' missing ' + k);
        eq(ph(table[k]), ph(I.I18N.en[k]), code + ' placeholder mismatch ' + k);
      }
      assert(I.t(code, 'nav.home') !== 'nav.home', code + ' nav.home translation missing');
      assert(I.t(code, 'gate.onboard.p1b').length > 20, code + ' safety text missing');
      const urgent = I.t(code, 'urgent.body', { number: '112' });
      assert(urgent.indexOf('112') >= 0 && urgent.indexOf('{number}') < 0, code + ' urgent body must show the emergency number');
      if (code !== 'en') {
        for (const k of critical) assert(table[k] !== I.I18N.en[k], code + ' safety/privacy text is not translated: ' + k);
      }
    }
    eq(I.t('xx', 'nav.home'), 'Overview'); eq(I.dir('ar'), 'rtl'); eq(I.dir('en'), 'ltr'); eq(I.dir('fr'), 'ltr');
    eq(I.locale(), 'en-GB'); eq(I.t('de', 'settings.lang.fr'), 'Français'); eq(I.t('es', 'settings.lang.de'), 'Deutsch');
    assert(I.pct('ar', 42, 0).indexOf('42') >= 0, 'Arabic percentage should show digits');
  });

  async function run() {
    const results = [];
    for (const t of tests) {
      try { await t.fn(); results.push({ name: t.name, ok: true }); }
      catch (e) { results.push({ name: t.name, ok: false, error: e && e.message ? e.message : String(e) }); }
    }
    return results;
  }

  if (isNode) {
    run().then((results) => {
      let failed = 0;
      for (const r of results) {
        if (r.ok) console.log('PASS  ' + r.name);
        else { failed++; console.log('FAIL  ' + r.name + '\n      ' + r.error); }
      }
      console.log('\n' + (results.length - failed) + ' passed, ' + failed + ' failed, ' + results.length + ' total');
      process.exitCode = failed ? 1 : 0;
    }).catch((e) => { console.error(e); process.exitCode = 1; });
  } else {
    const start = () => {
      run().then((results) => {
        const list = document.getElementById('testList');
        const sum = document.getElementById('testSummary');
        let failed = 0;
        list.innerHTML = results.map((r) => {
          if (!r.ok) failed++;
          return `<li class="test-item ${r.ok ? 'pass' : 'fail'}"><span class="test-mark">${r.ok ? 'PASS' : 'FAIL'}</span><span>${r.name.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]))}${r.ok ? '' : `<br><code>${String(r.error).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]))}</code>`}</span></li>`;
        }).join('');
        sum.textContent = `${results.length - failed} passed, ${failed} failed, ${results.length} total`;
        sum.className = failed ? 'test-summary fail' : 'test-summary pass';
      });
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
