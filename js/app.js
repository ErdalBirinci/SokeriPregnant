/* SokeriPregnant app controller: state, views, events, import wizard and settings. */
(function () {
  'use strict';
  const C = Sokeri.core, I = Sokeri.i18n, ST = Sokeri.storage, CS = Sokeri.csvCore, CSV = Sokeri.csv, CH = Sokeri.charts;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const APP_VERSION = '1.1.0';
  const VIEW_ICONS = {
    home: 'home', trace: 'trace', agp: 'agp', calendar: 'calendar', weeks: 'weeks', compare: 'compare',
    summary: 'summary', data: 'data', settings: 'settings', urgent: 'urgent'
  };
  const ICON_PATHS = {
    home: '<path d="M4 11.5 12 5l8 6.5"/><path d="M6.5 10.5V19h11v-8.5"/><path d="M10 19v-5h4v5"/>',
    trace: '<path d="M4 17l4-6 4 3 4-8 4 5"/><circle cx="8" cy="11" r="1.2" fill="currentColor" stroke="none"/><circle cx="16" cy="6" r="1.2" fill="currentColor" stroke="none"/>',
    agp: '<path d="M4 19V5"/><path d="M4 19h16"/><path d="M7 15c2-5 4-5 6 0s4 2 5-4"/><path d="M7 9c2-2 4-2 6 0s4 2 5-1" opacity=".55"/>',
    calendar: '<rect x="4" y="5.5" width="16" height="14" rx="2.5"/><path d="M4 10h16M8 3.5v4M16 3.5v4"/><circle cx="9" cy="14" r="1" fill="currentColor" stroke="none"/><circle cx="13" cy="14" r="1" fill="currentColor" stroke="none"/>',
    weeks: '<path d="M4 19V5"/><path d="M4 19h16"/><rect x="7" y="11" width="3" height="5" rx="1"/><rect x="12" y="7" width="3" height="9" rx="1"/><rect x="17" y="9" width="3" height="7" rx="1"/>',
    compare: '<path d="M4 19V5M20 19V5M4 19h16"/><rect x="7" y="11" width="3" height="6" rx="1"/><rect x="14" y="7" width="3" height="10" rx="1"/>',
    summary: '<path d="M7 3.5h7l4 4V20.5H7z"/><path d="M14 3.5v4h4"/><path d="M10 12h5M10 15.5h5"/>',
    data: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.5-2-3.4-2.3 1a7 7 0 0 0-2-1.2L14.2 3h-4.4l-.4 2.7a7 7 0 0 0-2 1.2l-2.3-1-2 3.4 2 1.5A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.5 2 3.4 2.3-1a7 7 0 0 0 2 1.2l.4 2.7h4.4l.4-2.7a7 7 0 0 0 2-1.2l2.3 1 2-3.4-2-1.5c.1-.4.1-.8.1-1.2z"/>',
    urgent: '<path d="M12 4 3.5 19h17z"/><path d="M12 9.5v4.5"/><circle cx="12" cy="16.6" r=".9" fill="currentColor" stroke="none"/>',
    eye: '<path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="2.7"/>',
    eyeOff: '<path d="M3 3l18 18"/><path d="M10.6 6.2A9.8 9.8 0 0 1 12 6c6 0 9.5 6 9.5 6a16 16 0 0 1-3 3.6M6.3 7.6A16 16 0 0 0 2.5 12S6 18 12 18c1.1 0 2.1-.2 3-.5"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/><circle cx="12" cy="15.5" r="1.2" fill="currentColor" stroke="none"/>',
    shield: '<path d="M12 3.5 5 6v5.5c0 4.3 2.9 7.6 7 9 4.1-1.4 7-4.7 7-9V6z"/><path d="M9 12l2.2 2.2L15.2 10"/>',
    download: '<path d="M12 4v11"/><path d="M7.5 10.5 12 15l4.5-4.5"/><path d="M5 19.5h14"/>',
    upload: '<path d="M12 16V5"/><path d="M7.5 9.5 12 5l4.5 4.5"/><path d="M5 19.5h14"/>',
    trash: '<path d="M4.5 7h15M9 7V5h6v2M6.5 7l.8 12.5h9.4L17.5 7"/><path d="M10 10.5v6M14 10.5v6"/>',
    print: '<path d="M7 8V4h10v4"/><rect x="4" y="8" width="16" height="9" rx="2"/><path d="M7 14h10v6H7z"/>',
    edit: '<path d="M4 20l1-4L16.5 4.5l3 3L8 19z"/><path d="M14.5 6.5l3 3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><circle cx="12" cy="7.8" r="1" fill="currentColor" stroke="none"/>',
    check: '<path d="M5 12.5l4.3 4.3L19 7.5"/>',
    arrowLeft: '<path d="M14.5 5.5 8 12l6.5 6.5"/>',
    arrowRight: '<path d="M9.5 5.5 16 12l-6.5 6.5"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    file: '<path d="M7 3.5h7l4 4V20.5H7z"/><path d="M14 3.5v4h4"/>',
    spark: '<path d="M12 3.5 13.9 9l5.6 2-5.6 2L12 18.5 10.1 13 4.5 11l5.6-2z"/>'
  };

  let state = C.freshState();
  let gateMode = null;        // 'onboard' | 'lock' | null
  let gateLang = 'en';
  let gateEmergency = '112';
  let storedEncryptedRecord = null;
  let keyInfo = null;
  let storageMode = 'indexeddb';
  let storageBanner = null;   // 'corrupt' | 'unavailable' | null
  let storageWarned = false;
  let wizard = null;
  let jsonImport = null;
  let encryptedImport = null;
  let backupExportBusy = false;
  let pendingConfirm = null;
  let modalOnClose = null;
  let modalBusy = null;       // function returning true while a modal must not close
  let modalOpener = null;     // element to focus again after the modal closes
  let ui = { view: 'home', period: { type: 'last30' }, profileMode: 'auto', traceDate: null, calendarYM: null, compareA: 'last7', compareB: 'prev7', entryFilter: 'all', entriesLimit: 60, pointKey: null };
  let toastTimer = null;
  let saveChain = Promise.resolve();
  let lastDay = C.todayYMD();
  let lastActivity = Date.now();
  let idleTimer = null;
  let swipe = null;
  let lastSwipeAt = 0;
  let activeOverlay = null;   // { type: 'nav' | 'modal', pushed: boolean }
  let pendingHistoryBacks = 0;
  let lastHiddenAt = null;

  /* ================= generic helpers ================= */
  function esc(s) { return String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  function uid(prefix) { return (prefix || 'id') + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8); }
  function clone(obj) { return JSON.parse(JSON.stringify(obj)); }
  function svgIcon(name, cls) { return `<span class="icon ${cls || ''}" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICON_PATHS[name] || ICON_PATHS.info}</svg></span>`; }
  function S() { return state.settings; }
  function lang() { return gateMode ? gateLang : state.settings.language; }
  function T(key, params) { return I.t(lang(), key, params); }
  function hidden() { return gateMode ? false : !!state.settings.hideNumbers; }
  function unit() { return state.settings.unit; }
  function fNum(n, dec) { return hidden() ? '•••' : I.num(lang(), n, dec || 0); }
  function fPct(n, dec) { return I.pct(lang(), n, dec || 0, hidden()); }
  function fG(mgdl) { return hidden() ? '•••' : I.glucose(lang(), unit(), mgdl, false); }
  function fGU(mgdl) { return hidden() ? '•••' : I.glucoseWithUnit(lang(), unit(), mgdl, false); }
  function fDate(ymd, style) { return I.formatDate(lang(), ymd, style); }
  function fTime(ts) { return I.formatTime(lang(), ts); }
  function fDateTime(ts) { return I.formatDateTime(lang(), ts); }
  function gaParts(gaDays) { const w = Math.floor(gaDays / 7), d = ((gaDays % 7) + 7) % 7; return { w, d }; }
  function gaShort(gaDays) { const p = gaParts(gaDays); return I.t(lang(), 'timeline.gaShort', { w: p.w, d: p.d }); }
  function triName(n) { return I.t(lang(), 'timeline.trimester', { n }); }
  function sourceLabel(src) { return T('source.' + (src === 'sample' ? 'cgm' : src)); }
  function telHref(num) { const cleaned = String(num || '112').replace(/[^0-9+]/g, ''); return 'tel:' + (cleaned || '112'); }
  function nowMs() { return Date.now(); }
  function mkDate(y, m, d) { return `${y}-${C.pad2(m)}-${C.pad2(d)}`; }
  function datetimeLocalValue(ts) { const d = new Date(ts); return `${d.getFullYear()}-${C.pad2(d.getMonth() + 1)}-${C.pad2(d.getDate())}T${C.pad2(d.getHours())}:${C.pad2(d.getMinutes())}`; }
  function parseDatetimeLocal(v) {
    const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(String(v || ''));
    if (!m) return null;
    const y = +m[1], mo = +m[2], d = +m[3], h = +m[4], mi = +m[5], s = m[6] ? +m[6] : 0;
    if (!C.isValidYMD(`${m[1]}-${m[2]}-${m[3]}`) || h > 23 || mi > 59 || s > 59) return null;
    return new Date(y, mo - 1, d, h, mi, s, 0).getTime();
  }

  /* ================= data context ================= */
  function viewData() {
    if (state.sample && state.sample.active) {
      return { readings: state.sample.readings, profiles: [state.sample.profile], timeline: state.sample.timeline, isSample: true };
    }
    return { readings: state.readings.filter((r) => r.source !== 'sample'), profiles: state.profiles, timeline: state.settings.timeline, isSample: false };
  }
  function conv() { return C.parseTrimesterConvention({ firstEnd: S().trimesterFirstEnd, secondEnd: S().trimesterSecondEnd }); }
  function realReadings() { return state.readings.filter((r) => r.source !== 'sample'); }
  function profileName(p) { if (!p) return ''; return p.id === '__sample__' ? T('sample.profileName') : p.name; }
  function forcedId(vd) { return (ui.profileMode !== 'auto' && vd.profiles.some((p) => p.id === ui.profileMode)) ? ui.profileMode : null; }
  function forcedProfile(vd) { const id = forcedId(vd); return id ? vd.profiles.find((p) => p.id === id) : null; }
  function metricOpts(vd, extra) {
    return Object.assign({
      nowMs: nowMs(), sourceMode: S().includeManual ? 'all' : 'cgm', gapLimitMin: S().gapLimit,
      expectedInterval: S().cgmInterval, coverageWarn: S().coverageWarn, profiles: vd.profiles,
      forcedProfileId: forcedId(vd), convention: conv()
    }, extra || {});
  }
  function getPeriod(spec, vd) { return C.buildPeriod(spec || ui.period, { timeline: vd.timeline, convention: conv(), nowMs: nowMs() }); }
  function getMetrics(vd, period, extra) { return C.computeMetrics(vd.readings, period, metricOpts(vd, extra)); }
  function periodLabel(period) { return period && period.ok ? T(period.labelKey, period.labelParams) : ''; }
  function periodRange(period) { return period && period.ok ? T('period.range', { from: fDate(period.startDate, 'medium'), to: fDate(period.endDate, 'medium') }) : ''; }
  function bandProfileFor(vd, period) {
    const fp = forcedProfile(vd);
    if (fp) return fp;
    const end = Math.min(period.endMs, nowMs());
    const ymd = end > period.startMs ? C.ymdOfTs(end - 1) : C.todayYMD();
    return C.resolveProfileForDate(vd.profiles, ymd);
  }
  function profilesUsed(vd, period, metrics) {
    const fp = forcedProfile(vd);
    if (fp) return [fp];
    const ids = (metrics && metrics.profileIdsUsed) || [];
    if (ids.length) return ids.map((id) => vd.profiles.find((p) => p.id === id)).filter(Boolean);
    const bp = bandProfileFor(vd, period);
    return bp ? [bp] : [];
  }
  function defaultTraceDate(vd) {
    if (!vd.readings.length) return C.todayYMD();
    let latest = 0;
    for (const r of vd.readings) if (r.ts > latest) latest = r.ts;
    const ymd = C.ymdOfTs(latest);
    return ymd > C.todayYMD() ? C.todayYMD() : ymd;
  }
  function dayRange(ymd) { return { startMs: C.localMidnight(ymd), endMs: C.nextMidnight(ymd), startDate: ymd, endDate: ymd }; }
  function timelineChip(tl) {
    const info = C.timelineForDate(tl, tl._date, conv());
    if (!info.hasDating) return '';
    if (info.status === 'postpartum') return T('timeline.chip.postpartum');
    if (info.status === 'before') return T('timeline.chip.before');
    return T('timeline.chip.pregnant', { ga: gaShort(info.gaDays), tri: triName(info.trimester) });
  }
  function timelineInfoFor(tl, ymd) { return C.timelineForDate(tl, ymd, conv()); }
  function chipForInfo(info) {
    if (!info.hasDating) return T('timeline.chip.planning');
    if (info.status === 'postpartum') return T('timeline.chip.postpartum');
    if (info.status === 'before') return T('timeline.chip.before');
    return T('timeline.chip.pregnant', { ga: gaShort(info.gaDays), tri: triName(info.trimester) });
  }

  /* ================= state normalization & persistence ================= */
  function normalizeState(raw) {
    const out = C.freshState();
    out.lockEnabled = false;
    if (!raw || typeof raw !== 'object') return out;
    out.settings = C.normalizeSettings(raw.settings);
    out.lockEnabled = !!(raw.lockEnabled || (raw.settings && raw.settings.lockEnabled));
    if (Array.isArray(raw.profiles)) {
      out.profiles = raw.profiles.filter((p) => p && typeof p === 'object' && typeof p.id === 'string' && typeof p.name === 'string' &&
        C.isFiniteNum(p.targetLow) && C.isFiniteNum(p.targetHigh) && C.isFiniteNum(p.low) && C.isFiniteNum(p.high)).map((p) => ({
        id: p.id, name: String(p.name).slice(0, 60), startDate: C.isValidYMD(p.startDate) ? p.startDate : '',
        veryLow: C.isFiniteNum(p.veryLow) ? p.veryLow : null, low: p.low, targetLow: p.targetLow, targetHigh: p.targetHigh, high: p.high,
        veryHigh: C.isFiniteNum(p.veryHigh) ? p.veryHigh : null, createdAt: C.isFiniteNum(p.createdAt) ? p.createdAt : 0
      })).slice(0, 50);
    }
    if (Array.isArray(raw.readings)) {
      out.readings = raw.readings.filter((r) => r && C.isFiniteNum(r.ts) && C.isFiniteNum(r.mgdl) && r.mgdl >= 20 && r.mgdl <= 600 &&
        ['cgm', 'fingerstick', 'other'].indexOf(r.source) >= 0).map((r) => ({
        id: typeof r.id === 'string' && r.id ? r.id : uid('r'), ts: Math.round(r.ts), mgdl: r.mgdl, source: r.source, createdAt: C.isFiniteNum(r.createdAt) ? r.createdAt : 0
      }));
    }
    out.questions = typeof raw.questions === 'string' ? raw.questions.slice(0, 10000) : '';
    if (raw.sample && raw.sample.active && Array.isArray(raw.sample.readings) && raw.sample.profile && raw.sample.timeline) {
      out.sample = {
        active: true, generatedAt: C.isFiniteNum(raw.sample.generatedAt) ? raw.sample.generatedAt : nowMs(),
        profile: raw.sample.profile, timeline: C.normalizeSettings({ timeline: raw.sample.timeline }).timeline,
        readings: raw.sample.readings.filter((r) => r && C.isFiniteNum(r.ts) && C.isFiniteNum(r.mgdl) && r.source === 'sample')
      };
    }
    return out;
  }
  function stateFromPlainRecord(record) {
    if (!record) return { state: C.freshState(), fresh: true };
    if (record.format === 'plain' && record.data && typeof record.data === 'object') return { state: normalizeState(record.data), fresh: false };
    if (record.data && typeof record.data === 'object' && record.app === 'SokeriPregnant') return { state: normalizeState(record.data), fresh: false };
    if (record.settings || record.readings) return { state: normalizeState(record), fresh: false };
    throw new Error('UNKNOWN_RECORD');
  }
  function persist() {
    const snapshot = clone(state);
    delete snapshot.lockEnabled;
    snapshot.settings.lockEnabled = !!state.lockEnabled;
    const ki = keyInfo;
    const meta = { lang: state.settings.language, emergencyNumber: state.settings.emergencyNumber };
    const run = async () => {
      try {
        let rec;
        if (ki) rec = await ST.sealState(snapshot, ki, meta);
        else rec = ST.makePlainRecord(snapshot);
        const res = await ST.saveRecord(rec);
        storageMode = res.mode;
        if (!res.ok && !storageWarned) {
          storageWarned = true;
          showToast(T('toast.storageError'));
          if (storageMode === 'memory') { storageBanner = 'unavailable'; }
        }
      } catch (e) {
        if (!storageWarned) { storageWarned = true; showToast(T('toast.storageError')); }
      }
    };
    saveChain = saveChain.then(run, run);
    return saveChain;
  }

  /* ================= document, theme, navigation ================= */
  function applySettings() {
    const s = state.settings;
    const activeLang = I.isLang(gateMode ? gateLang : s.language) ? (gateMode ? gateLang : s.language) : I.DEFAULT_LANG;
    document.documentElement.lang = activeLang;
    document.documentElement.dir = I.dir(activeLang);
    document.documentElement.dataset.theme = s.theme;
    document.documentElement.dataset.largeText = s.largeText ? 'true' : 'false';
    const pt = $('#privacyToggle');
    if (pt) {
      pt.setAttribute('aria-pressed', s.hideNumbers ? 'true' : 'false');
      $('#privacyLabel').textContent = s.hideNumbers ? T('header.showNumbers') : T('header.hideNumbers');
      $('#privacyIcon').innerHTML = s.hideNumbers ? svgIcon('eyeOff') : svgIcon('eye');
      pt.setAttribute('aria-label', s.hideNumbers ? T('header.showNumbers') : T('header.hideNumbers'));
    }
    $('#menuLabel').textContent = T('nav.menu');
    $('#menuBtn').setAttribute('aria-label', T('nav.menu'));
    $('#navPrivacyNote').textContent = T('nav.privacyNote');
    $('#navUrgent').textContent = T('nav.urgent');
  }
  function navItems() {
    return ['home', 'trace', 'agp', 'calendar', 'weeks', 'compare', 'summary', 'data', 'settings'];
  }
  function renderNav() {
    const cur = gateMode ? '' : ui.view;
    const nav = $('#navList');
    nav.setAttribute('aria-label', T('nav.label'));
    nav.innerHTML = navItems().map((v) => `<button type="button" class="nav-item" data-nav="${v}" ${cur === v ? 'aria-current="page"' : ''}>${svgIcon(VIEW_ICONS[v])}<span>${esc(T('nav.' + v))}</span></button>`).join('');
    $('#navDrawer').setAttribute('aria-label', T('nav.label'));
  }
  /* Android Back closes an open menu or dialog before it can leave the app. */
  function pushOverlayHistory(type) {
    try {
      if (activeOverlay) { activeOverlay.type = type; return; }
      activeOverlay = { type: type, pushed: false };
      history.pushState({ sokeriOverlay: type }, '');
      activeOverlay.pushed = true;
    } catch (e) { activeOverlay = null; }
  }
  function releaseOverlayHistory(type) {
    if (!activeOverlay || activeOverlay.type !== type) return;
    const pushed = activeOverlay.pushed;
    activeOverlay = null;
    if (!pushed) return;
    try {
      if (history.state && history.state.sokeriOverlay) {
        pendingHistoryBacks += 1;
        history.back();
      }
    } catch (e) { pendingHistoryBacks = Math.max(0, pendingHistoryBacks - 1); }
  }
  function openNav() {
    document.body.classList.add('nav-open');
    $('#navScrim').hidden = false;
    $('#menuBtn').setAttribute('aria-expanded', 'true');
    pushOverlayHistory('nav');
    const first = $('#navList .nav-item');
    if (first) first.focus();
  }
  function closeNav(returnFocus) {
    const wasOpen = document.body.classList.contains('nav-open');
    document.body.classList.remove('nav-open');
    $('#navScrim').hidden = true;
    $('#menuBtn').setAttribute('aria-expanded', 'false');
    if (wasOpen) releaseOverlayHistory('nav');
    if (wasOpen && returnFocus) $('#menuBtn').focus();
  }
  function navigate(view, opts) {
    const o = opts || {};
    if (gateMode) return;
    const vd = viewData();
    ui.view = view;
    ui.pointKey = null;
    if (view === 'trace') {
      if (o.date) ui.traceDate = o.date;
      else if (!ui.traceDate || o.resetDate) ui.traceDate = defaultTraceDate(vd);
    }
    if (view === 'calendar') {
      if (o.ymd) { const [y, m] = o.ymd.split('-').map(Number); ui.calendarYM = { year: y, month: m - 1 }; }
      else if (!ui.calendarYM) { const d = new Date(); ui.calendarYM = { year: d.getFullYear(), month: d.getMonth() }; }
    }
    closeNav(false);
    render({ focusMain: true, scrollTop: !o.keepScroll });
  }
  function render(opts) {
    const o = opts || {};
    if (gateMode) { renderGate(); return; }
    applySettings();
    const vd = viewData();
    const views = {
      home: viewHome, trace: viewTrace, agp: viewAgp, calendar: viewCalendar, weeks: viewWeeks,
      compare: viewCompare, summary: viewSummary, data: viewDataPage, settings: viewSettings, urgent: viewUrgent
    };
    const fn = views[ui.view] || viewHome;
    $('#view').innerHTML = fn(vd);
    renderNav();
    if (o.focusKey) {
      const el = document.querySelector(`[data-focus="${o.focusKey}"]`);
      if (el && !el.disabled) el.focus();
    } else if (o.focusMain) {
      const main = $('#main');
      main.focus({ preventScroll: true });
    }
    if (o.scrollTop) { try { window.scrollTo({ top: 0, behavior: 'auto' }); } catch (e) { window.scrollTo(0, 0); } }
  }

  /* ================= toast & modal ================= */
  function showToast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 4200);
  }
  function announceModal(msg) {
    const el = $('#modalLive');
    if (el && el.textContent !== msg) el.textContent = msg;
  }
  function focusModalTitle() {
    const h = $('#modalTitle');
    if (h) { try { h.focus({ preventScroll: true }); } catch (e) { try { h.focus(); } catch (e2) { /* ignore */ } } }
  }
  function restoreModalFocus() {
    const el = modalOpener; modalOpener = null;
    if (!el || !el.isConnected) return;
    if (el.closest && el.closest('#dialogRoot')) return;
    if (el.disabled) return;
    if (el.getClientRects && el.getClientRects().length === 0) return;
    try { el.focus({ preventScroll: true }); } catch (e) { try { el.focus(); } catch (e2) { /* ignore */ } }
  }
  function openModal(opts) {
    const hadModal = !!$('#appModal');
    const opener = hadModal ? modalOpener : document.activeElement;
    closeModal(true, true, true);
    modalOpener = opener;
    const wide = opts.wide ? ' modal-wide' : '';
    $('#dialogRoot').innerHTML = `<dialog class="modal${wide}" id="appModal" aria-modal="true" aria-labelledby="modalTitle">
      <div class="modal-inner">
        <div class="modal-head"><div><h2 id="modalTitle" tabindex="-1">${esc(opts.title || '')}</h2>${opts.sub ? `<p class="modal-sub">${esc(opts.sub)}</p>` : ''}</div><button type="button" class="modal-close" data-action="modal-close" aria-label="${esc(T('common.close'))}">×</button></div>
        <div class="modal-body">${opts.html || ''}</div>
        ${opts.actions ? `<div class="modal-actions">${opts.actions}</div>` : ''}
      </div><div id="modalLive" class="sr-only" role="status" aria-live="polite" aria-atomic="true"></div></dialog>`;
    const dlg = $('#appModal');
    modalOnClose = opts.onClose || null;
    modalBusy = opts.busy || null;
    dlg.addEventListener('cancel', (ev) => { ev.preventDefault(); closeModal(); });
    dlg.addEventListener('click', (ev) => { if (ev.target === dlg) closeModal(); });
    dlg.addEventListener('keydown', (ev) => {
      if (ev.key !== 'Tab') return;
      const f = $$('button:not([disabled]), a[href], input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', dlg).filter((el) => el.getClientRects().length > 0);
      if (!f.length) { ev.preventDefault(); return; }
      const first = f[0], last = f[f.length - 1];
      const idx = f.indexOf(document.activeElement);
      if (idx === -1) { ev.preventDefault(); (ev.shiftKey ? last : first).focus(); return; }
      if (ev.shiftKey && idx === 0) { ev.preventDefault(); last.focus(); }
      else if (!ev.shiftKey && idx === f.length - 1) { ev.preventDefault(); first.focus(); }
    });
    try { dlg.showModal(); } catch (e) { dlg.setAttribute('open', ''); }
    pushOverlayHistory('modal');
    if (opts.onMount) { try { opts.onMount(dlg); } catch (e) { /* ignore */ } }
  }
  function disposeWizard() {
    const w = wizard; wizard = null;
    if (!w || !w.worker) return;
    try { if (w.jobId) w.worker.cancel(w.jobId); } catch (e) { /* ignore */ }
    try { w.worker.terminate(); } catch (e) { /* ignore */ }
  }
  function closeModal(force, preserveWizard, keepHistoryEntry) {
    if (!force && modalBusy && modalBusy()) return;
    if (!preserveWizard) disposeWizard();
    const dlg = $('#appModal');
    if (dlg && dlg.open) { try { dlg.close(); } catch (e) { /* ignore */ } }
    const hadContent = !!$('#dialogRoot').innerHTML;
    $('#dialogRoot').innerHTML = '';
    if (!preserveWizard) { jsonImport = null; encryptedImport = null; }
    modalBusy = null;
    const cb = modalOnClose; modalOnClose = null;
    if (cb) { try { cb(); } catch (e) { /* ignore */ } }
    else if (pendingConfirm) { const p = pendingConfirm; pendingConfirm = null; p(false); }
    if (!keepHistoryEntry) { releaseOverlayHistory('modal'); restoreModalFocus(); }
    if (!force && hadContent) { /* focus returns to the opener in restoreModalFocus */ }
  }
  function confirmDialog(opts) {
    return new Promise((resolve) => {
      pendingConfirm = null;
      openModal({
        title: opts.title, html: `<p>${esc(opts.body || '')}</p>`,
        actions: `<button type="button" class="btn btn-secondary" data-action="confirm-no">${esc(opts.cancelLabel || T('common.cancel'))}</button><button type="button" class="btn ${opts.danger ? 'btn-danger' : 'btn-primary'}" data-action="confirm-yes">${esc(opts.confirmLabel || T('common.confirm'))}</button>`,
        onClose: () => { if (pendingConfirm) { const p = pendingConfirm; pendingConfirm = null; p(false); } },
        onMount: (dlg) => { const b = $(opts.danger ? '[data-action="confirm-no"]' : '[data-action="confirm-yes"]', dlg); if (b) b.focus(); }
      });
      pendingConfirm = resolve;
    });
  }
  function resolveConfirm(yes) {
    const p = pendingConfirm; pendingConfirm = null;
    closeModal(true);
    if (p) p(!!yes);
  }
  function showErrorDialog(title, lines) {
    openModal({
      title, html: `<div class="form-error">${esc(T('data.json.invalidBody'))}${lines && lines.length ? `<ul class="error-list">${lines.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>` : ''}</div>`,
      actions: `<button type="button" class="btn btn-primary" data-action="modal-close">${esc(T('common.close'))}</button>`
    });
  }

  /* ================= gates (onboarding, lock, urgent overlay) ================= */
  function urgentBlock(l, number, headingTag) {
    const h = headingTag || 'h1';
    return `<${h}>${esc(I.t(l, 'urgent.title'))}</${h}>
      <p class="urgent-body">${esc(I.t(l, 'urgent.body', { number }))}</p>
      <p><a class="btn btn-urgent" href="${telHref(number)}">${svgIcon('urgent')} ${esc(I.t(l, 'urgent.call', { number }))}</a></p>
      <p class="urgent-note">${esc(I.t(l, 'urgent.note'))}</p>`;
  }
  function openUrgentOverlay() {
    const l = gateMode ? gateLang : state.settings.language;
    const number = gateMode ? gateEmergency : state.settings.emergencyNumber;
    openModal({
      title: I.t(l, 'urgent.q'),
      html: `<div class="urgent-page" role="document">${urgentBlock(l, number, 'h3')}<p class="small muted">${esc(I.t(l, 'urgent.noteNumber'))}</p></div>`,
      actions: `<button type="button" class="btn btn-secondary" data-action="modal-close">${esc(I.t(l, 'common.close'))}</button>`
    });
  }
  function renderGate() {
    const root = $('#gateRoot');
    const l = gateLang;
    if (gateMode === 'onboard') {
      const tl = (k, p) => I.t(l, k, p);
      root.innerHTML = `<div class="gate" role="dialog" aria-modal="true" aria-labelledby="gateTitle">
        <div class="gate-inner"><div class="gate-card">
          <div class="gate-brand"><img src="./icons/icon.svg" alt="" width="42" height="42">SokeriPregnant</div>
          <div class="gate-lang" role="group" aria-label="${esc(tl('gate.onboard.lang'))}"><span class="label">${esc(tl('gate.onboard.lang'))}</span>
            ${I.languages().map((x) => `<button type="button" class="btn btn-small lang-chip ${l === x.code ? 'btn-primary' : 'btn-secondary'}" data-action="gate-lang" data-lang="${x.code}" aria-pressed="${l === x.code}" lang="${x.code}">${esc(x.name)}</button>`).join('')}
          </div>
          <h1 id="gateTitle">${esc(tl('gate.onboard.title'))}</h1>
          <p class="lede">${esc(tl('gate.onboard.lede'))}</p>
          <ul class="gate-points">
            <li class="gate-point"><span class="gp-icon">${svgIcon('info')}</span><div><strong>${esc(tl('gate.onboard.p1t'))}</strong><p>${esc(tl('gate.onboard.p1b'))}</p></div></li>
            <li class="gate-point"><span class="gp-icon">${svgIcon('shield')}</span><div><strong>${esc(tl('gate.onboard.p2t'))}</strong><p>${esc(tl('gate.onboard.p2b'))}</p></div></li>
            <li class="gate-point"><span class="gp-icon">${svgIcon('settings')}</span><div><strong>${esc(tl('gate.onboard.p3t'))}</strong><p>${esc(tl('gate.onboard.p3b'))}</p></div></li>
          </ul>
          <p class="small muted">${esc(tl('gate.onboard.privacyMore'))}</p>
          <div class="gate-actions"><button type="button" class="btn btn-primary" data-action="onboard-accept">${esc(tl('gate.onboard.accept'))}</button></div>
          <div class="gate-urgent"><button type="button" class="btn btn-small btn-urgent-link" data-action="gate-urgent">${esc(tl('gate.onboard.urgent'))}</button></div>
        </div></div></div>`;
    } else if (gateMode === 'lock') {
      const tl = (k, p) => I.t(l, k, p);
      root.innerHTML = `<div class="gate" role="dialog" aria-modal="true" aria-labelledby="gateTitle">
        <div class="gate-inner"><div class="gate-card lock-card">
          <div class="gate-brand"><img src="./icons/icon.svg" alt="" width="42" height="42">SokeriPregnant</div>
          <h1 id="gateTitle">${esc(tl('gate.lock.title'))}</h1>
          <p class="lede">${esc(tl('gate.lock.lede'))}</p>
          <form data-form="unlock" novalidate>
            <div class="field"><label for="lockPass">${esc(tl('gate.lock.label'))}</label>
              <input class="input" id="lockPass" name="pass" type="password" autocomplete="current-password" required autofocus></div>
            <button type="submit" class="btn btn-primary btn-block" id="unlockBtn">${esc(tl('gate.lock.unlock'))}</button>
            <p class="lock-error" id="lockError" role="alert" aria-live="assertive"></p>
          </form>
          <div class="lock-forgot"><details><summary>${esc(tl('gate.lock.forgot'))}</summary>
            <p>${esc(tl('gate.lock.forgotNote'))}</p>
            <button type="button" class="btn btn-small btn-danger" data-action="lock-reset">${esc(tl('gate.lock.reset'))}</button>
          </details></div>
          <div class="gate-urgent"><button type="button" class="btn btn-small btn-urgent-link" data-action="gate-urgent">${esc(tl('gate.lock.urgent'))}</button></div>
        </div></div></div>`;
    } else {
      root.innerHTML = '';
    }
    renderNav();
  }
  function showOnboarding() {
    gateMode = 'onboard';
    gateLang = I.isLang(state.settings.language) ? state.settings.language : I.DEFAULT_LANG;
    gateEmergency = state.settings.emergencyNumber;
    $('#app').setAttribute('inert', '');
    $('#app').setAttribute('aria-hidden', 'true');
    closeNav(false);
    applySettings();
    renderGate();
  }
  function showLockGate() {
    gateMode = 'lock';
    gateLang = (storedEncryptedRecord && I.isLang(storedEncryptedRecord.lang)) ? storedEncryptedRecord.lang : I.DEFAULT_LANG;
    gateEmergency = (storedEncryptedRecord && typeof storedEncryptedRecord.emergencyNumber === 'string') ? storedEncryptedRecord.emergencyNumber : '112';
    keyInfo = null;
    $('#app').setAttribute('inert', '');
    $('#app').setAttribute('aria-hidden', 'true');
    closeNav(false);
    applySettings();
    renderGate();
  }
  function exitGate() {
    gateMode = null;
    $('#app').removeAttribute('inert');
    $('#app').removeAttribute('aria-hidden');
    $('#gateRoot').innerHTML = '';
    hidePrivacyShield();
    lastActivity = Date.now();
  }
  async function acceptOnboarding() {
    state.settings.onboarded = true;
    gateMode = null;
    exitGate();
    applySettings();
    render({ focusMain: true, scrollTop: true });
    await persist();
  }
  async function handleUnlockSubmit(form) {
    const pass = fe(form, 'pass').value;
    const errEl = $('#lockError');
    const btn = $('#unlockBtn');
    if (!storedEncryptedRecord) { errEl.textContent = T('gate.lock.corrupt'); return; }
    btn.disabled = true; btn.textContent = I.t(gateLang, 'gate.lock.busy'); errEl.textContent = '';
    try {
      const res = await ST.unlockRecord(storedEncryptedRecord, pass);
      state = normalizeState(res.state);
      state.lockEnabled = true;
      keyInfo = res.keyInfo;
      storedEncryptedRecord = null;
      exitGate();
      applySettings();
      render({ focusMain: true, scrollTop: true });
      startIdleWatch();
    } catch (e) {
      const code = e && e.code;
      if (code === 'NO_CRYPTO') errEl.textContent = I.t(gateLang, 'gate.lock.noCrypto');
      else if (code === 'CORRUPT') errEl.textContent = I.t(gateLang, 'gate.lock.corrupt');
      else errEl.textContent = I.t(gateLang, 'gate.lock.wrong');
      btn.disabled = false; btn.textContent = I.t(gateLang, 'gate.lock.unlock');
      fe(form, 'pass').select();
    }
  }
  async function lockReset() {
    const ok = await confirmDialog({ title: I.t(gateLang, 'gate.lock.forgot'), body: I.t(gateLang, 'gate.lock.resetConfirm'), confirmLabel: I.t(gateLang, 'gate.lock.reset'), danger: true });
    if (!ok) return;
    await ST.clearAll();
    storedEncryptedRecord = null; keyInfo = null;
    state = C.freshState(); state.lockEnabled = false;
    exitGate();
    ui = { view: 'home', period: { type: 'last30' }, profileMode: 'auto', traceDate: null, calendarYM: null, compareA: 'last7', compareB: 'prev7', entryFilter: 'all', entriesLimit: 60, pointKey: null };
    applySettings();
    showOnboarding();
  }
  async function togglePrivacy() {
    if (gateMode) return;
    state.settings.hideNumbers = !state.settings.hideNumbers;
    applySettings();
    const focusKey = document.activeElement && document.activeElement.id === 'privacyToggle' ? 'privacyToggle' : null;
    render({ focusKey: focusKey || undefined });
    if (focusKey) { const b = $('#privacyToggle'); if (b) b.focus(); }
    await persist();
  }

  /* ================= app lock sessions ================= */
  function showPrivacyShield() {
    if (gateMode) return;
    const el = $('#privacyShield');
    if (!el || el.open) return;
    try { el.showModal(); } catch (e) { try { el.setAttribute('open', ''); } catch (e2) { /* ignore */ } }
  }
  function hidePrivacyShield() {
    const el = $('#privacyShield');
    if (!el) return;
    if (el.open) { try { el.close(); } catch (e) { try { el.removeAttribute('open'); } catch (e2) { /* ignore */ } } }
    else if (el.hasAttribute('open')) el.removeAttribute('open');
  }
  function startIdleWatch() {
    if (idleTimer) clearInterval(idleTimer);
    idleTimer = setInterval(() => {
      if (gateMode || !state.lockEnabled || !keyInfo) return;
      const mins = Number(state.settings.autoLockMinutes) || 0;
      if (mins > 0 && Date.now() - lastActivity > mins * 60000) lockApp();
    }, 10000);
  }
  function markActivity() {
    if (!gateMode) lastActivity = Date.now();
  }
  async function lockApp() {
    if (!state.lockEnabled || !keyInfo || gateMode) return;
    await saveChain;
    storedEncryptedRecord = await ST.sealState(clone(Object.assign({}, state, { lockEnabled: true })), keyInfo, { lang: state.settings.language, emergencyNumber: state.settings.emergencyNumber }).catch(() => null);
    if (!storedEncryptedRecord) { showToast(T('toast.storageError')); return; }
    closeModal(true);
    state = C.freshState();
    keyInfo = null;
    ui.view = 'home'; ui.pointKey = null;
    showLockGate();
    hidePrivacyShield();
  }
  /* ================= shared view fragments ================= */
  function pageHead(titleKey, ledeKey) {
    return `<header class="view-head"><h1>${esc(T(titleKey))}</h1><p class="lede">${esc(T(ledeKey))}</p></header>`;
  }
  function teamNote() { return `<p class="team-note">${esc(T('stat.teamNote'))}</p>`; }
  function cautionBanner(text) { return `<div class="banner banner-caution" role="note">${svgIcon('info')}<p>${esc(text || T('caution.lowCoverage'))}</p></div>`; }
  function sampleBannerHtml(vd) {
    if (!vd.isSample) return '';
    return `<div class="banner banner-sample" role="status">${svgIcon('info')}<p>${esc(T('home.sampleBanner'))}</p><button type="button" class="btn btn-small btn-secondary" data-action="sample-remove">${esc(T('home.sampleRemove'))}</button></div>`;
  }
  function storageBannerHtml() {
    if (!storageBanner) return '';
    const key = storageBanner === 'corrupt' ? 'banner.storageCorrupt' : 'banner.storageUnavailable';
    return `<div class="banner banner-storage" role="alert">${svgIcon('info')}<p>${esc(T(key))}</p><button type="button" class="btn btn-small btn-secondary" data-action="banner-dismiss">${esc(T('banner.dismiss'))}</button></div>`;
  }
  function dataTable(summary, inner) {
    return `<details class="data-table"><summary>${esc(T('common.viewDataTable'))}</summary><div class="table-scroll">${inner}</div></details>`;
  }
  function tile(label, value, sub, cls) {
    return `<div class="metric-tile ${cls || ''}"><span class="metric-label">${esc(label)}</span><span class="metric-value">${esc(value)}</span>${sub ? `<span class="metric-sub">${esc(sub)}</span>` : ''}</div>`;
  }
  function metricsTiles(m) {
    if (!m.hasData) return '';
    const mean = fGU(m.meanMgdl);
    const sd = fGU(m.sdMgdl);
    const cv = fPct(m.cvPct, 1);
    const mm = `${fG(m.minMgdl)}–${fG(m.maxMgdl)} ${unit()}`;
    const rd = `${fNum(m.count)}`;
    const cov = fPct(m.coveragePct, 1);
    const expSub = `${T('metric.everyMin', { min: fNum(m.expectedIntervalMin) })} · ${T('metric.expectedCount', { n: fNum(Math.round(m.expectedReadings)) })}`;
    return `<div class="metrics-grid">${tile(T('metric.mean'), mean, '', '')}${tile(T('metric.sd'), sd)}${tile(T('metric.cv'), cv)}${tile(T('metric.minMax'), mm)}${tile(T('metric.readings'), rd, T('metric.cgmReadings') + ': ' + fNum(m.cgmCount))}${tile(T('metric.coverage'), cov, expSub)}</div>`;
  }
  function availableBandKeys(profile) {
    if (!profile) return ['veryLow', 'low', 'inRange', 'high', 'veryHigh'];
    const keys = [];
    if (C.isFiniteNum(profile.veryLow)) keys.push('veryLow');
    keys.push('low', 'inRange', 'high');
    if (C.isFiniteNum(profile.veryHigh)) keys.push('veryHigh');
    return keys;
  }
  function bandLegend(profile) {
    return availableBandKeys(profile).map((k) => `<li><span class="swatch sw-${k}" aria-hidden="true"></span>${esc(T('band.' + k))}</li>`).join('');
  }
  function thresholdLegend(profile) {
    const u = unit();
    let items = `<li><span class="line-key band" aria-hidden="true"></span>${esc(T('trace.legendTarget', { low: fG(profile.targetLow), high: fG(profile.targetHigh), unit: u }))}</li>`;
    items += `<li><span class="line-key dashed" aria-hidden="true"></span>${esc(T('trace.legendLow', { v: fG(profile.low), unit: u }))}</li>`;
    items += `<li><span class="line-key dashed" aria-hidden="true"></span>${esc(T('trace.legendHigh', { v: fG(profile.high), unit: u }))}</li>`;
    if (C.isFiniteNum(profile.veryLow)) items += `<li><span class="line-key dashed" aria-hidden="true"></span>${esc(T('trace.legendVeryLow', { v: fG(profile.veryLow), unit: u }))}</li>`;
    if (C.isFiniteNum(profile.veryHigh)) items += `<li><span class="line-key dashed" aria-hidden="true"></span>${esc(T('trace.legendVeryHigh', { v: fG(profile.veryHigh), unit: u }))}</li>`;
    items += `<li><span class="line-key cgm-dot" aria-hidden="true"></span>${esc(T('trace.legendCgm'))}</li>`;
    items += `<li><span class="line-key finger" aria-hidden="true"></span>${esc(T('trace.legendFinger'))}</li>`;
    items += `<li><span class="line-key" aria-hidden="true"></span>${esc(T('trace.legendOther'))}</li>`;
    return `<ul class="legend">${items}</ul>`;
  }
  function periodInvalidCard(period) {
    const key = 'period.invalid.' + (period.reason || 'badPeriod');
    return `<div class="empty-state"><h2>${esc(T(key))}</h2><div class="btn-row"><button type="button" class="btn btn-primary" data-action="goto-timeline">${esc(T('period.goTimeline'))}</button><button type="button" class="btn btn-secondary" data-action="period-default">${esc(T('period.last30'))}</button></div></div>`;
  }
  function rangeRequiredCard(vd) {
    return `<div class="card"><div class="empty-state"><h2>${esc(T('range.requiredTitle'))}</h2><p>${esc(T('range.requiredBody'))}</p><div class="btn-row">
      <button type="button" class="btn btn-primary" data-action="profile-new">${esc(T('range.enterCta'))}</button>
      <button type="button" class="btn btn-secondary" data-nav="trace">${esc(T('nav.trace'))}</button>
      <button type="button" class="btn btn-secondary" data-nav="agp">${esc(T('nav.agp'))}</button>
      ${!vd.readings.length ? `<button type="button" class="btn btn-ghost" data-action="sample-load-confirm">${esc(T('settings.sampleLoad'))}</button>` : ''}
    </div></div></div>`;
  }
  function noDataCard(vd, titleKey, bodyKey, extraButtons) {
    return `<div class="empty-state"><h2>${esc(T(titleKey))}</h2><p>${esc(T(bodyKey))}</p><div class="btn-row">
      <button type="button" class="btn btn-primary" data-nav="data">${esc(T('home.start.import'))}</button>
      <button type="button" class="btn btn-secondary" data-action="period-default">${esc(T('period.last30'))}</button>
      ${extraButtons || ''}
    </div></div>`;
  }
  function profileModeSelect(vd) {
    if (!vd.profiles.length) return '';
    const fid = forcedId(vd);
    return `<div class="field"><label for="profileMode">${esc(T('period.profileMode'))}</label><select id="profileMode" class="select" data-change="profile-mode" data-focus="profileMode">
      <option value="auto" ${!fid ? 'selected' : ''}>${esc(T('period.byDate'))}</option>
      ${vd.profiles.map((p) => `<option value="${esc(p.id)}" ${fid === p.id ? 'selected' : ''}>${esc(profileName(p))} · ${esc(fG(p.targetLow))}–${esc(fG(p.targetHigh))} ${esc(unit())}</option>`).join('')}
    </select></div>`;
  }
  function periodControls(vd, period) {
    const spec = ui.period;
    const type = spec.type || 'last30';
    const dating = C.getDating(vd.timeline);
    const types = ['last7', 'last14', 'last30', 'gestWeek', 'trimester', 'pregnancy', 'custom'];
    let extra = '';
    if (type === 'gestWeek') {
      const w = C.clamp(Number(spec.week) || 0, 0, 42);
      extra += `<div class="field field-narrow"><label for="periodWeek">${esc(T('period.weekLabel'))}</label><select id="periodWeek" class="select" data-change="period-week" data-focus="periodWeek">`;
      for (let k = 0; k <= 42; k++) {
        let label;
        if (dating) { const s = C.addDaysYMD(dating.lmp, k * 7), e = C.addDaysYMD(dating.lmp, k * 7 + 6); label = T('period.weekOption', { week: k, from: fDate(s, 'short'), to: fDate(e, 'short') }); }
        else label = T('weeks.weekLabel', { week: k });
        extra += `<option value="${k}" ${k === w ? 'selected' : ''}>${esc(label)}</option>`;
      }
      extra += '</select></div>';
    } else if (type === 'trimester') {
      const n = Number(spec.trimester) === 2 ? 2 : Number(spec.trimester) === 3 ? 3 : 1;
      extra += `<div class="field field-sm"><label for="periodTrimester">${esc(T('period.trimester'))}</label><select id="periodTrimester" class="select" data-change="period-trimester" data-focus="periodTrimester">
        ${[1, 2, 3].map((k) => `<option value="${k}" ${k === n ? 'selected' : ''}>${esc(T('period.tri' + k))}</option>`).join('')}</select></div>`;
    } else if (type === 'custom') {
      const today = C.todayYMD();
      extra += `<div class="field field-narrow"><label for="periodStart">${esc(T('period.start'))}</label><input id="periodStart" class="input" type="date" value="${esc(spec.startDate || today)}" data-change="period-start" data-focus="periodStart"></div>`;
      extra += `<div class="field field-narrow"><label for="periodEnd">${esc(T('period.end'))}</label><input id="periodEnd" class="input" type="date" value="${esc(spec.endDate || today)}" data-change="period-end" data-focus="periodEnd"></div>`;
    }
    return `<div class="period-bar no-print" role="group" aria-label="${esc(T('period.label'))}">
      <div class="field"><label for="periodType">${esc(T('period.label'))}</label><select id="periodType" class="select" data-change="period-type" data-focus="periodType">${types.map((t) => `<option value="${t}" ${t === type ? 'selected' : ''}>${esc(T('period.' + t))}</option>`).join('')}</select></div>
      ${extra}${profileModeSelect(vd)}
      ${period.ok && period.endMs > nowMs() ? `<p class="period-note">${esc(T('period.effectiveNote'))}</p>` : ''}
    </div>`;
  }
  function setPeriodType(type, vd) {
    if (type === 'gestWeek') {
      let w = 20;
      const info = timelineInfoFor(vd.timeline, C.todayYMD());
      if (info.status === 'pregnant') w = C.clamp(Math.floor(info.gaDays / 7), 0, 42);
      ui.period = { type, week: w };
    } else if (type === 'trimester') {
      let n = 1;
      const info = timelineInfoFor(vd.timeline, C.todayYMD());
      if (info.status === 'pregnant' && info.trimester) n = info.trimester;
      ui.period = { type, trimester: n };
    } else if (type === 'custom') {
      const t = C.todayYMD();
      ui.period = { type, startDate: C.addDaysYMD(t, -29), endDate: t };
    } else ui.period = { type };
  }

  /* ================= Overview ================= */
  function rangePanelHtml(vd, period, m) {
    const list = profilesUsed(vd, period, m);
    const fp = forcedProfile(vd);
    if (!list.length) return '';
    if (fp || list.length === 1) {
      const p = list[0];
      const extra = [];
      if (C.isFiniteNum(p.veryLow)) extra.push(T('band.veryLow') + ': ' + fG(p.veryLow));
      extra.push(T('profile.low').replace(/\s*\(.*\)$/, '') + ': ' + fG(p.low));
      extra.push(T('profile.high').replace(/\s*\(.*\)$/, '') + ': ' + fG(p.high));
      if (C.isFiniteNum(p.veryHigh)) extra.push(T('band.veryHigh') + ': ' + fG(p.veryHigh));
      return `<section class="card range-panel" aria-labelledby="rangePanelTitle"><p class="eyebrow">${esc(T('range.inUse'))}</p><h2 id="rangePanelTitle">${esc(T('range.yourRange', { low: fG(p.targetLow), high: fG(p.targetHigh), unit: unit() }))}</h2><p class="range-name">${esc(profileName(p))}${p.startDate ? ' · ' + esc(T('profile.startFrom', { date: fDate(p.startDate, 'medium') })) : ''}</p><p class="small muted">${esc(extra.join(' · '))} ${esc(unit())}</p>${fp ? '' : `<p class="small muted">${esc(T('range.multiNote'))}</p>`}</section>`;
    }
    return `<section class="card range-panel" aria-labelledby="rangePanelTitle"><p class="eyebrow">${esc(T('range.multi'))}</p><h2 id="rangePanelTitle" class="sr-only">${esc(T('range.multi'))}</h2><ul class="range-list">${list.map((p) => `<li><strong>${esc(profileName(p))}</strong>${esc(T('range.yourRange', { low: fG(p.targetLow), high: fG(p.targetHigh), unit: unit() }))}<br><span class="small muted">${p.startDate ? esc(T('profile.startFrom', { date: fDate(p.startDate, 'medium') })) : esc(T('profile.openEnded'))}</span></li>`).join('')}</ul><p class="small muted">${esc(T('range.multiNote'))}</p></section>`;
  }
  function splitCardsHtml(vd, period, m) {
    const startMin = C.parseHM(S().overnightStart), endMin = C.parseHM(S().overnightEnd);
    if (startMin === endMin) return '';
    const o = metricOpts(vd, { window: { mode: 'overnight', startMin, endMin } });
    const d = metricOpts(vd, { window: { mode: 'daytime', startMin, endMin } });
    const om = C.computeMetrics(vd.readings, period, o);
    const dm = C.computeMetrics(vd.readings, period, d);
    const card = (title, x) => `<div class="split-card"><h3>${esc(title)}</h3>${x.hasTime && x.hasRange ? `<p class="split-big">${esc(fPct(x.rounded.inRange))} <span class="small muted">${esc(T('band.inRange'))}</span></p><p>${esc(T('compare.mean'))}: ${esc(fGU(x.meanMgdl))} · ${esc(T('metric.readings'))}: ${esc(fNum(x.count))}</p>` : `<p>${esc(T('home.noTime'))}</p><p>${esc(T('metric.readings'))}: ${esc(fNum(x.count))}</p>`}</div>`;
    return `<section class="card"><h2>${esc(T('home.splitTitle'))}</h2><div class="split-grid">${card(T('home.overnightTitle', { start: S().overnightStart, end: S().overnightEnd }), om)}${card(T('home.daytimeTitle'), dm)}</div><p class="chart-note">${esc(T('home.splitNote'))}</p></section>`;
  }
  function viewHome(vd) {
    const period = getPeriod(ui.period, vd);
    let h = pageHead('home.title', 'home.lede') + storageBannerHtml() + sampleBannerHtml(vd) + periodControls(vd, period);
    if (!period.ok) return h + periodInvalidCard(period) + teamNote();
    const m = getMetrics(vd, period, { profiles: vd.profiles });
    if (!vd.profiles.length) {
      h += rangeRequiredCard(vd);
      if (m.hasData) {
        h += `<section class="card"><h2>${esc(T('home.rawMetricsTitle'))}</h2><p class="muted">${esc(T('home.rawMetricsBody'))}</p>${cautionBannerIf(m)}${metricsTiles(m)}<div class="btn-row"><button type="button" class="btn btn-secondary" data-nav="trace">${esc(T('home.openTrace'))}</button><button type="button" class="btn btn-secondary" data-nav="agp">${esc(T('home.openAgp'))}</button></div></section>`;
      }
      return h + teamNote();
    }
    if (!m.hasData) return h + noDataCard(vd, 'home.noData.title', 'home.noData.body') + teamNote();
    const used = profilesUsed(vd, period, m);
    const legendProfile = used.length === 1 ? used[0] : null;
    let main = '';
    if (m.hasTime && m.hasRange) {
      const b = m.rounded;
      main = `<section class="card" aria-labelledby="homeDistTitle">
        <div class="chart-title-row"><h3 id="homeDistTitle">${esc(T('band.below'))} · ${esc(T('band.inRange'))} · ${esc(T('band.above'))}</h3><span class="pill pill-primary">${esc(periodLabel(period))}</span></div>
        ${CH.stackedBar({ bands: b, lang: lang(), hide: hidden() })}
        <div class="big-numbers">
          <div class="big-number bn-below"><span class="bn-label">${esc(T('band.below'))}</span><span class="bn-value">${esc(fPct(b.below))}</span><span class="bn-sub">${b.veryLow > 0 ? esc(T('band.veryLow')) + ': ' + esc(fPct(b.veryLow)) : '&nbsp;'}</span></div>
          <div class="big-number bn-in"><span class="bn-label">${esc(T('band.inRange'))}</span><span class="bn-value">${esc(fPct(b.inRange))}</span><span class="bn-sub">&nbsp;</span></div>
          <div class="big-number bn-above"><span class="bn-label">${esc(T('band.above'))}</span><span class="bn-value">${esc(fPct(b.above))}</span><span class="bn-sub">${b.veryHigh > 0 ? esc(T('band.veryHigh')) + ': ' + esc(fPct(b.veryHigh)) : '&nbsp;'}</span></div>
        </div>
        <ul class="legend">${bandLegend(legendProfile)}</ul>
        ${m.lowCoverage ? cautionBanner() : ''}
        ${dataTable('', `<table class="data"><caption>${esc(periodRange(period))}</caption><thead><tr><th scope="col">${esc(T('compare.metric'))}</th><th scope="col" class="num">${esc(fPct(100))}</th></tr></thead><tbody>${availableBandKeys(legendProfile).map((k) => `<tr><td>${esc(T('band.' + k))}</td><td class="num">${esc(fPct(b[k] || 0))}</td></tr>`).join('')}</tbody></table>`)}
      </section>`;
    } else {
      main = `<div class="banner banner-info" role="note">${svgIcon('info')}<p>${esc(T('home.notEnough'))}</p></div>`;
    }
    h += `<div class="dashboard-grid">${main}${rangePanelHtml(vd, period, m)}</div>`;
    h += `<section class="card"><h2>${esc(T('home.rawMetricsTitle'))}</h2>${metricsTiles(m)}</section>`;
    if (S().splitOvernight) h += splitCardsHtml(vd, period, m);
    h += `<section class="card"><h2>${esc(T('home.aboutTitle'))}</h2><p class="muted">${esc(T('home.aboutBody', { gap: S().gapLimit }))}</p><div class="btn-row"><button type="button" class="btn btn-primary" data-nav="trace">${esc(T('home.openTrace'))}</button><button type="button" class="btn btn-secondary" data-nav="agp">${esc(T('home.openAgp'))}</button><button type="button" class="btn btn-secondary" data-nav="summary">${esc(T('home.openSummary'))}</button></div><p class="chart-note">${esc(S().includeManual ? T('home.dataMode.noteAll') : T('home.dataMode.noteCgm'))}</p></section>`;
    return h + teamNote();
  }
  function cautionBannerIf(m) { return m && m.lowCoverage ? cautionBanner() : ''; }
  /* ================= Daily trace ================= */
  function viewTrace(vd) {
    const date = C.isValidYMD(ui.traceDate) ? ui.traceDate : defaultTraceDate(vd);
    ui.traceDate = date;
    const today = C.todayYMD();
    const day = dayRange(date);
    const readings = vd.readings.filter((r) => r.ts >= day.startMs && r.ts < day.endMs).sort((a, b) => a.ts - b.ts);
    const cgm = readings.filter((r) => r.source === 'cgm' || r.source === 'sample');
    const fingers = readings.filter((r) => r.source === 'fingerstick');
    const others = readings.filter((r) => r.source === 'other');
    const profile = C.resolveProfileForDate(vd.profiles, date);
    const m = C.computeMetrics(vd.readings, day, metricOpts(vd, { forcedProfileId: profile ? profile.id : null }));
    const info = timelineInfoFor(vd.timeline, date);
    let h = pageHead('trace.title', 'trace.lede') + storageBannerHtml() + sampleBannerHtml(vd);
    h += `<div class="day-toolbar no-print">
      <button type="button" class="icon-action" data-action="trace-prev" aria-label="${esc(T('trace.prev'))}" title="${esc(T('trace.prev'))}">${svgIcon('arrowLeft')}</button>
      <div class="field"><label for="traceDate">${esc(T('trace.dateLabel'))}</label><input id="traceDate" class="input" type="date" value="${esc(date)}" max="${today}" data-change="trace-date" data-focus="traceDate"></div>
      <button type="button" class="icon-action" data-action="trace-next" aria-label="${esc(T('trace.next'))}" title="${esc(T('trace.next'))}" ${date >= today ? 'disabled' : ''}>${svgIcon('arrowRight')}</button>
      <button type="button" class="btn btn-secondary" data-action="trace-today" ${date === today ? 'aria-current="date"' : ''}>${esc(T('trace.today'))}</button>
      <button type="button" class="btn btn-ghost" data-action="trace-latest">${esc(T('trace.latest'))}</button>
    </div>`;
    h += `<div class="day-meta"><span class="pill pill-primary">${esc(fDate(date, 'long'))}</span><span class="pill">${esc(chipForInfo(info))}</span>`;
    if (info.status === 'pregnant') h += `<span class="small muted">${esc(T('timeline.approxNote'))}</span>`;
    if (vd.timeline && vd.timeline.deliveryDate && vd.timeline.deliveryDate === date) h += `<span class="pill pill-primary">${esc(T('calendar.delivery'))}</span>`;
    h += '</div>';
    if (profile) h += `<p class="small ink-soft">${esc(T('trace.profileDay', { name: profileName(profile), low: fG(profile.targetLow), high: fG(profile.targetHigh), unit: unit() }))}</p>`;
    else h += `<p class="small ink-soft">${esc(T('trace.noProfileDay'))}</p>`;
    if (!readings.length) {
      h += `<div class="empty-state"><h2>${esc(T('trace.noData.title'))}</h2><p>${esc(T('trace.noData.body'))}</p><div class="btn-row"><button type="button" class="btn btn-primary" data-nav="data">${esc(T('trace.noData.ctaImport'))}</button><button type="button" class="btn btn-secondary" data-action="goto-add-reading">${esc(T('trace.noData.ctaManual'))}</button></div></div>` + teamNote();
      return h;
    }
    if (m.lowCoverage) h += cautionBanner();
    const summaryParts = [];
    if (cgm.length) summaryParts.push(T('trace.cgmCount', { n: fNum(cgm.length) }));
    if (fingers.length) summaryParts.push(T('trace.fingerCount', { n: fNum(fingers.length) }));
    if (others.length) summaryParts.push(T('trace.otherCount', { n: fNum(others.length) }));
    const summaryLine = T('trace.summaryDay', { count: fNum(m.count), mean: fGU(m.meanMgdl), min: fG(m.minMgdl), max: fG(m.maxMgdl), unit: '' }).replace(/\s+$/, '');
    const aria = `${fDate(date, 'long')}. ${summaryLine}`;
    const activeKey = ui.pointKey === null || ui.pointKey === undefined ? '' : String(ui.pointKey);
    const foundIdx = readings.findIndex((r, idx) => String(idx) === activeKey);
    const activeIdx = foundIdx >= 0 ? foundIdx : 0;
    h += `<section class="card"><div class="chart-title-row"><h2>${esc(fDate(date, 'medium'))}</h2><span class="pill">${esc(summaryParts.join(' · '))}</span></div>`;
    if (!cgm.length) h += `<p class="chart-note">${esc(T('trace.noCgmLine'))}</p>`;
    h += `<div class="chart-legend-block">${profile ? thresholdLegend(profile) : `<ul class="legend"><li><span class="line-key finger" aria-hidden="true"></span>${esc(T('trace.legendFinger'))}</li><li><span class="line-key" aria-hidden="true"></span>${esc(T('trace.legendOther'))}</li></ul>`}</div>
      <div class="trace-wrap" id="traceChart">
        ${CH.dailyTrace({ readings, dayStart: day.startMs, dayEnd: day.endMs, profile, unit: unit(), lang: lang(), hide: hidden(), gapLimitMin: S().gapLimit, ariaLabel: aria, ariaDescribedBy: 'traceKeysHint', activeIndex: activeIdx })}
      </div>
      <div class="point-detail" id="traceDetail" aria-hidden="true"><span class="pd-hint">${esc(T('trace.pointHint'))}</span></div>
      <p class="chart-note" id="traceKeysHint">${esc(T('trace.swipeHint'))}</p>
      <details class="data-table"><summary>${esc(T('common.viewDataTable'))}</summary><div class="table-scroll"><table class="data"><caption>${esc(T('trace.tableTitle'))} · ${esc(fDate(date, 'medium'))}</caption><thead><tr><th scope="col">${esc(T('trace.tableTime'))}</th><th scope="col" class="num">${esc(T('trace.tableValue'))}</th><th scope="col">${esc(T('trace.tableSource'))}</th></tr></thead><tbody>${readings.map((r) => `<tr><td>${esc(fTime(r.ts))}</td><td class="num">${esc(fGU(r.mgdl))}</td><td>${esc(sourceLabel(r.source))}</td></tr>`).join('')}</tbody></table></div></details>
      <p class="table-note">${esc(T('trace.tableNote'))}</p>
    </section>` + teamNote();
    return h;
  }
  function setTraceTabStop(key, markSelected) {
    const pts = $$('#traceChart .pt');
    if (!pts.length) return null;
    let target = null;
    for (const el of pts) if (el.getAttribute('data-pt') === String(key)) { target = el; break; }
    if (!target) target = pts[0];
    pts.forEach((el) => {
      const on = el === target;
      el.setAttribute('tabindex', on ? '0' : '-1');
      if (markSelected) el.classList.toggle('is-selected', on);
    });
    return target;
  }
  function focusTracePoint(index) {
    const pts = $$('#traceChart .pt');
    if (!pts.length) return;
    const target = pts[Math.max(0, Math.min(pts.length - 1, index))];
    try { target.focus(); } catch (e) { /* ignore */ }
    showPointDetail(target.getAttribute('data-pt'));
  }
  function showPointDetail(key) {
    const vd = viewData();
    const date = ui.traceDate;
    const day = dayRange(date);
    const readings = vd.readings.filter((r) => r.ts >= day.startMs && r.ts < day.endMs).sort((a, b) => a.ts - b.ts);
    const idx = Number(key);
    const r = readings[idx];
    const box = $('#traceDetail');
    if (!box) return;
    if (!r) {
      $$('#traceChart .pt').forEach((el) => el.classList.remove('is-selected'));
      box.innerHTML = `<span class="pd-hint">${esc(T('trace.pointHint'))}</span>`;
      return;
    }
    ui.pointKey = String(key);
    setTraceTabStop(key, true);
    box.innerHTML = `<span class="pd-value">${esc(fGU(r.mgdl))}</span><span class="pd-time">${esc(fTime(r.ts))}</span><span class="pd-source">${esc(T('trace.pointSource', { source: sourceLabel(r.source) }))}</span>`;
  }

  /* ================= AGP ================= */
  function windowLabel(mins) { return mins >= 1440 ? '24:00' : C.formatHM(mins); }
  function viewAgp(vd) {
    const period = getPeriod(ui.period, vd);
    let h = pageHead('agp.title', 'agp.lede') + storageBannerHtml() + sampleBannerHtml(vd) + periodControls(vd, period);
    if (!period.ok) return h + periodInvalidCard(period) + teamNote();
    const agp = C.computeAgp(vd.readings, period, metricOpts(vd));
    if (!agp.count) return h + `<div class="empty-state"><h2>${esc(T('agp.noData.title'))}</h2><p>${esc(T('agp.noData.body'))}</p><div class="btn-row"><button type="button" class="btn btn-primary" data-action="period-default">${esc(T('period.last30'))}</button><button type="button" class="btn btn-secondary" data-nav="data">${esc(T('home.start.import'))}</button></div></div>` + teamNote();
    const m = getMetrics(vd, period);
    const bp = bandProfileFor(vd, period);
    const drawable = agp.bins.filter((b) => b.count >= 3);
    const withData = agp.bins.filter((b) => b.count > 0);
    const summary = T('agp.summary', { count: fNum(agp.count), bins: fNum(withData.length), median: fG(agp.overall.p50), unit: unit(), p25: fG(agp.overall.p25), p75: fG(agp.overall.p75) });
    const aria = T('chart.agpAria', { summary });
    if (!vd.profiles.length) h += `<div class="banner banner-info" role="note">${svgIcon('info')}<p>${esc(T('agp.rawNote'))}</p><button type="button" class="btn btn-small btn-primary" data-action="profile-new">${esc(T('range.enterCta'))}</button></div>`;
    if (m.lowCoverage) h += cautionBanner();
    h += `<section class="card"><div class="chart-title-row"><h2>${esc(periodLabel(period))}</h2><span class="pill pill-primary">${esc(periodRange(period))}</span></div><p class="ink-soft">${esc(summary)}</p>`;
    h += `<ul class="legend"><li><span class="line-key agp-outer" aria-hidden="true"></span>${esc(T('agp.legend.p10_90'))}</li><li><span class="line-key agp-inner" aria-hidden="true"></span>${esc(T('agp.legend.p25_75'))}</li><li><span class="line-key agp-median" aria-hidden="true"></span>${esc(T('agp.legend.median'))}</li>${bp ? `<li><span class="line-key band" aria-hidden="true"></span>${esc(T('agp.legend.target'))}</li>` : ''}</ul>`;
    if (bp) h += `<p class="small ink-soft">${esc(T('agp.targetBand', { name: profileName(bp), low: fG(bp.targetLow), high: fG(bp.targetHigh), unit: unit() }))}${!forcedProfile(vd) && vd.profiles.length > 1 ? ' ' + esc(T('range.multiNote')) : ''}</p>`;
    else h += `<p class="small ink-soft">${esc(T('agp.targetBandNone'))}</p>`;
    h += `${CH.agpChart({ bins: agp.bins, profile: bp, unit: unit(), lang: lang(), hide: hidden(), ariaLabel: aria })}
      <p class="chart-note">${esc(T('agp.bandNote'))}</p>
      <details class="data-table"><summary>${esc(T('common.viewDataTable'))} — ${esc(T('agp.tableTitle'))}</summary><div class="table-scroll"><table class="data"><caption>${esc(summary)}</caption><thead><tr><th scope="col">${esc(T('agp.tableWindow'))}</th><th scope="col" class="num">${esc(T('agp.tableN'))}</th><th scope="col" class="num">${esc(T('agp.tableP10'))}</th><th scope="col" class="num">${esc(T('agp.tableP25'))}</th><th scope="col" class="num">${esc(T('agp.tableP50'))}</th><th scope="col" class="num">${esc(T('agp.tableP75'))}</th><th scope="col" class="num">${esc(T('agp.tableP90'))}</th></tr></thead><tbody>${withData.map((b) => `<tr><td>${esc(windowLabel(b.startMin))}–${esc(windowLabel(b.endMin))}</td><td class="num">${esc(fNum(b.count))}</td><td class="num">${esc(fG(b.p10))}</td><td class="num">${esc(fG(b.p25))}</td><td class="num">${esc(fG(b.p50))}</td><td class="num">${esc(fG(b.p75))}</td><td class="num">${esc(fG(b.p90))}</td></tr>`).join('')}</tbody></table></div><p class="table-note">${esc(T('agp.bandNote'))} ${esc(T('agp.periodNote'))}</p></details>
      <p class="chart-note">${esc(T('agp.needMore', { n: fNum(drawable.length) }))}</p>
    </section>` + teamNote();
    return h;
  }

  /* ================= Calendar heat-map ================= */
  function viewCalendar(vd) {
    let h = pageHead('calendar.title', 'calendar.lede') + storageBannerHtml() + sampleBannerHtml(vd);
    if (!vd.profiles.length) return h + rangeRequiredCard(vd) + teamNote();
    const now = nowMs();
    const d = new Date(now);
    let ym = ui.calendarYM || { year: d.getFullYear(), month: d.getMonth() };
    ui.calendarYM = ym;
    const today = C.todayYMD(now);
    const weeks = C.monthMatrix(ym.year, ym.month);
    const monthStart = mkDate(ym.year, ym.month + 1, 1);
    const monthLabel = fDate(monthStart, 'monthYear');
    const dayMetrics = {};
    for (const w of weeks) for (const c of w) {
      if (!c.inMonth) continue;
      if (c.ymd > today) { dayMetrics[c.ymd] = null; continue; }
      dayMetrics[c.ymd] = C.computeMetrics(vd.readings, dayRange(c.ymd), metricOpts(vd, { nowMs: now, forcedProfileId: forcedId(vd) }));
    }
    h += `<div class="period-bar no-print">${profileModeSelect(vd)}</div>`;
    h += `<section class="card calendar-card"><div class="cal-toolbar"><div class="cal-nav"><button type="button" class="icon-action" data-action="cal-prev" aria-label="${esc(T('calendar.prevMonth'))}" title="${esc(T('calendar.prevMonth'))}">${svgIcon('arrowLeft')}</button><button type="button" class="btn btn-small btn-secondary" data-action="cal-today">${esc(T('calendar.today'))}</button><button type="button" class="icon-action" data-action="cal-next" aria-label="${esc(T('calendar.nextMonth'))}" title="${esc(T('calendar.nextMonth'))}">${svgIcon('arrowRight')}</button></div><h2 class="cal-month">${esc(monthLabel)}</h2></div>`;
    // Weekday headers, Monday first.
    const monday = C.addDaysYMD('2024-01-01', 0); // 2024-01-01 was a Monday
    let head = '<tr>';
    for (let i = 0; i < 7; i++) head += `<th scope="col"><span aria-hidden="true">${esc(fDate(C.addDaysYMD(monday, i), 'weekdayShort'))}</span><span class="sr-only">${esc(fDate(C.addDaysYMD(monday, i), 'long').split(' ')[0])}</span></th>`;
    head += '</tr>';
    const timeline = vd.timeline;
    let body = '';
    const legendProfile = forcedProfile(vd) || (vd.profiles.length === 1 ? vd.profiles[0] : null);
    for (const w of weeks) {
      body += '<tr>';
      for (const c of w) {
        if (!c.inMonth) { body += '<td></td>'; continue; }
        const m = dayMetrics[c.ymd];
        const dateLong = fDate(c.ymd, 'long');
        const isToday = c.ymd === today;
        const isDelivery = timeline && timeline.deliveryDate === c.ymd;
        let cls = 'bin-future', pctText = '–', aria = T('calendar.cellFuture', { date: dateLong }), disabled = 'disabled', action = '';
        if (c.ymd <= today) {
          disabled = ''; action = `data-action="open-day" data-date="${c.ymd}"`;
          if (!m || !m.hasData) { cls = 'bin-none'; aria = T('calendar.cellNoData', { date: dateLong }); }
          else if (!m.hasTime || !m.hasRange) { cls = 'bin-some'; aria = T('calendar.cellSome', { date: dateLong }); }
          else {
            const p = m.rounded.inRange;
            cls = 'bin-' + (p < 25 ? 0 : p < 50 ? 1 : p < 75 ? 2 : 3);
            pctText = fPct(p);
            aria = T('calendar.cell', { date: dateLong, inRange: fPct(p), below: fPct(m.rounded.below), above: fPct(m.rounded.above) });
          }
        }
        if (isToday) cls += ' cal-today';
        if (isDelivery) aria = T('calendar.delivery') + ' — ' + aria;
        body += `<td><button type="button" class="cal-day ${cls}" ${action} ${disabled} aria-label="${esc(aria)}"${isToday ? ' aria-current="date"' : ''}><span class="cal-num">${c.day}</span>${isDelivery ? `<span class="cal-mark">${esc(T('calendar.deliveryShort'))}</span>` : ''}${isToday ? '<span class="cal-today-mark" aria-hidden="true"></span>' : ''}<span class="cal-pct">${esc(pctText)}</span></button></td>`;
      }
      body += '</tr>';
    }
    h += `<div class="calendar-scroll"><table class="calendar"><caption class="sr-only">${esc(monthLabel)}</caption><thead>${head}</thead><tbody>${body}</tbody></table></div>`;
    h += `<ul class="cal-legend" aria-label="${esc(T('calendar.legendTitle'))}"><li><span class="cal-swatch bin-0" aria-hidden="true"></span>${esc(T('calendar.legend.b0'))}</li><li><span class="cal-swatch bin-1" aria-hidden="true"></span>${esc(T('calendar.legend.b1'))}</li><li><span class="cal-swatch bin-2" aria-hidden="true"></span>${esc(T('calendar.legend.b2'))}</li><li><span class="cal-swatch bin-3" aria-hidden="true"></span>${esc(T('calendar.legend.b3'))}</li><li><span class="cal-swatch bin-some" aria-hidden="true"></span>${esc(T('calendar.legend.some'))}</li><li><span class="cal-swatch bin-none" aria-hidden="true"></span>${esc(T('calendar.legend.noData'))}</li></ul>`;
    h += `<p class="chart-note">${esc(T('calendar.legendNote'))} ${esc(T('calendar.futureNote'))}</p>`;
    // Table alternative with daily values.
    const rows = [];
    for (const w of weeks) for (const c of w) {
      if (!c.inMonth || c.ymd > today) continue;
      const m = dayMetrics[c.ymd];
      if (!m || !m.hasData) continue;
      const has = m.hasTime && m.hasRange;
      rows.push(`<tr><td>${esc(fDate(c.ymd, 'medium'))}</td><td class="num">${has ? esc(fPct(m.rounded.inRange)) : esc(T('calendar.tableSome'))}</td><td class="num">${has ? esc(fPct(m.rounded.below)) : '–'}</td><td class="num">${has ? esc(fPct(m.rounded.above)) : '–'}</td><td class="num">${esc(fNum(m.count))}</td></tr>`);
    }
    const tableHtml = rows.length ? `<table class="data"><caption>${esc(monthLabel)} · ${esc(T('calendar.tableTitle'))}</caption><thead><tr><th scope="col">${esc(T('calendar.tableDate'))}</th><th scope="col" class="num">${esc(T('calendar.tableIn'))}</th><th scope="col" class="num">${esc(T('calendar.tableBelow'))}</th><th scope="col" class="num">${esc(T('calendar.tableAbove'))}</th><th scope="col" class="num">${esc(T('calendar.tableReadings'))}</th></tr></thead><tbody>${rows.join('')}</tbody></table>` : `<p class="table-note">${esc(T('calendar.tableEmpty'))}</p>`;
    h += dataTable('', tableHtml) + `</section>` + teamNote();
    return h;
  }
  /* ================= Weekly bars by gestational week ================= */
  function ymdRangeText(startMs, endMs) { return `${fDate(C.ymdOfTs(startMs), 'short')} – ${fDate(C.ymdOfTs(endMs - 1), 'short')}`; }
  function viewWeeks(vd) {
    const period = getPeriod(ui.period, vd);
    let h = pageHead('weeks.title', 'weeks.lede') + storageBannerHtml() + sampleBannerHtml(vd) + periodControls(vd, period);
    if (!period.ok) return h + periodInvalidCard(period) + teamNote();
    if (!C.getDating(vd.timeline)) return h + `<div class="empty-state"><h2>${esc(T('timeline.needTitle'))}</h2><p>${esc(T('timeline.needBody'))}</p><div class="btn-row"><button type="button" class="btn btn-primary" data-action="goto-timeline">${esc(T('period.goTimeline'))}</button></div></div>` + teamNote();
    if (!vd.profiles.length) return h + rangeRequiredCard(vd) + teamNote();
    const now = nowMs(), c = conv();
    const opts = metricOpts(vd, { timeline: vd.timeline, convention: c, nowMs: now });
    const weeks = C.buildWeeklyStats(vd.readings, period, opts);
    if (!weeks.length) return h + `<div class="empty-state"><h2>${esc(T('weeks.noData.title'))}</h2><p>${esc(T('weeks.noData.body'))}</p><div class="btn-row"><button type="button" class="btn btn-primary" data-action="period-default">${esc(T('period.last30'))}</button></div></div>` + teamNote();
    const hasAny = weeks.some((w) => w.metrics.hasTime && w.metrics.hasRange);
    const legendProfile = vd.profiles.length === 1 ? vd.profiles[0] : null;
    h += `<section class="card"><div class="chart-title-row"><h2>${esc(periodLabel(period))}</h2><span class="pill pill-primary">${esc(periodRange(period))}</span></div>
      <p class="ink-soft">${esc(T('weeks.summary', { count: fNum(weeks.length) }))}</p>
      <ul class="legend">${bandLegend(legendProfile)}</ul>`;
    if (hasAny) {
      const aria = T('weeks.summary', { count: fNum(weeks.length) });
      h += `<div class="chart-scroll">${CH.weeklyBars({ weeks, convention: c, lang: lang(), hide: hidden(), ariaLabel: aria })}</div>`;
    } else h += `<p class="chart-note">${esc(T('home.notEnough'))}</p>`;
    h += `<p class="chart-note">${esc(T('weeks.conventionNote', { first: S().trimesterFirstEnd, second: S().trimesterSecondEnd }))} ${esc(T('weeks.tableNote'))}</p>`;
    const rows = weeks.map((w) => {
      const m = w.metrics, has = m.hasTime && m.hasRange, tri = C.trimesterForGaDays(w.week * 7, c);
      return `<tr><td><strong>${esc(T('weeks.weekLabel', { week: w.week }))}</strong><br><span class="small muted">${esc(ymdRangeText(w.startMs, w.endMs))}</span></td><td>${tri ? esc(T('timeline.trimester', { n: tri })) : '–'}</td><td class="num">${has ? esc(fPct(m.rounded.inRange)) : esc(T('weeks.noTime'))}</td><td class="num">${has ? esc(fPct(m.rounded.below)) : '–'}</td><td class="num">${has ? esc(fPct(m.rounded.above)) : '–'}</td><td class="num">${esc(fPct(m.coveragePct))}</td><td class="num">${esc(fNum(m.count))}</td></tr>`;
    }).join('');
    h += dataTable('', `<table class="data"><caption>${esc(T('weeks.tableTitle'))} · ${esc(periodLabel(period))}</caption><thead><tr><th scope="col">${esc(T('weeks.tableWeek'))}</th><th scope="col">${esc(T('weeks.tableTrimester'))}</th><th scope="col" class="num">${esc(T('weeks.tableIn'))}</th><th scope="col" class="num">${esc(T('weeks.tableBelow'))}</th><th scope="col" class="num">${esc(T('weeks.tableAbove'))}</th><th scope="col" class="num">${esc(T('weeks.tableCoverage'))}</th><th scope="col" class="num">${esc(T('weeks.tableReadings'))}</th></tr></thead><tbody>${rows}</tbody></table>`) + `</section>` + teamNote();
    return h;
  }

  /* ================= Compare two periods ================= */
  function compareLabel(key) { return T('compare.' + key); }
  function signedPctDelta(n, dec) {
    if (hidden()) return '•••';
    if (n === null || n === undefined) return '–';
    const sign = n > 0 ? '+' : n < 0 ? '−' : '';
    return `${sign}${I.num(lang(), Math.abs(n), dec || 0)} ${T('compare.pp')}`;
  }
  function signedGlucoseDelta(diffMgdl) {
    if (hidden()) return '•••';
    if (diffMgdl === null || diffMgdl === undefined) return '–';
    const sign = diffMgdl > 0 ? '+' : diffMgdl < 0 ? '−' : '';
    const val = unit() === 'mmol/L' ? Math.abs(diffMgdl) / 18.016 : Math.abs(diffMgdl);
    return `${sign}${I.num(lang(), val, unit() === 'mmol/L' ? 1 : 0)} ${unit()}`;
  }
  function viewCompare(vd) {
    let h = pageHead('compare.title', 'compare.lede') + storageBannerHtml() + sampleBannerHtml(vd);
    const now = nowMs();
    const sel = (id, change, val) => `<div class="field"><label for="${id}">${esc(T(change === 'compare-a' ? 'compare.periodA' : 'compare.periodB'))}</label><select id="${id}" class="select" data-change="${change}" data-focus="${id}">${C.COMPARE_PERIODS.map((k) => `<option value="${k}" ${k === val ? 'selected' : ''}>${esc(compareLabel(k))}</option>`).join('')}</select></div>`;
    h += `<div class="period-bar no-print">${sel('compareA', 'compare-a', ui.compareA)}${sel('compareB', 'compare-b', ui.compareB)}${profileModeSelect(vd)}</div>`;
    if (!vd.profiles.length) return h + rangeRequiredCard(vd) + teamNote();
    const pa = C.buildComparePeriod(ui.compareA, now), pb = C.buildComparePeriod(ui.compareB, now);
    const ma = getMetrics(vd, pa, { nowMs: now }), mb = getMetrics(vd, pb, { nowMs: now });
    const labelA = compareLabel(pa.type), labelB = compareLabel(pb.type);
    if (!ma.hasData && !mb.hasData) return h + `<div class="empty-state"><h2>${esc(T('home.noData.title'))}</h2><p>${esc(T('home.noData.body'))}</p><div class="btn-row"><button type="button" class="btn btn-primary" data-nav="data">${esc(T('home.start.import'))}</button></div></div>` + teamNote();
    const block = (label, p, m) => {
      let body;
      if (!m.hasData) body = `<p class="chart-note">${esc(T('compare.noTime'))}</p>`;
      else if (m.hasTime && m.hasRange) {
        const a = T('compare.periodSummary', { period: label, inRange: fPct(m.rounded.inRange), below: fPct(m.rounded.below), above: fPct(m.rounded.above) });
        body = CH.stackedBar({ bands: m.rounded, lang: lang(), hide: hidden(), ariaLabel: a });
      } else body = `<p class="chart-note">${esc(T('home.notEnough'))}</p>`;
      const vals = m.hasData ? `<span class="cr-values">${esc(fPct(m.rounded.inRange))} ${esc(T('band.inRange').toLowerCase())}</span>` : '';
      return `<div class="compare-row"><div class="cr-head"><span>${esc(label)}</span>${vals}</div><div class="small muted">${esc(periodRange(p))}</div>${body}</div>`;
    };
    h += `<section class="card"><div class="chart-title-row"><h2>${esc(T('compare.chartTitle'))}</h2></div><div class="compare-bars">${block(labelA, pa, ma)}${block(labelB, pb, mb)}</div>`;
    if (!ma.hasData) h += `<p class="chart-note">${esc(T('compare.noDataA'))}</p>`;
    if (!mb.hasData) h += `<p class="chart-note">${esc(T('compare.noDataB'))}</p>`;
    if (ma.lowCoverage) h += cautionBanner(T('compare.cautionA'));
    if (mb.lowCoverage) h += cautionBanner(T('compare.cautionB'));
    const both = ma.hasData && mb.hasData, bothTime = ma.hasTime && mb.hasTime && ma.hasRange && mb.hasRange;
    const cell = (a, b) => `<td class="num">${a}</td><td class="num">${b}</td>`;
    let rows = '';
    if (bothTime) {
      rows += `<tr><td>${esc(T('compare.inRange'))}</td>${cell(fPct(ma.rounded.inRange), fPct(mb.rounded.inRange))}<td class="num"><span class="delta-pos">${esc(signedPctDelta(ma.rounded.inRange - mb.rounded.inRange, 0))}</span></td></tr>`;
      rows += `<tr><td>${esc(T('compare.below'))}</td>${cell(fPct(ma.rounded.below), fPct(mb.rounded.below))}<td class="num"><span class="delta-neg">${esc(signedPctDelta(ma.rounded.below - mb.rounded.below, 0))}</span></td></tr>`;
      rows += `<tr><td>${esc(T('compare.above'))}</td>${cell(fPct(ma.rounded.above), fPct(mb.rounded.above))}<td class="num"><span class="delta-neg">${esc(signedPctDelta(ma.rounded.above - mb.rounded.above, 0))}</span></td></tr>`;
    }
    if (both) {
      rows += `<tr><td>${esc(T('compare.mean'))}</td>${cell(fGU(ma.meanMgdl), fGU(mb.meanMgdl))}<td class="num">${esc(signedGlucoseDelta(ma.meanMgdl - mb.meanMgdl))}</td></tr>`;
      rows += `<tr><td>${esc(T('compare.cv'))}</td>${cell(fPct(ma.cvPct, 1), fPct(mb.cvPct, 1))}<td class="num">${esc(signedPctDelta(ma.cvPct - mb.cvPct, 1))}</td></tr>`;
      rows += `<tr><td>${esc(T('compare.readings'))}</td>${cell(fNum(ma.count), fNum(mb.count))}<td class="num">${esc(hidden() ? '•••' : (ma.count - mb.count >= 0 ? '+' : '−') + I.num(lang(), Math.abs(ma.count - mb.count), 0))}</td></tr>`;
      rows += `<tr><td>${esc(T('compare.coverage'))}</td>${cell(fPct(ma.coveragePct, 1), fPct(mb.coveragePct, 1))}<td class="num">${esc(signedPctDelta(ma.coveragePct - mb.coveragePct, 1))}</td></tr>`;
    }
    if (rows) h += `<div class="table-scroll compare-table-wrap"><table class="data"><caption>${esc(T('compare.tableTitle'))} · ${esc(T('compare.deltaTitle'))}</caption><thead><tr><th scope="col">${esc(T('compare.metric'))}</th><th scope="col" class="num">${esc(T('compare.valueA'))} · ${esc(labelA)}</th><th scope="col" class="num">${esc(T('compare.valueB'))} · ${esc(labelB)}</th><th scope="col" class="num">${esc(T('compare.deltaTitle'))}</th></tr></thead><tbody>${rows}</tbody></table></div>`;
    h += `<p class="chart-note">${esc(T('compare.noJudge'))}</p></section>` + teamNote();
    return h;
  }

  /* ================= Appointment summary / print sheet ================= */
  function profileRangeLong(p) {
    const base = { low: fG(p.targetLow), high: fG(p.targetHigh), unit: unit(), lowT: fG(p.low), highT: fG(p.high), vlow: fG(p.veryLow), vhigh: fG(p.veryHigh) };
    return T('summary.rangeLineNoExtras', base);
  }
  function reportPieces(vd) {
    const now = nowMs(), period = getPeriod(ui.period, vd), c = conv();
    if (!period.ok) return { ok: false, period };
    const m = getMetrics(vd, period, { nowMs: now });
    const agp = C.computeAgp(vd.readings, period, metricOpts(vd, { nowMs: now }));
    const weekly = C.buildWeeklyStats(vd.readings, period, metricOpts(vd, { nowMs: now, timeline: vd.timeline, convention: c }));
    return { ok: true, period, m, agp, weekly, c, used: profilesUsed(vd, period, m), bp: bandProfileFor(vd, period) };
  }
  function buildPrintSheet(vd, pieces) {
    const { period, m, agp, weekly, used, bp } = pieces;
    const today = C.todayYMD();
    const info = timelineInfoFor(vd.timeline, today);
    const hasRange = vd.profiles.length > 0 && m.hasTime && m.hasRange;
    let h = `<article class="print-sheet" id="printSheet" aria-label="${esc(T('summary.title'))}">
      <div class="print-head"><div><div class="print-brand"><img src="./icons/icon.svg" alt="" width="30" height="30">SokeriPregnant</div><h1>${esc(T('summary.title'))}</h1>${vd.isSample ? `<span class="print-sample">${esc(T('summary.sampleWatermark'))}</span>` : ''}</div><div class="print-meta">${esc(T('summary.generatedOn', { date: fDate(today, 'medium') }))}<br>${esc(chipForInfo(info))}</div></div>
      <div class="print-section print-grid-2">
        <div><h2>${esc(T('summary.periodLabel'))}</h2><p><strong>${esc(periodLabel(period))}</strong><br>${esc(periodRange(period))}</p></div>
        <div><h2>${esc(T('summary.rangeTitle'))}</h2>`;
    if (!vd.profiles.length) h += `<p class="print-empty">${esc(T('summary.noRange'))}</p>`;
    else {
      h += `<ul class="print-ranges">${used.map((p) => `<li><strong>${esc(profileName(p))}</strong>: ${esc(profileRangeLong(p))}</li>`).join('')}</ul>`;
      h += `<p class="small muted">${esc(forcedProfile(vd) ? T('summary.rangeForced', { name: profileName(used[0]) }) : T('summary.rangeByDate'))}</p>`;
    }
    h += `</div></div>`;
    // Stats
    h += `<div class="print-section"><h2>${esc(T('summary.statsTitle'))}</h2>`;
    if (!m.hasData) h += `<p class="print-empty">${esc(T('home.noData.body'))}</p>`;
    else {
      if (vd.profiles.length && !hasRange) h += `<p class="print-empty">${esc(T('home.notEnough'))}</p>`;
      h += `<dl class="print-stat-grid">`;
      if (hasRange) {
        h += `<div class="print-stat print-stat-main"><dt>${esc(T('band.inRange'))}</dt><dd>${esc(fPct(m.rounded.inRange))}</dd></div>`;
        h += `<div class="print-stat print-stat-main"><dt>${esc(T('band.below'))}</dt><dd>${esc(fPct(m.rounded.below))}</dd></div>`;
        h += `<div class="print-stat print-stat-main"><dt>${esc(T('band.above'))}</dt><dd>${esc(fPct(m.rounded.above))}</dd></div>`;
      }
      h += `<div class="print-stat"><dt>${esc(T('metric.mean'))}</dt><dd>${esc(fGU(m.meanMgdl))}</dd></div>`;
      h += `<div class="print-stat"><dt>${esc(T('metric.sd'))}</dt><dd>${esc(fGU(m.sdMgdl))}</dd></div>`;
      h += `<div class="print-stat"><dt>${esc(T('metric.cv'))}</dt><dd>${esc(fPct(m.cvPct, 1))}</dd></div>`;
      h += `<div class="print-stat"><dt>${esc(T('metric.coverage'))}</dt><dd>${esc(fPct(m.coveragePct, 1))}</dd></div>`;
      h += `<div class="print-stat"><dt>${esc(T('metric.readings'))}</dt><dd>${esc(fNum(m.count))}</dd></div>`;
      h += `<div class="print-stat"><dt>${esc(T('metric.minMax'))}</dt><dd>${esc(fG(m.minMgdl))}–${esc(fG(m.maxMgdl))}</dd></div>`;
      h += `</dl><p class="small muted">${esc(T('summary.lineReadings', { n: fNum(m.count), mode: S().includeManual ? T('settings.dataMode.all') : T('settings.dataMode.cgm') }))} · ${esc(T('summary.lineCoverage', { coverage: fPct(m.coveragePct, 1), cgm: fNum(m.cgmCount), min: fNum(m.expectedIntervalMin) }))}</p>`;
      if (m.lowCoverage) h += `<p class="small ink-soft"><strong>${esc(T('caution.lowCoverage'))}</strong></p>`;
    }
    h += `</div>`;
    // AGP
    h += `<div class="print-section"><h2>${esc(T('summary.agpTitle'))}</h2>`;
    if (!agp.count) h += `<p class="print-empty">${esc(T('summary.agpNoData'))}</p>`;
    else {
      const summary = T('agp.summary', { count: fNum(agp.count), bins: fNum(agp.bins.filter((b) => b.count > 0).length), median: fG(agp.overall.p50), unit: unit(), p25: fG(agp.overall.p25), p75: fG(agp.overall.p75) });
      const aria = bp ? T('agp.targetBand', { name: profileName(bp), low: fG(bp.targetLow), high: fG(bp.targetHigh), unit: unit() }) + '. ' + summary : T('agp.targetBandNone') + '. ' + summary;
      h += `<p class="small ink-soft">${esc(summary)}</p><ul class="legend"><li><span class="line-key agp-outer" aria-hidden="true"></span>${esc(T('agp.legend.p10_90'))}</li><li><span class="line-key agp-inner" aria-hidden="true"></span>${esc(T('agp.legend.p25_75'))}</li><li><span class="line-key agp-median" aria-hidden="true"></span>${esc(T('agp.legend.median'))}</li>${bp ? `<li><span class="line-key band" aria-hidden="true"></span>${esc(T('agp.legend.target'))}</li>` : ''}</ul><div class="print-chart">${CH.agpChart({ bins: agp.bins, profile: bp, unit: unit(), lang: lang(), hide: hidden(), ariaLabel: aria })}</div>`;
    }
    h += `</div>`;
    // Weekly bars
    h += `<div class="print-section"><h2>${esc(T('summary.weeksTitle'))}</h2>`;
    if (!hasRange || !weekly.length) h += `<p class="print-empty">${esc(vd.profiles.length && !hasRange ? T('home.notEnough') : T('summary.noWeeks'))}</p>`;
    else {
      const wa = T('weeks.summary', { count: fNum(weekly.length) });
      h += `<div class="print-chart print-chart-weeks">${CH.weeklyBars({ weeks: weekly, convention: pieces.c, lang: lang(), hide: hidden(), ariaLabel: wa })}</div><p class="small muted">${esc(T('weeks.conventionNote', { first: S().trimesterFirstEnd, second: S().trimesterSecondEnd }))}</p>`;
    }
    h += `</div>`;
    // Questions
    const q = (state.questions || '').trim();
    h += `<div class="print-section"><h2>${esc(T('summary.questionsPrint'))}</h2><div class="print-questions-box${q ? '' : ' is-empty'}" id="printQuestions">${q ? esc(q) : esc(T('summary.noQuestions'))}</div></div>`;
    h += `<div class="print-footer"><strong>${esc(T('summary.footer'))}</strong><span>${esc(T('stat.teamNote'))}</span></div></article>`;
    return h;
  }
  function viewSummary(vd) {
    const pieces = reportPieces(vd);
    let h = pageHead('summary.title', 'summary.lede') + storageBannerHtml() + sampleBannerHtml(vd) + periodControls(vd, pieces.period);
    if (!pieces.ok) return h + periodInvalidCard(pieces.period) + teamNote();
    h += `<div class="print-controls no-print"><button type="button" class="btn btn-primary" data-action="print-summary">${svgIcon('print')} ${esc(T('summary.print'))}</button><span class="small muted">${esc(T('data.exportNote'))}</span></div>`;
    h += `<section class="card no-print"><h2>${esc(T('summary.questionsTitle'))}</h2><div class="field"><label class="sr-only" for="questionsBox">${esc(T('summary.questionsTitle'))}</label><textarea id="questionsBox" class="textarea" maxlength="3000" data-input="questions" placeholder="${esc(T('summary.questionsPh'))}">${esc(state.questions || '')}</textarea><p class="hint">${esc(T('summary.questionsHint'))}</p></div></section>`;
    h += buildPrintSheet(vd, pieces);
    h += `<p class="team-note no-print">${esc(T('stat.teamNote'))}</p>`;
    return h;
  }

  /* ================= Urgent symptoms ================= */
  function viewUrgent() {
    return `<div class="card urgent-page">${urgentBlock(lang(), S().emergencyNumber, 'h1')}<p class="small muted">${esc(T('urgent.noteNumber'))}</p><div class="btn-row"><button type="button" class="btn btn-secondary" data-action="goto-settings-emergency">${esc(T('nav.settings'))}</button></div></div>`;
  }
  /* ================= Data page ================= */
  function sourceOptions(selected) {
    return ['fingerstick', 'other'].map((s) => `<option value="${s}" ${selected === s ? 'selected' : ''}>${esc(T('data.manualSource.' + s))}</option>`).join('');
  }
  function filteredRealReadings() {
    let list = realReadings();
    if (ui.entryFilter === 'cgm') list = list.filter((r) => r.source === 'cgm' || r.source === 'sample');
    else if (ui.entryFilter === 'manual') list = list.filter((r) => r.source === 'fingerstick' || r.source === 'other');
    return list.slice().sort((a, b) => b.ts - a.ts);
  }
  function entryListHtml() {
    const list = filteredRealReadings();
    if (!list.length) return `<div class="empty-state"><h2>${esc(T('data.entriesEmpty'))}</h2><p>${esc(T('data.entriesEmptyBody'))}</p></div>`;
    const visible = list.slice(0, ui.entriesLimit);
    let h = `<ul class="entry-list">${visible.map((r) => `<li class="entry-row"><div class="entry-main"><span class="entry-value">${esc(fGU(r.mgdl))}</span><span class="entry-meta">${esc(fDateTime(r.ts))}</span><span class="pill">${esc(sourceLabel(r.source))}</span></div><div class="entry-actions"><button type="button" class="icon-action" data-action="reading-edit" data-id="${esc(r.id)}" aria-label="${esc(T('data.entryEdit'))}" title="${esc(T('data.entryEdit'))}">${svgIcon('edit')}</button><button type="button" class="icon-action" data-action="reading-delete" data-id="${esc(r.id)}" aria-label="${esc(T('data.entryDelete'))}" title="${esc(T('data.entryDelete'))}">${svgIcon('trash')}</button></div></li>`).join('')}</ul>`;
    if (list.length > visible.length) h += `<div class="btn-row"><button type="button" class="btn btn-secondary" data-action="entries-more">${esc(T('data.entriesMore', { n: fNum(list.length - visible.length) }))}</button></div>`;
    return h;
  }
  function viewDataPage(vd) {
    const isSample = vd.isSample;
    const s = S();
    let h = pageHead('data.title', 'data.lede') + storageBannerHtml() + sampleBannerHtml(vd);
    if (isSample) h += `<div class="banner banner-info" role="note">${svgIcon('info')}<p>${esc(T('data.sampleBlocksAdd'))}</p></div>`;
    h += `<div class="data-two-col">
      <section class="card"><h2>${esc(T('data.importTitle'))}</h2><p class="muted">${esc(T('data.importBody'))}</p>`;
    if (isSample) h += `<p class="small muted">${esc(T('data.sampleLocked'))}</p>`;
    else h += `<div class="field"><label for="csvFile">${esc(T('data.chooseFile'))}</label><input class="input" type="file" id="csvFile" accept=".csv,text/csv,text/plain,.txt" data-change="csv-file"><p class="hint">${esc(T('csv.sourceNote'))}</p></div>`;
    h += `</section>
      <section class="card"><h2>${esc(T('data.manualTitle'))}</h2><form data-form="manual-add" novalidate ${isSample ? 'inert' : ''}>
        <div class="reading-form-grid"><div class="field"><label for="manualValue">${esc(T('data.manualValue', { unit: unit() }))}</label><input class="input" id="manualValue" name="value" type="text" inputmode="decimal" autocomplete="off" placeholder="${esc(unit() === 'mmol/L' ? '5.6' : '100')}"></div>
        <div class="field"><label for="manualTime">${esc(T('data.manualDateTime'))}</label><input class="input" id="manualTime" name="when" type="datetime-local" value="${datetimeLocalValue(nowMs())}" max="${datetimeLocalValue(nowMs())}"></div></div>
        <div class="field"><label for="manualSource">${esc(T('data.manualSource'))}</label><select class="select" id="manualSource" name="source">${sourceOptions('fingerstick')}</select></div>
        <p class="form-error" id="manualMsg" role="alert" hidden></p>
        <div class="form-actions"><button type="submit" class="btn btn-primary" ${isSample ? 'disabled' : ''}>${esc(T('data.manualAdd'))}</button><button type="button" class="btn btn-ghost" data-action="manual-now" ${isSample ? 'disabled' : ''}>${esc(T('data.manualNow'))}</button></div>
      </form></section>
    </div>`;
    // Entries
    h += `<section class="card"><div class="entries-toolbar"><h2>${esc(T('data.entriesTitle'))} <span class="pill">${esc(T('data.entriesCount', { n: fNum(realReadings().length) }))}</span></h2>`;
    if (!isSample) h += `<div class="field"><label class="sr-only" for="entryFilter">${esc(T('data.entriesTitle'))}</label><select id="entryFilter" class="select" data-change="entry-filter" data-focus="entryFilter"><option value="all" ${ui.entryFilter === 'all' ? 'selected' : ''}>${esc(T('data.filter.all'))}</option><option value="cgm" ${ui.entryFilter === 'cgm' ? 'selected' : ''}>${esc(T('data.filter.cgm'))}</option><option value="manual" ${ui.entryFilter === 'manual' ? 'selected' : ''}>${esc(T('data.filter.manual'))}</option></select></div>`;
    h += `</div>`;
    if (isSample) h += `<p class="muted">${esc(T('data.sampleLocked'))}</p>`;
    else h += entryListHtml();
    h += `</section>`;
    // Exports & import JSON
    h += `<div class="data-two-col"><section class="card"><h2>${esc(T('data.exportsTitle'))}</h2><p class="muted">${esc(T('data.exportNote'))}</p><div class="stack">
      <button type="button" class="btn btn-secondary btn-block" data-action="export-stats">${svgIcon('download')} ${esc(T('data.exportStats'))}</button>
      <button type="button" class="btn btn-secondary btn-block" data-action="export-raw">${svgIcon('download')} ${esc(T('data.exportRaw'))}</button>
      <button type="button" class="btn btn-secondary btn-block" data-action="export-encrypted">${svgIcon('download')} ${esc(T('data.exportEncrypted'))}</button>
      <button type="button" class="btn btn-secondary btn-block" data-action="json-choose">${svgIcon('upload')} ${esc(T('data.importJson'))}</button>
      ${!isSample ? `<input type="file" id="jsonFile" accept=".json,application/json" data-change="json-file" hidden>` : ''}
      </div>${isSample ? `<p class="table-note">${esc(T('data.exportStatsSample'))} ${esc(T('data.exportRawExcludesSample'))}</p>` : `<p class="table-note">${esc(T('data.exportRawExcludesSample'))}</p>`}${state.lockEnabled ? `<p class="table-note">${esc(T('data.json.lockNote'))}</p>` : ''}</section>
      <section class="card"><h2>${esc(T('data.dangerTitle'))}</h2><p class="muted">${esc(T('data.dangerBody'))}</p><button type="button" class="btn btn-danger" data-action="delete-all">${svgIcon('trash')} ${esc(T('data.deleteAll'))}</button></section></div>`;
    return h;
  }

  /* ================= CSV wizard ================= */
  function mappingRawTime(row, m, headers) {
    if (m.single) return row && m.timeCol >= 0 ? String(row[m.timeCol] || '') : '';
    const dv = row && m.dateCol >= 0 ? String(row[m.dateCol] || '') : '';
    const tv = row && m.clockCol >= 0 ? String(row[m.clockCol] || '') : '';
    return (dv + ' ' + tv).trim();
  }
  function previewRowInfo(row, m, existingKeys) {
    const rawTime = mappingRawTime(row, m);
    const rawGlucose = row && m.glucoseCol >= 0 ? String(row[m.glucoseCol] === undefined ? '' : row[m.glucoseCol]) : '';
    const res = CS.mapCsvRow(row, m);
    let statusKey = 'ok', ts = null;
    if (res.status === 'ok') {
      ts = res.ts;
      if (existingKeys.has(Math.round(ts) + '|cgm')) statusKey = 'duplicate';
    } else statusKey = res.reason;
    return { rawTime, rawGlucose, res, statusKey, ts };
  }
  function csvColOptions(headers, selected, includeNone) {
    let h = includeNone ? `<option value="-1" ${selected === -1 || selected === undefined ? 'selected' : ''}>${esc(T('csv.filterNone'))}</option>` : '';
    headers.forEach((name, i) => { h += `<option value="${i}" ${Number(selected) === i ? 'selected' : ''}>${esc(T('csv.colOption', { n: i + 1, name }))}</option>`; });
    return h;
  }
  function csvPreviewHtml() {
    const w = wizard; if (!w || !w.analysis) return '';
    const a = w.analysis, m = w.mapping;
    const existing = new Set(realReadings().filter((r) => r.source === 'cgm').map((r) => r.ts + '|cgm'));
    const rows = (a.previewRows || []).slice(0, 10);
    if (!rows.length) return `<p class="muted">${esc(T('csv.previewEmpty'))}</p>`;
    let body = '';
    rows.forEach((row, i) => {
      const info = previewRowInfo(row, m, existing);
      const ok = info.statusKey === 'ok';
      let parsedTime = '–', parsedVal = '–';
      if (info.ts !== null) parsedTime = fDateTime(info.ts);
      if (info.res.status === 'ok') parsedVal = hidden() ? '•••' : fG(info.res.mgdl);
      const rawG = hidden() && info.rawGlucose !== '' ? '•••' : info.rawGlucose;
      body += `<tr><td>${i + 1}</td><td>${esc(info.rawTime)}</td><td>${esc(rawG)}</td><td>${esc(parsedTime)}</td><td class="num">${esc(parsedVal)}</td><td class="${ok ? 'st-ok' : 'st-bad'}">${esc(T('csv.status.' + info.statusKey))}</td></tr>`;
    });
    return `<table class="data"><caption>${esc(T('csv.previewNote'))}</caption><thead><tr><th scope="col">${esc(T('csv.col.row'))}</th><th scope="col">${esc(T('csv.col.rawTime'))}</th><th scope="col">${esc(T('csv.col.rawGlucose'))}</th><th scope="col">${esc(T('csv.col.parsedTime'))}</th><th scope="col" class="num">${esc(T('csv.col.parsedValue', { unit: unit() }))}</th><th scope="col">${esc(T('csv.col.status'))}</th></tr></thead><tbody>${body}</tbody></table>`;
  }
  function csvMappingHtml() {
    const w = wizard, a = w.analysis, m = w.mapping;
    const headers = a.headers;
    const single = m.single;
    const formatKeys = ['auto', 'iso', 'ymd', 'ymd_12', 'dmy', 'mdy', 'dmy_dot', 'dmy_12', 'mdy_12'];
    const delimLabel = a.delimiter === '\t' ? T('csv.delim.tab') : a.delimiter === ';' ? T('csv.delim.semicolon') : T('csv.delim.comma');
    let h = `<div class="wizard-steps"><span class="ws active">1 · ${esc(T('csv.stepMap'))}</span><span class="ws">2 · ${esc(T('csv.stepResult'))}</span></div>
      <div class="wizard-note" role="note">${esc(T('csv.detected', { layout: T('csv.layout.' + (a.mapping.layout || 'generic')) }))}</div>
      <div class="wizard-meta"><span class="pill">${esc(T('csv.delimiter', { d: delimLabel }))}</span><span class="pill">${esc(T('csv.rowsFound', { n: fNum(a.totalDataRows) }))}</span><span class="pill">${esc(a.headerRowIndex >= 0 ? T('csv.headerRow', { n: a.headerRowIndex + 1 }) : T('csv.noHeader'))}</span></div>`;
    if (w.error) h += `<p class="form-error" role="alert">${esc(w.error)}</p>`;
    h += `<fieldset class="csv-fieldset"><legend>${esc(T('csv.mappingTitle'))}</legend>
      <div class="csv-inline">
        <div class="field"><label for="csvLayout">${esc(T('csv.timeLayout'))}</label><select id="csvLayout" class="select" data-change="csv-layout" data-focus="csv-layout"><option value="single" ${single ? 'selected' : ''}>${esc(T('csv.single'))}</option><option value="separate" ${!single ? 'selected' : ''}>${esc(T('csv.separate'))}</option></select></div>`;
    if (single) h += `<div class="field"><label for="csvTimeCol">${esc(T('csv.timeCol'))}</label><select id="csvTimeCol" class="select" data-change="csv-timecol" data-focus="csv-timecol">${csvColOptions(headers, m.timeCol, false)}</select></div>`;
    else h += `<div class="field"><label for="csvDateCol">${esc(T('csv.dateCol'))}</label><select id="csvDateCol" class="select" data-change="csv-datecol" data-focus="csv-datecol">${csvColOptions(headers, m.dateCol, false)}</select></div><div class="field"><label for="csvClockCol">${esc(T('csv.clockCol'))}</label><select id="csvClockCol" class="select" data-change="csv-clockcol" data-focus="csv-clockcol">${csvColOptions(headers, m.clockCol, false)}</select></div>`;
    h += `<div class="field"><label for="csvGlucoseCol">${esc(T('csv.glucoseCol'))}</label><select id="csvGlucoseCol" class="select" data-change="csv-glucosecol" data-focus="csv-glucosecol">${csvColOptions(headers, m.glucoseCol, false)}</select></div>`;
    h += `<div class="field"><label for="csvUnit">${esc(T('csv.unit'))}</label><select id="csvUnit" class="select" data-change="csv-unit" data-focus="csv-unit"><option value="mg/dL" ${m.unit === 'mg/dL' ? 'selected' : ''}>mg/dL</option><option value="mmol/L" ${m.unit === 'mmol/L' ? 'selected' : ''}>mmol/L</option></select></div>`;
    h += `<div class="field"><label for="csvFormat">${esc(T('csv.format'))}</label><select id="csvFormat" class="select" data-change="csv-format" data-focus="csv-format">${formatKeys.map((k) => `<option value="${k}" ${m.format === k ? 'selected' : ''}>${esc(T('csv.format.' + k))}</option>`).join('')}</select></div>`;
    h += `<div class="field"><label for="csvTimezone">${esc(T('csv.timezone'))}</label><select id="csvTimezone" class="select" data-change="csv-timezone" data-focus="csv-timezone"><option value="local" ${m.timezone === 'local' ? 'selected' : ''}>${esc(T('csv.tz.local'))}</option><option value="utc" ${m.timezone === 'utc' ? 'selected' : ''}>${esc(T('csv.tz.utc'))}</option></select></div>`;
    h += `</div><p class="hint">${esc(T('csv.formatHint'))}</p></fieldset>`;
    h += `<fieldset class="csv-fieldset"><legend>${esc(T('csv.filterTitle'))}</legend><div class="csv-inline">
      <div class="field"><label for="csvFilterCol">${esc(T('csv.filterCol'))}</label><select id="csvFilterCol" class="select" data-change="csv-filtercol" data-focus="csv-filtercol">${csvColOptions(headers, m.filterCol, true)}</select></div>
      <div class="field"><label for="csvFilterValue">${esc(T('csv.filterValue'))}</label><input id="csvFilterValue" class="input" type="text" value="${esc(m.filterValue || '')}" data-input="csv-filter-value" ${m.filterCol < 0 ? 'disabled' : ''}></div>
      </div><p class="hint">${esc(T('csv.filterHint'))}</p></fieldset>`;
    h += `<div class="field"><label>${esc(T('csv.previewTitle'))}</label><div class="csv-preview-scroll" id="csvPreview">${csvPreviewHtml()}</div></div>`;
    h += `<div class="form-actions"><button type="button" class="btn btn-primary" data-action="csv-import" data-focus="csv-import">${esc(T('csv.importCount', { n: fNum(a.totalDataRows) }))}</button><button type="button" class="btn btn-secondary" data-action="modal-cancel">${esc(T('csv.cancel'))}</button></div><p class="hint">${esc(T('csv.sourceNote'))}</p>`;
    return h;
  }
  function csvResultHtml() {
    const w = wizard, r = w.result || { readings: [], duplicates: 0, ignored: {}, totalRows: 0 };
    const reasons = Object.keys(r.ignored || {}).filter((k) => r.ignored[k] > 0);
    const ignoredTotal = reasons.reduce((a, k) => a + r.ignored[k], 0);
    let h = `<div class="wizard-steps"><span class="ws">1 · ${esc(T('csv.stepMap'))}</span><span class="ws active">2 · ${esc(T('csv.stepResult'))}</span></div><h3>${esc(T('csv.resultTitle'))}</h3>
      <div class="result-cards"><div class="result-card rc-new"><span class="rc-num">${esc(fNum(r.readings.length))}</span><span class="rc-label">${esc(T('csv.newReadings', { n: '' }).trim())}</span></div><div class="result-card"><span class="rc-num">${esc(fNum(r.duplicates))}</span><span class="rc-label">${esc(T('csv.duplicates', { n: '' }).trim())}</span></div><div class="result-card"><span class="rc-num">${esc(fNum(ignoredTotal))}</span><span class="rc-label">${esc(T('csv.ignored', { n: '' }).trim())}</span></div></div>`;
    if (!r.readings.length) h += `<p class="muted">${esc(T('csv.nothingNew'))}</p>`;
    if (reasons.length) h += `<h3>${esc(T('csv.ignoredTitle'))}</h3><ul class="reasons-list">${reasons.map((k) => `<li><span>${esc(T('csv.reason.' + k))}</span><span class="rl-n">${esc(fNum(r.ignored[k]))}</span></li>`).join('')}</ul>`;
    h += `<p class="chart-note">${esc(T('csv.sourceNote'))}</p><div class="form-actions"><button type="button" class="btn btn-primary" data-action="modal-close">${esc(T('csv.finish'))}</button></div>`;
    return h;
  }
  function csvResultSummary(r) {
    const result = r || { readings: [], duplicates: 0, ignored: {} };
    const ignored = Object.keys(result.ignored || {}).reduce((sum, k) => sum + (result.ignored[k] > 0 ? result.ignored[k] : 0), 0);
    return `${T('csv.resultTitle')}. ${T('csv.newReadings', { n: fNum(result.readings.length) })}. ${T('csv.duplicates', { n: fNum(result.duplicates) })}. ${T('csv.ignored', { n: fNum(ignored) })}.`;
  }
  function csvProgressAnnounce(w, pct, message) {
    const bucket = Math.floor(pct / 25) * 25;
    if (bucket > w.lastAnnouncePct && bucket > 0 && bucket < 100) {
      w.lastAnnouncePct = bucket;
      announceModal(message);
    }
  }
  function renderCsvWizard() {
    const w = wizard; if (!w) return;
    if (!$('#appModal') || !$('#appModal').open) {
      openModal({ title: T('csv.title'), sub: T('csv.file', { name: w.fileName }), wide: true, html: '<div id="csvWizardBody"></div>', busy: () => !!(wizard && wizard.stage === 'importing') });
    }
    const body = $('#csvWizardBody'); if (!body) return;
    const sub = $('.modal-sub'); if (sub) sub.textContent = T('csv.file', { name: w.fileName });
    if (w.stage === 'analyzing') {
      body.innerHTML = `<div class="progress-wrap"><progress aria-labelledby="csvAnalyzeProgress"></progress><p class="progress-label" id="csvAnalyzeProgress">${esc(T('csv.analyzing'))}</p></div><div class="form-actions"><button type="button" class="btn btn-secondary" data-action="modal-close">${esc(T('csv.cancel'))}</button></div>`;
      focusModalTitle();
      announceModal(T('csv.analyzing'));
    } else if (w.stage === 'error') {
      body.innerHTML = `<p class="form-error" role="alert">${esc(w.error || T('csv.analyzeFailed'))}</p><div class="form-actions"><button type="button" class="btn btn-secondary" data-action="modal-close">${esc(T('common.close'))}</button></div>`;
      focusModalTitle();
    } else if (w.stage === 'importing') {
      const p = w.progress || { done: 0, total: w.analysis ? w.analysis.totalDataRows : 0 };
      const pctv = p.total > 0 ? Math.round((p.done / p.total) * 100) : 0;
      body.innerHTML = `<div class="progress-wrap"><progress value="${pctv}" max="100" aria-labelledby="csvImportProgress"></progress><p class="progress-label" id="csvImportProgress">${esc(T('csv.progress', { done: fNum(p.done), total: fNum(p.total) }))}</p></div>`;
      focusModalTitle();
      announceModal(T('csv.importing'));
    } else if (w.stage === 'result') {
      body.innerHTML = csvResultHtml();
      const done = $('[data-action="modal-close"].btn-primary', body);
      if (done) { try { done.focus({ preventScroll: true }); } catch (e) { try { done.focus(); } catch (e2) { /* ignore */ } } }
      announceModal(csvResultSummary(w.result));
    } else {
      body.innerHTML = csvMappingHtml();
      if (w.focusId) { const el = document.getElementById(w.focusId.replace(/^#/, '')); if (el && !el.disabled) { try { el.focus(); } catch (e) { /* ignore */ } } w.focusId = null; }
    }
  }
  async function startCsvWizard(file) {
    if (!file) return;
    if (viewData().isSample) return;
    closeModal(true);
    const token = uid('wiz');
    wizard = { token, fileName: file.name || 'CSV', stage: 'analyzing', worker: null, jobId: null, analysis: null, mapping: null, progress: null, result: null, error: null, focusId: null, lastAnnouncePct: 0 };
    renderCsvWizard();
    let client;
    try { client = CSV.createCsvWorker(); } catch (e) { if (wizard && wizard.token === token) { wizard.stage = 'error'; wizard.error = T('csv.workerBlocked'); renderCsvWizard(); } return; }
    wizard.worker = client;
    try {
      const res = await client.analyze(file, (p) => {
        if (!wizard || wizard.token !== token) return;
        const el = $('#csvAnalyzeProgress');
        if (el) el.textContent = T('csv.analyzing') + ' ' + T('csv.readingRows', { n: I.num(lang(), p.rows || 0) });
        const pctA = p.total > 0 ? Math.round(((p.parsed || 0) / p.total) * 100) : 0;
        csvProgressAnnounce(wizard, pctA, T('csv.analyzing') + ' ' + I.pct(lang(), pctA));
      });
      if (!wizard || wizard.token !== token) { client.cancel(res.jobId); return; }
      if (!res.result || !res.result.ok) { wizard.stage = 'error'; wizard.error = T('csv.emptyFile'); renderCsvWizard(); return; }
      wizard.jobId = res.jobId;
      wizard.analysis = res.result;
      wizard.mapping = Object.assign({}, res.result.mapping);
      wizard.focusId = 'csvLayout';
      wizard.stage = 'map';
      renderCsvWizard();
    } catch (e) {
      if (wizard && wizard.token === token) { wizard.stage = 'error'; wizard.error = T('csv.analyzeFailed'); renderCsvWizard(); }
    }
  }
  async function commitCsvImport() {
    const w = wizard; if (!w || !w.worker || !w.jobId || w.stage !== 'map') return;
    w.stage = 'importing'; w.error = null; w.progress = { done: 0, total: w.analysis.totalDataRows }; w.focusId = null; w.lastAnnouncePct = 0;
    renderCsvWizard();
    const token = w.token;
    const existingKeys = realReadings().filter((r) => r.source === 'cgm').map((r) => r.ts + '|cgm');
    try {
      const res = await w.worker.map(w.jobId, clone(w.mapping), existingKeys, (p) => {
        if (!wizard || wizard.token !== token) return;
        wizard.progress = { done: p.done, total: p.total };
        const pct = p.total > 0 ? Math.round((p.done / p.total) * 100) : 0;
        const bar = $('#csvImportProgress');
        const prog = $('.progress-wrap progress');
        if (bar) bar.textContent = T('csv.progress', { done: fNum(p.done), total: fNum(p.total) });
        if (prog) prog.value = pct;
        csvProgressAnnounce(wizard, pct, T('csv.progress', { done: fNum(p.done), total: fNum(p.total) }));
      });
      if (!wizard || wizard.token !== token) return;
      const now = nowMs();
      const added = (res.readings || []).map((r) => ({ id: uid('r'), ts: Math.round(r.ts), mgdl: r.mgdl, source: 'cgm', createdAt: now }));
      if (added.length) {
        state.readings = state.readings.concat(added).sort((a, b) => a.ts - b.ts);
        await persist();
      }
      wizard.jobId = null;
      wizard.result = { readings: added, duplicates: res.duplicates || 0, ignored: res.ignored || {}, totalRows: res.totalRows || 0 };
      wizard.stage = 'result';
      render({});
      renderCsvWizard();
    } catch (e) {
      if (wizard && wizard.token === token) { wizard.stage = 'map'; wizard.error = T('csv.errorGeneric'); wizard.focusId = 'csvLayout'; renderCsvWizard(); }
    }
  }
  /* ================= Settings ================= */
  function profileMetaText(p) {
    const hasExtras = C.isFiniteNum(p.veryLow) || C.isFiniteNum(p.veryHigh);
    return hasExtras
      ? T('settings.profileMeta', { vlow: C.isFiniteNum(p.veryLow) ? fG(p.veryLow) : '–', low: fG(p.low), high: fG(p.high), vhigh: C.isFiniteNum(p.veryHigh) ? fG(p.veryHigh) : '–', unit: unit() })
      : T('settings.profileMetaNoExtras', { low: fG(p.low), high: fG(p.high), unit: unit() });
  }
  function profilesSettingsHtml() {
    const list = C.sortProfiles(state.profiles);
    if (!list.length) return `<p class="muted">${esc(T('settings.noProfiles'))}</p>`;
    return `<div class="profile-list">${list.map((p) => `<article class="profile-item"><div class="pi-head"><div><h3>${esc(profileName(p))}</h3><span class="pi-date">${p.startDate ? esc(T('profile.startFrom', { date: fDate(p.startDate, 'medium') })) : esc(T('profile.openEnded'))}</span></div><span class="pill pill-primary">${esc(unit())}</span></div><p class="pi-range">${esc(T('settings.profileRange', { low: fG(p.targetLow), high: fG(p.targetHigh), unit: unit() }))}</p><p class="pi-meta">${esc(profileMetaText(p))}</p><div class="pi-actions"><button type="button" class="btn btn-small btn-secondary" data-action="profile-edit" data-id="${esc(p.id)}">${svgIcon('edit')} ${esc(T('common.edit'))}</button><button type="button" class="btn btn-small btn-danger" data-action="profile-delete" data-id="${esc(p.id)}">${svgIcon('trash')} ${esc(T('common.delete'))}</button></div></article>`).join('')}</div>`;
  }
  function autoLockOptions(selected) {
    return [0, 1, 5, 10, 15, 30, 60].map((n) => `<option value="${n}" ${Number(selected) === n ? 'selected' : ''}>${n === 0 ? esc(T('settings.lockMinutes.none')) : esc(T('settings.lockMinutesUnit', { n }))}</option>`).join('');
  }
  function viewSettings(vd) {
    const s = S(), c = vd.isSample; // c = sample active
    let h = pageHead('settings.title', 'settings.lede') + storageBannerHtml();
    if (c) h += `<div class="banner banner-sample" role="status">${svgIcon('info')}<p>${esc(T('home.sampleBanner'))}</p><button type="button" class="btn btn-small btn-secondary" data-action="sample-remove">${esc(T('home.sampleRemove'))}</button></div>`;
    // Display & language
    h += `<section class="card settings-section" id="settings-display"><h2>${esc(T('settings.displayTitle'))}</h2>
      <form data-form="display-settings" novalidate><div class="pref-grid">
        <div class="field"><label for="setLanguage">${esc(T('settings.language'))}</label><select id="setLanguage" class="select" data-change="setting-immediate" data-setting="language" data-focus="setLanguage">${I.languages().map((x) => `<option value="${x.code}" ${s.language === x.code ? 'selected' : ''} lang="${x.code}">${esc(x.name)}</option>`).join('')}</select></div>
        <div class="field"><label for="setUnit">${esc(T('settings.unit'))}</label><select id="setUnit" class="select" data-change="setting-immediate" data-setting="unit" data-focus="setUnit"><option value="mg/dL" ${s.unit === 'mg/dL' ? 'selected' : ''}>mg/dL</option><option value="mmol/L" ${s.unit === 'mmol/L' ? 'selected' : ''}>mmol/L</option></select><p class="hint">1 mmol/L = ${esc(I.num(lang(), 18.016, 3))} mg/dL</p></div>
        <div class="field"><label for="setTheme">${esc(T('settings.theme'))}</label><select id="setTheme" class="select" data-change="setting-immediate" data-setting="theme" data-focus="setTheme"><option value="auto" ${s.theme === 'auto' ? 'selected' : ''}>${esc(T('settings.theme.auto'))}</option><option value="light" ${s.theme === 'light' ? 'selected' : ''}>${esc(T('settings.theme.light'))}</option><option value="dark" ${s.theme === 'dark' ? 'selected' : ''}>${esc(T('settings.theme.dark'))}</option></select></div>
        <div class="field"><label for="setEmergency">${esc(T('settings.emergency'))}</label><input id="setEmergency" class="input" name="emergencyNumber" type="text" inputmode="tel" maxlength="20" value="${esc(s.emergencyNumber)}" aria-describedby="emergencyHint"><p class="hint" id="emergencyHint">${esc(T('settings.emergencyHint'))}</p></div>
      </div>
      <div class="field"><label class="check-row"><input id="setLargeText" type="checkbox" data-change="setting-immediate" data-setting="largeText" ${s.largeText ? 'checked' : ''}><span>${esc(T('settings.largeText'))}</span></label></div>
      <div class="field"><label class="check-row"><input id="setHideNumbers" type="checkbox" data-change="setting-immediate" data-setting="hideNumbers" ${s.hideNumbers ? 'checked' : ''}><span>${esc(T('settings.hideNumbers'))}</span></label></div>
      <p class="form-error" id="displayErr" role="alert" hidden></p>
      <div class="form-actions"><button type="submit" class="btn btn-primary">${esc(T('common.save'))}</button></div>
      </form></section>`;
    // Timeline
    const tl = s.timeline;
    const dating = C.getDating(tl);
    h += `<section class="card settings-section" id="settings-timeline"><h2>${esc(T('settings.timelineTitle'))}</h2>${c ? `<p class="honest-note">${esc(T('timeline.realHiddenBySample'))}</p>` : ''}
      <form data-form="timeline" novalidate>
        <div class="field"><label for="tlMode">${esc(T('timeline.mode'))}</label><select id="tlMode" class="select" name="mode" data-change="timeline-mode"><option value="planning" ${tl.mode !== 'pregnant' ? 'selected' : ''}>${esc(T('timeline.mode.planning'))}</option><option value="pregnant" ${tl.mode === 'pregnant' ? 'selected' : ''}>${esc(T('timeline.mode.pregnant'))}</option></select><p class="hint">${esc(T('timeline.planningNote'))}</p></div>
        <div id="datingFields" ${tl.mode === 'pregnant' ? '' : 'hidden'}>
          <fieldset><legend>${esc(T('timeline.method'))}</legend>
            <label class="check-row"><input type="radio" name="method" value="edd" data-change="timeline-method" ${tl.method !== 'lmp' ? 'checked' : ''}><span>${esc(T('timeline.method.edd'))}</span></label>
            <label class="check-row"><input type="radio" name="method" value="lmp" data-change="timeline-method" ${tl.method === 'lmp' ? 'checked' : ''}><span>${esc(T('timeline.method.lmp'))}</span></label>
          </fieldset>
          <div class="field"><label for="tlDating" id="tlDatingLabel">${esc(tl.method === 'lmp' ? T('timeline.datingDate.lmp') : T('timeline.datingDate.edd'))}</label><input id="tlDating" class="input" type="date" name="datingDate" value="${esc(tl.datingDate || '')}"><p class="hint">${esc(T('timeline.datingHint'))} ${esc(T('timeline.approxNote'))}</p></div>
        </div>
        <div class="field"><label for="tlDelivery">${esc(T('timeline.deliveryDate'))}</label><input id="tlDelivery" class="input" type="date" name="deliveryDate" value="${esc(tl.deliveryDate || '')}"><p class="hint">${esc(T('timeline.deliveryHint'))}</p></div>
        ${dating ? `<p class="small ink-soft">${esc(T('timeline.datingResult', { edd: fDate(dating.edd, 'medium'), lmp: fDate(dating.lmp, 'medium') }))}</p>` : ''}
        <p class="form-error" id="timelineErr" role="alert" hidden></p>
        <div class="form-actions"><button type="submit" class="btn btn-primary">${esc(T('settings.timelineSave'))}</button></div>
      </form>
      <hr class="section-sep">
      <h3>${esc(T('timeline.conventionTitle'))}</h3><p class="small ink-soft">${esc(T('timeline.conventionUsed', { first: s.trimesterFirstEnd, second: s.trimesterSecondEnd }))}</p>
      <form data-form="convention" novalidate><div class="field-grid"><div class="field"><label for="convFirst">${esc(T('timeline.conventionFirst'))}</label><input id="convFirst" class="input" name="firstEnd" type="text" value="${esc(s.trimesterFirstEnd)}" placeholder="13w6d" autocomplete="off"></div><div class="field"><label for="convSecond">${esc(T('timeline.conventionSecond'))}</label><input id="convSecond" class="input" name="secondEnd" type="text" value="${esc(s.trimesterSecondEnd)}" placeholder="27w6d" autocomplete="off"></div></div><p class="hint">${esc(T('timeline.conventionHint'))}</p><p class="form-error" id="convErr" role="alert" hidden></p><div class="form-actions"><button type="submit" class="btn btn-secondary">${esc(T('common.save'))}</button></div></form>
      </section>`;
    // Range profiles
    h += `<section class="card settings-section" id="settings-profiles"><div class="spread"><h2>${esc(T('settings.profilesTitle'))}</h2><button type="button" class="btn btn-primary btn-small" data-action="profile-new">${svgIcon('plus')} ${esc(T('settings.addProfile'))}</button></div><p class="muted">${esc(T('settings.profilesIntro'))}</p><p class="small ink-soft">${esc(T('profile.enterRangeNote'))}</p>${c ? `<p class="honest-note">${esc(T('settings.sampleActiveNote'))}</p>` : ''}${profilesSettingsHtml()}</section>`;
    // Analysis
    const intervalOptions = [['auto', T('settings.cgmInterval.auto')], ['1', T('common.minutesShort', { n: '1' })], ['5', T('common.minutesShort', { n: '5' })], ['15', T('common.minutesShort', { n: '15' })]];
    h += `<section class="card settings-section" id="settings-analysis"><h2>${esc(T('settings.analysisTitle'))}</h2><form data-form="analysis" novalidate>
      <div class="pref-grid">
        <div class="field"><label for="anStart">${esc(T('settings.overnightStart'))}</label><input id="anStart" class="input" type="time" name="overnightStart" value="${esc(s.overnightStart)}"><p class="hint">${esc(T('settings.overnightHint'))}</p></div>
        <div class="field"><label for="anEnd">${esc(T('settings.overnightEnd'))}</label><input id="anEnd" class="input" type="time" name="overnightEnd" value="${esc(s.overnightEnd)}"></div>
        <div class="field"><label for="anDataMode">${esc(T('settings.dataMode'))}</label><select id="anDataMode" class="select" name="dataMode"><option value="cgm" ${!s.includeManual ? 'selected' : ''}>${esc(T('settings.dataMode.cgm'))}</option><option value="all" ${s.includeManual ? 'selected' : ''}>${esc(T('settings.dataMode.all'))}</option></select><p class="hint">${esc(T('settings.dataModeHint'))}</p></div>
        <div class="field"><label for="anInterval">${esc(T('settings.cgmInterval'))}</label><select id="anInterval" class="select" name="cgmInterval">${intervalOptions.map(([v, l]) => `<option value="${v}" ${String(s.cgmInterval) === v ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select><p class="hint">${esc(T('settings.cgmInterval.hint'))}</p></div>
        <div class="field"><label for="anGap">${esc(T('settings.gapLimit'))}</label><input id="anGap" class="input" type="number" name="gapLimit" min="5" max="180" step="1" value="${s.gapLimit}" inputmode="numeric"><p class="hint">${esc(T('settings.gapLimitHint'))}</p></div>
        <div class="field"><label for="anWarn">${esc(T('settings.coverageWarn'))}</label><input id="anWarn" class="input" type="number" name="coverageWarn" min="0" max="100" step="1" value="${s.coverageWarn}" inputmode="numeric"><p class="hint">${esc(T('settings.coverageWarnHint'))}</p></div>
      </div>
      <div class="field"><label class="check-row"><input type="checkbox" name="splitOvernight" ${s.splitOvernight ? 'checked' : ''}><span>${esc(T('settings.splitOvernight'))}</span></label></div>
      <p class="form-error" id="analysisErr" role="alert" hidden></p>
      <div class="form-actions"><button type="submit" class="btn btn-primary">${esc(T('settings.analysisSave'))}</button></div>
      </form></section>`;
    // Privacy & lock
    const cryptoOk = ST.cryptoAvailable();
    h += `<section class="card settings-section" id="settings-lock"><h2>${esc(T('settings.lockTitle'))}</h2><p class="muted">${esc(T('settings.lockIntro'))}</p><p class="honest-note">${esc(T('settings.lockHonest'))}</p>`;
    if (!cryptoOk) h += `<p class="form-error">${esc(T('settings.lockNoCrypto'))}</p>`;
    else if (state.lockEnabled && keyInfo) {
      h += `<div class="lock-box"><h3>${svgIcon('lock')} ${esc(T('settings.lockEnabled'))} <span class="pill pill-primary">AES-GCM + PBKDF2</span></h3><div class="field"><label for="autoLock">${esc(T('settings.lockAutoTime'))}</label><select id="autoLock" class="select" data-change="autolock" data-focus="autoLock">${autoLockOptions(s.autoLockMinutes)}</select><p class="hint">${esc(T('settings.lockAutoHint'))}</p></div><div class="btn-row"><button type="button" class="btn btn-primary" data-action="lock-now">${svgIcon('lock')} ${esc(T('settings.lockNow'))}</button><button type="button" class="btn btn-secondary" data-action="lock-change-open">${esc(T('settings.lockChange'))}</button><button type="button" class="btn btn-secondary" data-action="lock-disable-open">${esc(T('settings.lockDisable'))}</button></div></div>`;
    } else {
      h += `<button type="button" class="btn btn-primary" data-action="lock-enable-open" ${cryptoOk ? '' : 'disabled'}>${svgIcon('lock')} ${esc(T('settings.lockEnable'))}</button>`;
    }
    h += `</section>`;
    // Sample data
    h += `<section class="card settings-section" id="settings-sample"><h2>${esc(T('settings.sampleTitle'))}</h2><p class="muted">${esc(T('settings.sampleBody'))}</p><p class="small ink-soft">${esc(T('settings.sampleRealNote'))}</p><div class="btn-row">${c ? `<button type="button" class="btn btn-primary" data-action="sample-remove">${esc(T('home.sampleRemove'))}</button><button type="button" class="btn btn-secondary" data-action="sample-load-confirm">${esc(T('settings.sampleReload'))}</button>` : `<button type="button" class="btn btn-primary" data-action="sample-load-confirm">${esc(T('settings.sampleLoad'))}</button>`}</div></section>`;
    // Reset
    h += `<section class="card settings-section" id="settings-reset"><h2>${esc(T('settings.resetTitle'))}</h2><p class="muted">${esc(T('settings.resetBody'))}</p><button type="button" class="btn btn-danger" data-action="reset-all">${svgIcon('trash')} ${esc(T('settings.resetBtn'))}</button></section>`;
    // About
    const modeLabel = storageMode === 'indexeddb' ? T('settings.storage.idb') : storageMode === 'localstorage' ? T('settings.storage.ls') : T('settings.storage.unavailable');
    h += `<section class="card settings-section" id="settings-about"><h2>${esc(T('settings.aboutTitle'))}</h2><p class="ink-soft">${esc(T('settings.aboutBody'))}</p><p class="ink-soft">${esc(T('settings.aboutData'))}</p><p class="small muted">${esc(T('settings.aboutStorage', { mode: modeLabel }))}</p><p class="small muted">${esc(T('settings.installHint'))}</p><p class="small muted">${esc(T('settings.version', { v: APP_VERSION }))}</p></section>`;
    return h;
  }

  /* ================= Range profile editor ================= */
  function inputGlucose(mgdl, u) {
    if (!C.isFiniteNum(mgdl)) return '';
    const v = u === 'mmol/L' ? mgdl / 18.016 : mgdl;
    const dec = u === 'mmol/L' ? 1 : 0;
    return String(Number(v.toFixed(dec)));
  }
  function parseFieldNumber(raw) {
    const s = String(raw === undefined || raw === null ? '' : raw).trim().replace(',', '.');
    if (s === '') return null;
    if (!/^[+-]?(\d+(?:\.\d+)?|\.\d+)$/.test(s)) return NaN;
    return Number(s);
  }
  function openProfileDialog(id) {
    const existing = id ? state.profiles.find((p) => p.id === id) : null;
    if (id && !existing) return;
    const u = unit();
    const p = existing || { name: '', startDate: '', veryLow: null, low: null, targetLow: null, targetHigh: null, high: null, veryHigh: null };
    const val = (mgdl) => esc(inputGlucose(mgdl, u));
    const fld = (name, labelKey, mgdl, required) => `<div class="field"><label for="pf_${name}">${esc(T(labelKey))}${required ? '' : ` <span class="small muted">(${esc(T('common.optional'))})</span>`}</label><input id="pf_${name}" class="input" name="${name}" type="text" inputmode="decimal" autocomplete="off" value="${val(mgdl)}" data-pf="${name}"></div>`;
    const html = `<p class="wizard-note">${esc(T('profile.enterRangeNote'))}</p><p class="small muted">${esc(T('profile.unitNote', { unit: u }))}</p>
      <form data-form="profile-save" data-id="${esc(existing ? existing.id : '')}" novalidate>
        <div class="field-grid"><div class="field"><label for="pf_name">${esc(T('profile.name'))}</label><input id="pf_name" class="input" name="name" type="text" maxlength="60" value="${esc(p.name)}" placeholder="${esc(T('profile.namePh'))}" autocomplete="off"></div>
        <div class="field"><label for="pf_startDate">${esc(T('profile.startDate'))}</label><input id="pf_startDate" class="input" name="startDate" type="date" value="${esc(p.startDate || '')}"></div></div>
        <p class="hint">${esc(T('profile.startHint'))}</p>
        <fieldset class="csv-fieldset"><legend>${esc(T('profile.thresholdsTitle', { unit: u }))}</legend><div class="field-grid">
          ${fld('veryLow', 'profile.veryLow', p.veryLow, false)}${fld('low', 'profile.low', p.low, true)}${fld('targetLow', 'profile.targetLow', p.targetLow, true)}${fld('targetHigh', 'profile.targetHigh', p.targetHigh, true)}${fld('high', 'profile.high', p.high, true)}${fld('veryHigh', 'profile.veryHigh', p.veryHigh, false)}
        </div><p class="hint">${esc(T('profile.optionalHint'))}</p></fieldset>
        <p class="form-error" id="profileErr" role="alert" hidden></p>
      </form>`;
    const actions = `<button type="button" class="btn btn-secondary" data-action="modal-close">${esc(T('common.cancel'))}</button><button type="submit" class="btn btn-primary" form="profileForm">${esc(T('common.save'))}</button>`;
    openModal({ title: existing ? T('profile.edit') : T('profile.new'), wide: true, html: html.replace('<form data-form="profile-save"', '<form id="profileForm" data-form="profile-save"'), actions: actions, busy: () => false });
    // The modal action button submits the form through its form="profileForm" attribute.
    const first = $('#pf_name'); if (first) first.focus();
  }
  function collectProfileForm(form) {
    const u = unit();
    const existingId = form.getAttribute('data-id') || '';
    const existing = existingId ? state.profiles.find((p) => p.id === existingId) : null;
    const name = fe(form, 'name').value.trim();
    const startDate = fe(form, 'startDate').value || '';
    const fields = ['veryLow', 'low', 'targetLow', 'targetHigh', 'high', 'veryHigh'];
    const raw = {}; let bad = false;
    fields.forEach((k) => { raw[k] = parseFieldNumber(fe(form, k).value); if (Number.isNaN(raw[k])) bad = true; });
    const toMg = (v) => v === null ? null : C.round(u === 'mmol/L' ? v * 18.016 : v, 3);
    const profile = {
      id: existing ? existing.id : uid('p'), name, startDate, createdAt: existing ? existing.createdAt : Date.now(),
      veryLow: toMg(raw.veryLow), low: toMg(raw.low), targetLow: toMg(raw.targetLow), targetHigh: toMg(raw.targetHigh), high: toMg(raw.high), veryHigh: toMg(raw.veryHigh)
    };
    const errors = [];
    if (bad) errors.push({ key: 'profile.err.required', params: {} });
    const vErrors = C.validateProfile(profile, state.profiles, existing ? existing.id : null);
    vErrors.forEach((e) => { if (!(bad && e.key === 'profile.err.required')) errors.push(e); });
    return { profile, existing, errors };
  }
  async function saveProfileFromForm(form) {
    const res = collectProfileForm(form);
    const errEl = $('#profileErr');
    if (res.errors.length) {
      const seen = {};
      const lines = [];
      res.errors.forEach((e) => { const m = T(e.key, e.params || {}); if (!seen[m]) { seen[m] = true; lines.push(m); } });
      errEl.hidden = false; errEl.innerHTML = `<ul class="error-list">${lines.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>`;
      errEl.scrollIntoView({ block: 'nearest' });
      return;
    }
    if (res.existing) Object.assign(res.existing, res.profile);
    else state.profiles.push(res.profile);
    await persist();
    closeModal(true);
    render({ focusKey: ui.view === 'settings' ? 'profiles-saved-anchor' : undefined });
    showToast(T('common.saved'));
  }
  /* ================= Lock dialogs ================= */
  let lockBusy = false;
  function showLockError(msg) { const el = $('#lockDialogErr'); if (el) { el.hidden = false; el.textContent = msg; } }
  async function verifyCurrentPin(pin) {
    await saveChain;
    const loaded = await ST.loadRecord();
    const rec = loaded ? loaded.record : null;
    if (!rec || !ST.isEncryptedRecord(rec)) { const e = new Error('NO_RECORD'); e.code = 'NO_RECORD'; throw e; }
    return ST.unlockRecord(rec, pin);
  }
  function pinError(code) {
    if (code === 'NO_CRYPTO') return T('settings.lockNoCrypto');
    if (code === 'NO_RECORD') return T('toast.storageError');
    return T('settings.lockWrong');
  }
  function openEnableLockDialog() {
    if (!ST.cryptoAvailable()) { showToast(T('settings.lockNoCrypto')); return; }
    lockBusy = false;
    openModal({
      title: T('settings.lockSetupTitle'), busy: () => lockBusy,
      html: `<p class="honest-note">${esc(T('settings.lockHonest'))}</p>
        <form id="lockEnableForm" data-form="lock-enable" novalidate>
          <div class="field"><label for="lockNew">${esc(T('settings.lockNewPin'))}</label><input id="lockNew" class="input" name="newPin" type="password" autocomplete="new-password" minlength="4" required></div>
          <div class="field"><label for="lockConfirm">${esc(T('settings.lockConfirmPin'))}</label><input id="lockConfirm" class="input" name="confirmPin" type="password" autocomplete="new-password" minlength="4" required></div>
          <p class="form-error" id="lockDialogErr" role="alert" hidden></p><p class="small muted" id="lockBusyMsg" hidden>${esc(T('settings.lockBusy'))}</p>
        </form>
        <div class="btn-row"><button type="button" class="btn btn-small btn-secondary" data-action="export-raw">${svgIcon('download')} ${esc(T('settings.lockBackupBtn'))}</button></div>`,
      actions: `<button type="button" class="btn btn-secondary" data-action="modal-close">${esc(T('common.cancel'))}</button><button type="submit" form="lockEnableForm" class="btn btn-primary" id="lockEnableBtn">${esc(T('settings.lockEnableBtn'))}</button>`,
      onMount: (dlg) => { const el = $('#lockNew', dlg); if (el) el.focus(); }
    });
  }
  async function submitEnableLock(form) {
    const errEl = $('#lockDialogErr'); errEl.hidden = true;
    const pin = fe(form, 'newPin').value, confirm = fe(form, 'confirmPin').value;
    if (pin.length < 4) { errEl.textContent = T('settings.lockPinShort'); errEl.hidden = false; fe(form, 'newPin').focus(); return; }
    if (pin !== confirm) { errEl.textContent = T('settings.lockPinMismatch'); errEl.hidden = false; fe(form, 'confirmPin').focus(); return; }
    lockBusy = true;
    const btn = $('#lockEnableBtn'); if (btn) btn.disabled = true;
    const busy = $('#lockBusyMsg'); if (busy) busy.hidden = false;
    try {
      const snapshot = clone(state); snapshot.lockEnabled = true; snapshot.settings.lockEnabled = true;
      const res = await ST.createEncryption(snapshot, pin, { lang: state.settings.language, emergencyNumber: state.settings.emergencyNumber });
      state.lockEnabled = true;
      keyInfo = res.keyInfo;
      storedEncryptedRecord = null;
      const saved = await ST.saveRecord(res.record);
      storageMode = saved.mode;
      await persist();
      startIdleWatch();
      lockBusy = false;
      closeModal(true);
      applySettings();
      render({});
      showToast(T('settings.lockEnabledToast'));
    } catch (e) {
      lockBusy = false;
      if (btn) btn.disabled = false;
      if (busy) busy.hidden = true;
      showLockError(e && e.message === 'NO_CRYPTO' ? T('settings.lockNoCrypto') : T('toast.storageError'));
    }
  }
  function openDisableLockDialog() {
    lockBusy = false;
    openModal({
      title: T('settings.lockDisable'), busy: () => lockBusy,
      html: `<p>${esc(T('settings.lockHonest'))}</p><form id="lockDisableForm" data-form="lock-disable" novalidate><div class="field"><label for="lockCur">${esc(T('settings.lockCurrentPin'))}</label><input id="lockCur" class="input" name="currentPin" type="password" autocomplete="current-password" required></div><p class="form-error" id="lockDialogErr" role="alert" hidden></p></form>`,
      actions: `<button type="button" class="btn btn-secondary" data-action="modal-close">${esc(T('common.cancel'))}</button><button type="submit" form="lockDisableForm" class="btn btn-danger" id="lockDisableBtn">${esc(T('settings.lockDisableBtn'))}</button>`,
      onMount: (dlg) => { const el = $('#lockCur', dlg); if (el) el.focus(); }
    });
  }
  async function submitDisableLock(form) {
    const errEl = $('#lockDialogErr'); errEl.hidden = true;
    const pin = fe(form, 'currentPin').value;
    const btn = $('#lockDisableBtn'); if (btn) btn.disabled = true;
    lockBusy = true;
    try {
      await verifyCurrentPin(pin);
      const oldKey = keyInfo; keyInfo = null;
      state.lockEnabled = false;
      const snap = clone(state); snap.lockEnabled = false; snap.settings.lockEnabled = false;
      const saved = await ST.saveRecord(ST.makePlainRecord(snap));
      storageMode = saved.mode;
      await persist();
      lockBusy = false;
      closeModal(true);
      applySettings();
      render({});
      showToast(T('settings.lockDisabledToast'));
      if (oldKey) { /* key object is dropped */ }
    } catch (e) {
      lockBusy = false; if (btn) btn.disabled = false;
      if (e && e.code === 'BAD_PIN') { errEl.textContent = T('settings.lockWrong'); errEl.hidden = false; fe(form, 'currentPin').select(); }
      else { errEl.textContent = pinError(e && e.code); errEl.hidden = false; }
    }
  }
  function openChangeLockDialog() {
    lockBusy = false;
    openModal({
      title: T('settings.lockChange'), busy: () => lockBusy,
      html: `<p>${esc(T('settings.lockHonest'))}</p><form id="lockChangeForm" data-form="lock-change" novalidate>
        <div class="field"><label for="lockCur2">${esc(T('settings.lockCurrentPin'))}</label><input id="lockCur2" class="input" name="currentPin" type="password" autocomplete="current-password" required></div>
        <div class="field"><label for="lockNew2">${esc(T('settings.lockNewPin'))}</label><input id="lockNew2" class="input" name="newPin" type="password" autocomplete="new-password" minlength="4" required></div>
        <div class="field"><label for="lockConfirm2">${esc(T('settings.lockConfirmPin'))}</label><input id="lockConfirm2" class="input" name="confirmPin" type="password" autocomplete="new-password" minlength="4" required></div>
        <p class="form-error" id="lockDialogErr" role="alert" hidden></p></form>`,
      actions: `<button type="button" class="btn btn-secondary" data-action="modal-close">${esc(T('common.cancel'))}</button><button type="submit" form="lockChangeForm" class="btn btn-primary" id="lockChangeBtn">${esc(T('settings.lockChangeBtn'))}</button>`,
      onMount: (dlg) => { const el = $('#lockCur2', dlg); if (el) el.focus(); }
    });
  }
  async function submitChangeLock(form) {
    const errEl = $('#lockDialogErr'); errEl.hidden = true;
    const cur = fe(form, 'currentPin').value, np = fe(form, 'newPin').value, cp = fe(form, 'confirmPin').value;
    if (np.length < 4) { errEl.textContent = T('settings.lockPinShort'); errEl.hidden = false; fe(form, 'newPin').focus(); return; }
    if (np !== cp) { errEl.textContent = T('settings.lockPinMismatch'); errEl.hidden = false; fe(form, 'confirmPin').focus(); return; }
    const btn = $('#lockChangeBtn'); if (btn) btn.disabled = true;
    lockBusy = true;
    try {
      await verifyCurrentPin(cur);
      const snapshot = clone(state); snapshot.lockEnabled = true; snapshot.settings.lockEnabled = true;
      const res = await ST.createEncryption(snapshot, np, { lang: state.settings.language, emergencyNumber: state.settings.emergencyNumber });
      state.lockEnabled = true; keyInfo = res.keyInfo;
      const saved = await ST.saveRecord(res.record); storageMode = saved.mode;
      await persist();
      lockBusy = false; closeModal(true); render({});
      showToast(T('settings.lockChangedToast'));
    } catch (e) {
      lockBusy = false; if (btn) btn.disabled = false;
      errEl.textContent = pinError(e && e.code); errEl.hidden = false;
    }
  }

  /* ================= Sample data ================= */
  async function confirmLoadSample() {
    const ok = await confirmDialog({ title: T('settings.sampleTitle'), body: T('settings.sampleConfirm') + (realReadings().length ? ' ' + T('settings.sampleRealNote') : ''), confirmLabel: T('settings.sampleLoad') });
    if (!ok) return;
    const now = nowMs();
    const gen = C.generateSample(now, T('sample.profileName'));
    state.sample = { active: true, generatedAt: now, profile: gen.profile, timeline: gen.timeline, readings: gen.readings };
    ui.period = { type: 'last30' }; ui.profileMode = 'auto'; ui.traceDate = null;
    const d = new Date(now); ui.calendarYM = { year: d.getFullYear(), month: d.getMonth() };
    await persist();
    navigate('home', { keepScroll: false });
    showToast(T('home.sampleLoadedToast'));
  }
  async function removeSample() {
    if (!state.sample || !state.sample.active) return;
    state.sample = null; ui.profileMode = 'auto'; ui.traceDate = null;
    await persist();
    render({});
    showToast(T('settings.sampleRemovedToast'));
  }
  async function wipeEverything() {
    await saveChain;
    await ST.clearAll();
    keyInfo = null; storedEncryptedRecord = null;
    state = C.freshState(); state.lockEnabled = false;
    ui = { view: 'home', period: { type: 'last30' }, profileMode: 'auto', traceDate: null, calendarYM: null, compareA: 'last7', compareB: 'prev7', entryFilter: 'all', entriesLimit: 60, pointKey: null };
    storageBanner = null; storageWarned = false;
    closeModal(true);
    applySettings();
    showOnboarding();
  }
  async function twoStepWipe(titleKey, firstBodyKey, secondBodyKey) {
    const one = await confirmDialog({ title: T(titleKey), body: T(firstBodyKey), confirmLabel: T('data.deleteAll'), danger: true });
    if (!one) return;
    const two = await confirmDialog({ title: T(titleKey), body: T(secondBodyKey), confirmLabel: T('common.confirm'), danger: true });
    if (!two) return;
    await wipeEverything();
  }
  /* ================= Reading edit / delete ================= */
  function setFormError(id, msg) { const el = document.getElementById(id); if (el) { el.hidden = !msg; el.textContent = msg || ''; if (msg) el.scrollIntoView({ block: 'nearest' }); } }
  async function submitManualAdd(form) {
    const errEl = $('#manualMsg'); errEl.hidden = true;
    const raw = parseFieldNumber(fe(form, 'value').value);
    if (raw === null || Number.isNaN(raw)) { errEl.textContent = T('data.manualBadValue'); errEl.hidden = false; fe(form, 'value').focus(); return; }
    const mgdl = C.round(C.toCanonical(raw, unit()), 3);
    if (!(mgdl >= 20 && mgdl <= 600)) { errEl.textContent = T('data.manualBadValue'); errEl.hidden = false; fe(form, 'value').focus(); return; }
    const ts = parseDatetimeLocal(fe(form, 'when').value);
    if (ts === null) { errEl.textContent = T('data.manualBadDate'); errEl.hidden = false; fe(form, 'when').focus(); return; }
    if (ts > Date.now() + 60000) { errEl.textContent = T('data.manualFuture'); errEl.hidden = false; fe(form, 'when').focus(); return; }
    const source = fe(form, 'source').value === 'other' ? 'other' : 'fingerstick';
    if (state.readings.some((r) => r.ts === ts && r.source === source)) { errEl.textContent = T('data.manualDup'); errEl.hidden = false; fe(form, 'when').focus(); return; }
    state.readings.push({ id: uid('r'), ts, mgdl, source, createdAt: nowMs() });
    state.readings.sort((a, b) => a.ts - b.ts);
    await persist();
    render({ focusKey: 'manualValue' });
    showToast(T('data.manualSaved'));
  }
  function openReadingEditDialog(id) {
    const r = state.readings.find((x) => x.id === id);
    if (!r) return;
    const srcOpts = ['cgm', 'fingerstick', 'other'].map((s) => `<option value="${s}" ${r.source === s ? 'selected' : ''}>${esc(T('source.' + s))}</option>`).join('');
    const html = `<form id="readingEditForm" data-form="reading-edit" data-id="${esc(r.id)}" novalidate>
        <div class="field"><label for="editValue">${esc(T('data.editValue', { unit: unit() }))}</label><input id="editValue" class="input" name="value" type="text" inputmode="decimal" autocomplete="off" value="${esc(inputGlucose(r.mgdl, unit()))}"></div>
        <div class="field"><label for="editWhen">${esc(T('data.editTime'))}</label><input id="editWhen" class="input" name="when" type="datetime-local" value="${datetimeLocalValue(r.ts)}" max="${datetimeLocalValue(nowMs())}"></div>
        <div class="field"><label for="editSource">${esc(T('data.editSource'))}</label><select id="editSource" class="input" name="source">${srcOpts}</select></div>
        <p class="form-error" id="editErr" role="alert" hidden></p></form>`;
    openModal({ title: T('data.entryEdit'), html, actions: `<button type="button" class="btn btn-secondary" data-action="modal-close">${esc(T('common.cancel'))}</button><button type="submit" form="readingEditForm" class="btn btn-primary">${esc(T('common.save'))}</button>`, onMount: (dlg) => { const el = $('#editValue', dlg); if (el) el.focus(); } });
  }
  async function submitReadingEdit(form) {
    const id = form.getAttribute('data-id');
    const r = state.readings.find((x) => x.id === id);
    if (!r) { closeModal(true); return; }
    const errEl = $('#editErr'); errEl.hidden = true;
    const raw = parseFieldNumber(fe(form, 'value').value);
    if (raw === null || Number.isNaN(raw)) { errEl.textContent = T('data.manualBadValue'); errEl.hidden = false; fe(form, 'value').focus(); return; }
    const mgdl = C.round(C.toCanonical(raw, unit()), 3);
    if (!(mgdl >= 20 && mgdl <= 600)) { errEl.textContent = T('data.manualBadValue'); errEl.hidden = false; fe(form, 'value').focus(); return; }
    const ts = parseDatetimeLocal(fe(form, 'when').value);
    if (ts === null) { errEl.textContent = T('data.manualBadDate'); errEl.hidden = false; fe(form, 'when').focus(); return; }
    if (ts > Date.now() + 60000) { errEl.textContent = T('data.manualFuture'); errEl.hidden = false; fe(form, 'when').focus(); return; }
    const source = ['cgm', 'fingerstick', 'other'].indexOf(fe(form, 'source').value) >= 0 ? fe(form, 'source').value : 'other';
    if (state.readings.some((x) => x.id !== id && x.ts === ts && x.source === source)) { errEl.textContent = T('data.manualDup'); errEl.hidden = false; fe(form, 'when').focus(); return; }
    r.mgdl = mgdl; r.ts = ts; r.source = source;
    state.readings.sort((a, b) => a.ts - b.ts);
    await persist();
    closeModal(true);
    render({});
    showToast(T('data.entrySaved'));
  }
  async function deleteReading(id) {
    const r = state.readings.find((x) => x.id === id);
    if (!r) return;
    const ok = await confirmDialog({ title: T('data.entryDelete'), body: T('data.entryDeleteConfirm'), confirmLabel: T('data.entryDelete'), danger: true });
    if (!ok) return;
    state.readings = state.readings.filter((x) => x.id !== id);
    await persist();
    render({});
    showToast(T('data.entryDeleted'));
  }

  /* ================= Downloads and exports ================= */
  function downloadFile(name, text, mime) {
    try {
      const blob = new Blob([text], { type: mime || 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = name; a.rel = 'noopener'; a.className = 'sr-only';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => { try { URL.revokeObjectURL(url); } catch (e) { /* ignore */ } }, 4000);
    } catch (e) { showToast(T('toast.storageError')); }
  }
  function csvCell(v) {
    const s = v === null || v === undefined ? '' : String(v);
    return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  function n1(v) { return v === null || v === undefined || !Number.isFinite(Number(v)) ? '' : (Math.round(Number(v) * 10) / 10).toFixed(1); }
  function exportStatsCsv() {
    const vd = viewData();
    const period = getPeriod(ui.period, vd);
    if (!period.ok) { showToast(T('period.invalid.' + (period.reason || 'badPeriod'))); return; }
    const m = getMetrics(vd, period, {});
    if (!m.hasData) { showToast(T('data.exportEmpty')); return; }
    const c = conv(), now = nowMs();
    const weekly = C.buildWeeklyStats(vd.readings, period, metricOpts(vd, { nowMs: now, timeline: vd.timeline, convention: c }));
    const mode = vd.isSample ? 'sample_fictional' : 'real';
    const heads = ['mode', 'scope', 'period_label', 'week', 'from', 'to', 'in_range_pct', 'below_range_pct', 'above_range_pct', 'very_low_pct', 'very_high_pct', 'mean_mgdl', 'sd_mgdl', 'cv_pct', 'min_mgdl', 'max_mgdl', 'readings', 'cgm_readings', 'coverage_pct', 'expected_interval_min', 'profiles'];
    const lines = [heads.join(',')];
    const pname = vd.profiles.map((p) => profileName(p)).join(' | ');
    const hasT = m.hasTime && m.hasRange;
    lines.push([mode, 'summary', periodLabel(period), '', period.startDate, period.endDate, hasT ? n1(m.inRangePct) : '', hasT ? n1(m.belowPct) : '', hasT ? n1(m.abovePct) : '', hasT ? n1(m.pcts.veryLow) : '', hasT ? n1(m.pcts.veryHigh) : '', n1(m.meanMgdl), n1(m.sdMgdl), n1(m.cvPct), n1(m.minMgdl), n1(m.maxMgdl), m.count, m.cgmCount, n1(m.coveragePct), m.expectedIntervalMin, pname].map(csvCell).join(','));
    weekly.forEach((w) => {
      const x = w.metrics, t = x.hasTime && x.hasRange;
      lines.push([mode, 'week', '', w.week, C.ymdOfTs(w.startMs), C.ymdOfTs(w.endMs - 1), t ? n1(x.inRangePct) : '', t ? n1(x.belowPct) : '', t ? n1(x.abovePct) : '', t ? n1(x.pcts.veryLow) : '', t ? n1(x.pcts.veryHigh) : '', n1(x.meanMgdl), n1(x.sdMgdl), n1(x.cvPct), n1(x.minMgdl), n1(x.maxMgdl), x.count, x.cgmCount, n1(x.coveragePct), x.expectedIntervalMin, pname].map(csvCell).join(','));
    });
    const fname = `SokeriPregnant-${vd.isSample ? 'sample-' : ''}stats-${C.todayYMD()}.csv`;
    downloadFile(fname, '\uFEFF' + lines.join('\r\n') + '\r\n', 'text/csv;charset=utf-8');
    showToast(T('data.exportStatsDone'));
  }
  function buildBackupPayload() {
    const readings = realReadings();
    if (!readings.length) return null;
    const settings = clone(state.settings); delete settings.lockEnabled; delete settings.onboarded;
    return { app: C.APP_ID, schemaVersion: C.VERSION, exportedAt: new Date().toISOString(), generator: 'SokeriPregnant ' + APP_VERSION, settings, profiles: clone(state.profiles), readings: readings.map((r) => ({ id: r.id, ts: r.ts, mgdl: r.mgdl, source: r.source, ...(C.isFiniteNum(r.createdAt) ? { createdAt: r.createdAt } : {}) })), questions: state.questions || '' };
  }
  function exportRawJson() {
    const payload = buildBackupPayload();
    if (!payload) { showToast(T('data.exportEmpty')); return; }
    const fname = `SokeriPregnant-backup-${C.todayYMD()}.json`;
    downloadFile(fname, JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
    showToast(T('data.exportRawDone'));
  }

  /* ================= Password-protected JSON backup ================= */
  function showBackupExportError(msg) { const el = $('#backupExportErr'); if (el) { el.hidden = false; el.textContent = msg; } }
  function showBackupImportError(msg) { const el = $('#backupImportErr'); if (el) { el.hidden = false; el.textContent = msg; } }
  function openEncryptedExportDialog() {
    if (!ST.cryptoAvailable()) { showToast(T('backup.noCrypto')); return; }
    if (!buildBackupPayload()) { showToast(T('data.exportEmpty')); return; }
    backupExportBusy = false;
    openModal({
      title: T('data.encExport.title'), busy: () => backupExportBusy,
      html: `<p class="honest-note">${esc(T('data.encExport.note'))}</p>
        <form id="backupExportForm" data-form="backup-export" novalidate>
          <div class="field"><label for="backupPass">${esc(T('backup.password'))}</label><input id="backupPass" class="input" name="password" type="password" autocomplete="new-password" maxlength="256" required></div>
          <div class="field"><label for="backupPass2">${esc(T('backup.passwordConfirm'))}</label><input id="backupPass2" class="input" name="passwordConfirm" type="password" autocomplete="new-password" maxlength="256" required></div>
          <p class="form-error" id="backupExportErr" role="alert" hidden></p><p class="small muted" id="backupExportBusy" hidden>${esc(T('backup.encrypting'))}</p>
        </form>`,
      actions: `<button type="button" class="btn btn-secondary" data-action="modal-close">${esc(T('common.cancel'))}</button><button type="submit" form="backupExportForm" class="btn btn-primary" id="backupExportBtn">${esc(T('backup.exportBtn'))}</button>`,
      onMount: (dlg) => { const el = $('#backupPass', dlg); if (el) el.focus(); }
    });
  }
  async function submitEncryptedExport(form) {
    if (backupExportBusy) return;
    const errEl = $('#backupExportErr'); if (errEl) errEl.hidden = true;
    const pass = fe(form, 'password').value, confirm = fe(form, 'passwordConfirm').value;
    if (pass.length < 8) { showBackupExportError(T('backup.passwordShort')); fe(form, 'password').focus(); return; }
    if (pass !== confirm) { showBackupExportError(T('backup.passwordMismatch')); fe(form, 'passwordConfirm').focus(); return; }
    if (!ST.cryptoAvailable()) { showBackupExportError(T('backup.noCrypto')); return; }
    const payload = buildBackupPayload();
    if (!payload) { closeModal(true); showToast(T('data.exportEmpty')); return; }
    backupExportBusy = true;
    const btn = $('#backupExportBtn'); if (btn) btn.disabled = true;
    const busy = $('#backupExportBusy'); if (busy) busy.hidden = false;
    try {
      const enc = await ST.encryptBackup(payload, pass);
      const fname = `SokeriPregnant-backup-protected-${C.todayYMD()}.json`;
      downloadFile(fname, JSON.stringify(enc, null, 2), 'application/json;charset=utf-8');
      backupExportBusy = false;
      closeModal(true);
      showToast(T('data.encExport.done'));
    } catch (e) {
      backupExportBusy = false;
      if (btn) btn.disabled = false;
      if (busy) busy.hidden = true;
      showBackupExportError(e && e.message === 'NO_CRYPTO' ? T('backup.noCrypto') : T('backup.exportFailed'));
    }
  }
  function openEncryptedImportDialog(obj, fileName) {
    encryptedImport = { obj, fileName: fileName || 'backup.json', busy: false };
    openModal({
      title: T('backup.importTitle'), sub: T('csv.file', { name: encryptedImport.fileName }), busy: () => !!(encryptedImport && encryptedImport.busy),
      html: `<p class="wizard-note">${esc(T('backup.importNote'))}</p>
        <form id="encryptedImportForm" data-form="backup-import" novalidate>
          <div class="field"><label for="backupImportPass">${esc(T('backup.password'))}</label><input id="backupImportPass" class="input" name="password" type="password" autocomplete="current-password" maxlength="256" required></div>
          <p class="form-error" id="backupImportErr" role="alert" hidden></p><p class="small muted" id="backupImportBusy" hidden>${esc(T('backup.decrypting'))}</p>
        </form>`,
      actions: `<button type="button" class="btn btn-secondary" data-action="modal-close">${esc(T('common.cancel'))}</button><button type="submit" form="encryptedImportForm" class="btn btn-primary" id="backupImportBtn">${esc(T('backup.unlockBtn'))}</button>`,
      onMount: (dlg) => { const el = $('#backupImportPass', dlg); if (el) el.focus(); }
    });
  }
  async function submitEncryptedImport(form) {
    const job = encryptedImport; if (!job || job.busy) return;
    const errEl = $('#backupImportErr'); if (errEl) errEl.hidden = true;
    const pass = fe(form, 'password').value;
    if (!pass) { showBackupImportError(T('backup.passwordRequired')); fe(form, 'password').focus(); return; }
    if (!ST.cryptoAvailable()) { showBackupImportError(T('backup.noCrypto')); return; }
    job.busy = true;
    const btn = $('#backupImportBtn'); if (btn) btn.disabled = true;
    const busy = $('#backupImportBusy'); if (busy) busy.hidden = false;
    try {
      const payload = await ST.decryptBackup(job.obj, pass);
      const res = C.validateBackup(payload);
      if (!res.ok) {
        job.busy = false; if (btn) btn.disabled = false; if (busy) busy.hidden = true;
        showBackupImportError(T('backup.badContents'));
        return;
      }
      const fileName = job.fileName;
      encryptedImport = null;
      jsonImport = { backup: res.data, fileName, mode: 'merge', armed: false, busy: false };
      openJsonDialog();
    } catch (e) {
      job.busy = false; if (btn) btn.disabled = false; if (busy) busy.hidden = true;
      const code = e && (e.code || e.message);
      if (code === 'NO_CRYPTO') showBackupImportError(T('backup.noCrypto'));
      else if (code === 'CORRUPT_BACKUP') showBackupImportError(T('backup.corrupt'));
      else showBackupImportError(T('backup.wrongPassword'));
      const input = $('#backupImportPass'); if (input) { input.focus(); try { input.select(); } catch (e2) { /* ignore */ } }
    }
  }

  /* ================= JSON backup import ================= */
  async function handleJsonFile(file) {
    if (!file) return;
    if (file.size > 60 * 1024 * 1024) { showErrorDialog(T('data.json.invalidTitle'), [T('import.err.tooLarge')]); return; }
    let obj;
    try { obj = JSON.parse(await file.text()); }
    catch (e) { showErrorDialog(T('data.json.invalidTitle'), [T('import.err.json')]); return; }
    if (ST.isEncryptedBackup(obj)) { openEncryptedImportDialog(obj, file.name || 'backup.json'); return; }
    if (obj && typeof obj === 'object' && obj.format === 'encrypted-backup') { showErrorDialog(T('data.json.invalidTitle'), [T('import.err.encryptedBackup')]); return; }
    const res = C.validateBackup(obj);
    if (!res.ok) { showErrorDialog(T('data.json.invalidTitle'), res.errors.map((e) => T(e.key, e.params || {}))); return; }
    jsonImport = { backup: res.data, fileName: file.name || 'backup.json', mode: 'merge', armed: false, busy: false };
    openJsonDialog();
  }
  function jsonPreviewHtml() {
    const j = jsonImport, b = j.backup;
    const minTs = b.readings.length ? Math.min.apply(null, b.readings.map((r) => r.ts)) : null;
    const maxTs = b.readings.length ? Math.max.apply(null, b.readings.map((r) => r.ts)) : null;
    return `<div class="wizard-note">${esc(T('data.json.body'))}</div>
      <h3>${esc(T('data.json.previewTitle'))}</h3>
      <div class="json-preview-grid"><div class="json-stat"><strong>${esc(T('data.json.readings', { n: fNum(b.readings.length) }))}</strong><span>${minTs !== null ? esc(T('data.json.range', { from: fDate(C.ymdOfTs(minTs), 'medium'), to: fDate(C.ymdOfTs(maxTs), 'medium') })) : esc(T('data.json.noReadings'))}</span></div><div class="json-stat"><strong>${esc(T('data.json.profiles', { n: fNum(b.profiles.length) }))}</strong><span>${esc(b.profiles.map((p) => p.name).join(', ') || T('common.none'))}</span></div><div class="json-stat"><strong>${esc(T('data.json.mode'))}</strong><span>${esc(T('data.json.settings'))}</span></div></div>
      <fieldset><legend>${esc(T('data.json.mode'))}</legend>
        <label class="check-row"><input type="radio" name="jsonMode" value="merge" data-change="json-mode" ${j.mode === 'merge' ? 'checked' : ''}><span>${esc(T('data.json.merge'))}</span></label>
        <label class="check-row"><input type="radio" name="jsonMode" value="replace" data-change="json-mode" ${j.mode === 'replace' ? 'checked' : ''}><span>${esc(T('data.json.replace'))}</span></label>
      </fieldset>
      <p class="wizard-note" id="jsonModeNote">${esc(T(j.mode === 'merge' ? 'data.json.mergeNote' : 'data.json.replaceNote'))}</p>
      <p class="form-error" id="jsonReplaceConfirm" role="alert" ${j.armed ? '' : 'hidden'}>${esc(T('data.json.needReplaceConfirm'))}</p>
      ${state.lockEnabled ? `<p class="table-note">${esc(T('data.json.lockNote'))}</p>` : ''}
      <div class="form-actions"><button type="button" class="btn btn-primary" data-action="json-commit">${esc(T('data.json.commit'))}</button><button type="button" class="btn btn-secondary" data-action="modal-close">${esc(T('common.cancel'))}</button></div>`;
  }
  function openJsonDialog() {
    const j = jsonImport; if (!j) return;
    openModal({ title: T('data.json.title'), sub: T('csv.file', { name: j.fileName }), wide: true, html: '<div id="jsonImportBody"></div>', busy: () => !!(jsonImport && jsonImport.busy) });
    const body = $('#jsonImportBody'); if (body) body.innerHTML = jsonPreviewHtml();
  }
  async function commitJsonImport() {
    const j = jsonImport; if (!j || j.busy) return;
    if (j.mode === 'replace' && !j.armed) {
      j.armed = true; const el = $('#jsonReplaceConfirm'); if (el) el.hidden = false;
      return;
    }
    j.busy = true;
    const b = j.backup, mode = j.mode;
    let toastMsg = '';
    const dedupe = (arr) => { const seen = new Set(), out = []; arr.forEach((r) => { const k = r.ts + '|' + r.source; if (!seen.has(k)) { seen.add(k); out.push({ id: typeof r.id === 'string' && r.id ? r.id : uid('r'), ts: Math.round(r.ts), mgdl: r.mgdl, source: r.source, createdAt: C.isFiniteNum(r.createdAt) ? r.createdAt : nowMs() }); } }); return out; };
    if (mode === 'replace') {
      state.settings = C.normalizeSettings(Object.assign({}, b.settings, { onboarded: true }));
      state.profiles = clone(b.profiles);
      state.readings = dedupe(b.readings);
      state.questions = b.questions || '';
      toastMsg = T('data.json.doneReplace', { readings: fNum(state.readings.length), profiles: fNum(state.profiles.length) });
    } else {
      let added = 0, skipped = 0, newProfiles = 0;
      const existingKeys = new Set(state.readings.map((r) => r.ts + '|' + r.source));
      const existingIds = new Set(state.profiles.map((p) => p.id));
      b.readings.forEach((r) => { const k = r.ts + '|' + r.source; if (existingKeys.has(k)) skipped++; else { existingKeys.add(k); state.readings.push({ id: r.id || uid('r'), ts: r.ts, mgdl: r.mgdl, source: r.source, createdAt: C.isFiniteNum(r.createdAt) ? r.createdAt : nowMs() }); added++; } });
      b.profiles.forEach((p) => { if (!existingIds.has(p.id)) { existingIds.add(p.id); state.profiles.push(clone(p)); newProfiles++; } });
      state.readings.sort((a, b2) => a.ts - b2.ts);
      toastMsg = T('data.json.doneMerge', { added: fNum(added), skipped: fNum(skipped), profiles: fNum(newProfiles) });
    }
    await persist();
    if (mode === 'replace') { ui.period = { type: 'last30' }; ui.profileMode = 'auto'; ui.traceDate = null; }
    closeModal(true);
    applySettings();
    render({ focusMain: true });
    showToast(toastMsg);
  }
  /* ================= Events ================= */
  function fe(form, name) { return form.elements.namedItem(name); }
  let questionsTimer = null;
  function focusDateAfterChange(date) {
    if (!C.isValidYMD(date)) return;
    const today = C.todayYMD();
    if (date > today) date = today;
    ui.traceDate = date; ui.pointKey = null;
    render({ focusKey: 'traceDate' });
  }
  async function deleteProfile(id) {
    const p = state.profiles.find((x) => x.id === id); if (!p) return;
    const ok = await confirmDialog({ title: T('common.delete'), body: T('profile.deleteConfirm', { name: profileName(p) }), confirmLabel: T('common.delete'), danger: true });
    if (!ok) return;
    state.profiles = state.profiles.filter((x) => x.id !== id);
    if (ui.profileMode === id) ui.profileMode = 'auto';
    await persist();
    render({});
    showToast(T('profile.deleted'));
  }
  async function applyImmediateSetting(el) {
    const key = el.dataset.setting; if (!key) return;
    let val = el.type === 'checkbox' ? el.checked : el.value;
    if (key === 'language') { if (!I.isLang(val)) return; }
    if (key === 'unit' && val !== 'mg/dL' && val !== 'mmol/L') return;
    if (key === 'theme' && ['auto', 'light', 'dark'].indexOf(val) < 0) return;
    state.settings[key] = val;
    applySettings();
    persist();
    render({ focusKey: el.id || undefined });
  }
  async function submitDisplaySettings(form) {
    const err = $('#displayErr'); err.hidden = true;
    const val = String(fe(form, 'emergencyNumber').value || '').trim();
    if (!/^[0-9+() -]{1,20}$/.test(val)) { err.textContent = T('settings.emergencyInvalid'); err.hidden = false; fe(form, 'emergencyNumber').focus(); return; }
    state.settings.emergencyNumber = val;
    await persist();
    render({ focusKey: 'setEmergency' });
    showToast(T('settings.displaySaved'));
  }
  async function submitTimeline(form) {
    const err = $('#timelineErr'); err.hidden = true;
    const mode = fe(form, 'mode').value === 'pregnant' ? 'pregnant' : 'planning';
    const methodEl = form.querySelector('input[name="method"]:checked');
    const method = methodEl && methodEl.value === 'lmp' ? 'lmp' : 'edd';
    const datingDate = fe(form, 'datingDate') ? fe(form, 'datingDate').value : '';
    const deliveryDate = fe(form, 'deliveryDate').value || '';
    const showErr = (key) => { err.textContent = T(key); err.hidden = false; err.scrollIntoView({ block: 'nearest' }); };
    if (mode === 'pregnant') {
      if (!datingDate) { showErr('timeline.err.datingMissing'); return; }
      if (!C.isValidYMD(datingDate)) { showErr('timeline.err.dateInvalid'); return; }
    }
    if (deliveryDate && !C.isValidYMD(deliveryDate)) { showErr('timeline.err.dateInvalid'); return; }
    const tl = { mode, method, datingDate: mode === 'pregnant' ? datingDate : '', deliveryDate };
    const dating = C.getDating(tl);
    if (dating && deliveryDate && deliveryDate < dating.lmp) { showErr('timeline.err.deliveryBeforeLmp'); return; }
    state.settings.timeline = tl;
    await persist();
    render({ focusKey: 'tlMode' });
    showToast(T('timeline.saved'));
  }
  async function submitConvention(form) {
    const err = $('#convErr'); err.hidden = true;
    const first = fe(form, 'firstEnd').value.trim(), second = fe(form, 'secondEnd').value.trim();
    const code = C.validateTrimesterConvention(first, second);
    if (code) { err.textContent = T('convention.err.' + code.replace('convention.', '')); err.hidden = false; err.scrollIntoView({ block: 'nearest' }); return; }
    state.settings.trimesterFirstEnd = first; state.settings.trimesterSecondEnd = second;
    await persist();
    render({ focusKey: 'convFirst' });
    showToast(T('common.saved'));
  }
  async function submitAnalysis(form) {
    const err = $('#analysisErr'); err.hidden = true;
    const start = fe(form, 'overnightStart').value, end = fe(form, 'overnightEnd').value;
    const gap = Number(fe(form, 'gapLimit').value), warn = Number(fe(form, 'coverageWarn').value);
    const fail = () => { err.textContent = T('settings.analysisInvalid'); err.hidden = false; err.scrollIntoView({ block: 'nearest' }); };
    if (!C.validTimeHM(start) || !C.validTimeHM(end) || start === end) { fail(); return; }
    if (!Number.isFinite(gap) || gap < 5 || gap > 180 || !Number.isFinite(warn) || warn < 0 || warn > 100) { fail(); return; }
    state.settings.overnightStart = start; state.settings.overnightEnd = end;
    state.settings.gapLimit = Math.round(gap); state.settings.coverageWarn = Math.round(warn);
    state.settings.splitOvernight = !!fe(form, 'splitOvernight').checked;
    state.settings.includeManual = fe(form, 'dataMode').value === 'all';
    const iv = fe(form, 'cgmInterval').value;
    state.settings.cgmInterval = iv === 'auto' ? 'auto' : ([1, 5, 15].indexOf(Number(iv)) >= 0 ? Number(iv) : 'auto');
    await persist();
    render({ focusKey: 'anStart' });
    showToast(T('settings.analysisSaved'));
  }

  function handleCsvMappingChange(el) {
    const w = wizard; if (!w || w.stage !== 'map' || !w.analysis || !w.mapping) return;
    const m = w.mapping, t = el.dataset.change, v = el.value;
    if (t === 'csv-layout') {
      m.single = v !== 'separate';
      if (m.single) { if (!(m.timeCol >= 0)) m.timeCol = m.dateCol >= 0 ? m.dateCol : (m.clockCol >= 0 ? m.clockCol : 0); }
      else { if (!(m.dateCol >= 0)) m.dateCol = m.timeCol >= 0 ? m.timeCol : 0; if (!(m.clockCol >= 0)) m.clockCol = Math.min(1, Math.max(0, w.analysis.headers.length - 1)); }
    } else if (t === 'csv-timecol') m.timeCol = Number(v);
    else if (t === 'csv-datecol') m.dateCol = Number(v);
    else if (t === 'csv-clockcol') m.clockCol = Number(v);
    else if (t === 'csv-glucosecol') m.glucoseCol = Number(v);
    else if (t === 'csv-unit') m.unit = v === 'mmol/L' ? 'mmol/L' : 'mg/dL';
    else if (t === 'csv-format') m.format = v;
    else if (t === 'csv-timezone') m.timezone = v === 'utc' ? 'utc' : 'local';
    else if (t === 'csv-filtercol') { m.filterCol = Number(v); if (m.filterCol < 0) m.filterValue = ''; }
    w.focusId = el.id; w.error = null;
    renderCsvWizard();
  }
  function csvFormatNote() { /* placeholder kept for clarity; mapping preview updates live */ }

  document.addEventListener('click', (ev) => {
    const a = ev.target.closest('[data-action]');
    if (a && !a.disabled) {
      const act = a.dataset.action;
      const go = (fn) => { try { const r = fn(); if (r && r.catch) r.catch((e) => { if (root.console) console.error(e); }); } catch (e) { if (root.console) console.error(e); } };
      switch (act) {
        case 'go-home': navigate('home'); break;
        case 'toggle-nav': if (document.body.classList.contains('nav-open')) closeNav(true); else openNav(); break;
        case 'close-nav': closeNav(true); break;
        case 'toggle-privacy': ev.preventDefault(); go(togglePrivacy); break;
        case 'banner-dismiss': storageBanner = null; render({}); break;
        case 'gate-urgent': openUrgentOverlay(); break;
        case 'gate-lang': go(async () => { const next = a.dataset.lang; if (!I.isLang(next)) return; gateLang = next; if (gateMode === 'onboard') { state.settings.language = gateLang; } applySettings(); renderGate(); if (gateMode === 'onboard') await persist(); }); break;
        case 'onboard-accept': go(acceptOnboarding); break;
        case 'lock-reset': go(lockReset); break;
        case 'modal-close': closeModal(); break;
        case 'modal-cancel': closeModal(); break;
        case 'confirm-yes': resolveConfirm(true); break;
        case 'confirm-no': resolveConfirm(false); break;
        case 'profile-new': openProfileDialog(null); break;
        case 'profile-edit': openProfileDialog(a.dataset.id); break;
        case 'profile-delete': go(() => deleteProfile(a.dataset.id)); break;
        case 'goto-timeline': navigate('settings'); { const el = $('#settings-timeline'); if (el) el.scrollIntoView({ block: 'start' }); const tf = $('#tlMode'); if (tf) tf.focus(); } break;
        case 'goto-settings-emergency': navigate('settings'); { const el = $('#settings-display'); if (el) el.scrollIntoView({ block: 'start' }); const ef = $('#setEmergency'); if (ef) ef.focus(); } break;
        case 'period-default': ui.period = { type: 'last30' }; render({}); break;
        case 'trace-prev': focusDateAfterChange(C.addDaysYMD(ui.traceDate, -1)); break;
        case 'trace-next': focusDateAfterChange(C.addDaysYMD(ui.traceDate, 1)); break;
        case 'trace-today': focusDateAfterChange(C.todayYMD()); break;
        case 'trace-latest': ui.traceDate = defaultTraceDate(viewData()); ui.pointKey = null; render({ focusKey: 'traceDate' }); break;
        case 'open-day': ui.traceDate = a.dataset.date; ui.pointKey = null; navigate('trace', { date: a.dataset.date }); break;
        case 'cal-prev': { const ym = ui.calendarYM; const d = new Date(ym.year, ym.month - 1, 1); ui.calendarYM = { year: d.getFullYear(), month: d.getMonth() }; render({}); break; }
        case 'cal-next': { const ym = ui.calendarYM; const d = new Date(ym.year, ym.month + 1, 1); ui.calendarYM = { year: d.getFullYear(), month: d.getMonth() }; render({}); break; }
        case 'cal-today': { const d = new Date(); ui.calendarYM = { year: d.getFullYear(), month: d.getMonth() }; render({}); break; }
        case 'print-summary': clearTimeout(questionsTimer); questionsTimer = null; persist(); try { window.print(); } catch (e) { /* ignore */ } break;
        case 'export-stats': exportStatsCsv(); break;
        case 'export-raw': exportRawJson(); break;
        case 'export-encrypted': openEncryptedExportDialog(); break;
        case 'json-choose': { if (viewData().isSample) { showToast(T('data.sampleBlocksAdd')); break; } const jf = $('#jsonFile'); if (jf) jf.click(); break; }
        case 'json-commit': go(commitJsonImport); break;
        case 'delete-all': go(() => twoStepWipe('data.dangerTitle', 'data.deleteAllConfirm1', 'data.deleteAllConfirm2')); break;
        case 'reset-all': go(() => twoStepWipe('settings.resetTitle', 'settings.resetBody', 'data.deleteAllConfirm2')); break;
        case 'manual-now': { const mt = $('#manualTime'); if (mt) { mt.value = datetimeLocalValue(nowMs()); mt.max = datetimeLocalValue(nowMs()); mt.focus(); } break; }
        case 'reading-edit': openReadingEditDialog(a.dataset.id); break;
        case 'reading-delete': go(() => deleteReading(a.dataset.id)); break;
        case 'entries-more': ui.entriesLimit += 100; render({ focusKey: 'entryFilter' }); break;
        case 'csv-import': ev.preventDefault(); go(commitCsvImport); break;
        case 'sample-load-confirm': go(confirmLoadSample); break;
        case 'sample-remove': go(removeSample); break;
        case 'lock-enable-open': openEnableLockDialog(); break;
        case 'lock-disable-open': openDisableLockDialog(); break;
        case 'lock-change-open': openChangeLockDialog(); break;
        case 'lock-now': go(lockApp); break;
        case 'goto-add-reading': navigate('data'); { const mv = $('#manualValue'); if (mv) { mv.scrollIntoView({ block: 'center' }); mv.focus(); } } break;
        default: break;
      }
      return;
    }
    const nav = ev.target.closest('[data-nav]');
    if (nav) { ev.preventDefault(); navigate(nav.dataset.nav); return; }
    const pt = ev.target.closest('.pt');
    if (pt && pt.closest('#traceChart') && Date.now() - lastSwipeAt > 350) { ev.preventDefault(); showPointDetail(pt.getAttribute('data-pt')); }
  });

  document.addEventListener('change', (ev) => {
    const el = ev.target;
    const t = el.dataset ? el.dataset.change : null;
    if (!t) return;
    const vd = viewData();
    switch (t) {
      case 'period-type': setPeriodType(el.value, vd); render({ focusKey: 'periodType' }); break;
      case 'period-week': ui.period = Object.assign({}, ui.period, { week: C.clamp(Number(el.value) || 0, 0, 42) }); render({ focusKey: 'periodWeek' }); break;
      case 'period-trimester': ui.period = Object.assign({}, ui.period, { trimester: [1, 2, 3].indexOf(Number(el.value)) >= 0 ? Number(el.value) : 1 }); render({ focusKey: 'periodTrimester' }); break;
      case 'period-start': ui.period = Object.assign({}, ui.period, { startDate: el.value }); render({ focusKey: 'periodStart' }); break;
      case 'period-end': ui.period = Object.assign({}, ui.period, { endDate: el.value }); render({ focusKey: 'periodEnd' }); break;
      case 'profile-mode': ui.profileMode = el.value !== 'auto' && vd.profiles.some((p) => p.id === el.value) ? el.value : 'auto'; render({ focusKey: 'profileMode' }); break;
      case 'trace-date': focusDateAfterChange(el.value); break;
      case 'compare-a': ui.compareA = C.COMPARE_PERIODS.indexOf(el.value) >= 0 ? el.value : 'last7'; render({ focusKey: 'compareA' }); break;
      case 'compare-b': ui.compareB = C.COMPARE_PERIODS.indexOf(el.value) >= 0 ? el.value : 'prev7'; render({ focusKey: 'compareB' }); break;
      case 'entry-filter': ui.entryFilter = ['all', 'cgm', 'manual'].indexOf(el.value) >= 0 ? el.value : 'all'; ui.entriesLimit = 60; render({ focusKey: 'entryFilter' }); break;
      case 'setting-immediate': applyImmediateSetting(el); break;
      case 'timeline-mode': { const df = $('#datingFields'); if (df) df.hidden = el.value !== 'pregnant'; break; }
      case 'timeline-method': { const lab = $('#tlDatingLabel'); if (lab) lab.textContent = T(el.value === 'lmp' ? 'timeline.datingDate.lmp' : 'timeline.datingDate.edd'); break; }
      case 'autolock': state.settings.autoLockMinutes = Number(el.value) || 0; persist(); render({ focusKey: 'autoLock' }); showToast(T('settings.lockAutoSaved')); break;
      case 'json-mode': if (jsonImport) { jsonImport.mode = el.value === 'replace' ? 'replace' : 'merge'; jsonImport.armed = false; const note = $('#jsonModeNote'); if (note) note.textContent = T(jsonImport.mode === 'replace' ? 'data.json.replaceNote' : 'data.json.mergeNote'); const rc = $('#jsonReplaceConfirm'); if (rc) rc.hidden = true; } break;
      case 'csv-file': { const f = el.files && el.files[0]; if (f) { el.value = ''; startCsvWizard(f); } break; }
      case 'json-file': { const f = el.files && el.files[0]; if (f) { el.value = ''; handleJsonFile(f); } break; }
      case 'csv-layout': case 'csv-timecol': case 'csv-datecol': case 'csv-clockcol': case 'csv-glucosecol': case 'csv-unit': case 'csv-format': case 'csv-timezone': case 'csv-filtercol': handleCsvMappingChange(el); break;
      default: break;
    }
  });

  document.addEventListener('input', (ev) => {
    const el = ev.target, t = el.dataset ? el.dataset.input : null;
    if (!t) return;
    if (t === 'csv-filter-value') {
      if (wizard && wizard.mapping) { wizard.mapping.filterValue = el.value; const p = $('#csvPreview'); if (p) p.innerHTML = csvPreviewHtml(); }
    } else if (t === 'questions') {
      state.questions = String(el.value || '').slice(0, 3000);
      const box = $('#printQuestions');
      if (box) { const q = state.questions.trim(); box.textContent = q || T('summary.noQuestions'); box.classList.toggle('is-empty', !q); }
      clearTimeout(questionsTimer);
      questionsTimer = setTimeout(() => { persist(); }, 500);
    }
  });

  document.addEventListener('focusout', (ev) => {
    if (ev.target && ev.target.id === 'questionsBox') {
      clearTimeout(questionsTimer); questionsTimer = null;
      persist();
    }
  });

  document.addEventListener('submit', (ev) => {
    const form = ev.target.closest('form[data-form]');
    if (!form) return;
    ev.preventDefault();
    const which = form.getAttribute('data-form');
    const go = (fn) => { try { const r = fn(); if (r && r.catch) r.catch(() => {}); } catch (e) { /* ignore */ } };
    switch (which) {
      case 'unlock': go(() => handleUnlockSubmit(form)); break;
      case 'manual-add': go(() => submitManualAdd(form)); break;
      case 'reading-edit': go(() => submitReadingEdit(form)); break;
      case 'profile-save': go(() => saveProfileFromForm(form)); break;
      case 'display-settings': go(() => submitDisplaySettings(form)); break;
      case 'timeline': go(() => submitTimeline(form)); break;
      case 'convention': go(() => submitConvention(form)); break;
      case 'analysis': go(() => submitAnalysis(form)); break;
      case 'lock-enable': go(() => submitEnableLock(form)); break;
      case 'lock-disable': go(() => submitDisableLock(form)); break;
      case 'lock-change': go(() => submitChangeLock(form)); break;
      case 'backup-export': go(() => submitEncryptedExport(form)); break;
      case 'backup-import': go(() => submitEncryptedImport(form)); break;
      default: break;
    }
  });

  document.addEventListener('keydown', (ev) => {
    markActivity();
    if (ev.key === 'Escape') {
      if (document.body.classList.contains('nav-open')) { closeNav(true); return; }
    }
    const t = ev.target;
    if (!t || !t.closest) return;
    const pt = t.closest('.pt');
    if (pt && pt.closest('#traceChart')) {
      if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); showPointDetail(pt.getAttribute('data-pt')); return; }
      if (ev.key === 'ArrowLeft' || ev.key === 'ArrowRight' || ev.key === 'Home' || ev.key === 'End') {
        if (ev.altKey || ev.ctrlKey || ev.metaKey) return;
        ev.preventDefault();
        const pts = $$('#traceChart .pt');
        const cur = Array.prototype.indexOf.call(pts, pt);
        let next = cur;
        if (ev.key === 'ArrowLeft') next = Math.max(0, cur - 1);
        else if (ev.key === 'ArrowRight') next = Math.min(pts.length - 1, cur + 1);
        else if (ev.key === 'Home') next = 0;
        else if (ev.key === 'End') next = pts.length - 1;
        if (next >= 0) focusTracePoint(next);
        return;
      }
    }
  });
  document.addEventListener('focusin', (ev) => {
    const pt = ev.target.closest ? ev.target.closest('.pt') : null;
    if (pt && pt.closest('#traceChart')) showPointDetail(pt.getAttribute('data-pt'));
  });
  document.addEventListener('touchstart', (ev) => {
    markActivity();
    if (ev.touches && ev.touches.length === 1 && ev.target.closest && ev.target.closest('#traceChart')) {
      const x = ev.touches[0].clientX;
      // Leave the outer 24 px to the operating system so edge gestures do not change days.
      if (x > 24 && x < window.innerWidth - 24) swipe = { x: x, y: ev.touches[0].clientY };
      else swipe = null;
    } else swipe = null;
  }, { passive: true });
  document.addEventListener('touchend', (ev) => {
    if (!swipe || !ev.changedTouches || !ev.changedTouches.length) return;
    const dx = ev.changedTouches[0].clientX - swipe.x, dy = ev.changedTouches[0].clientY - swipe.y;
    swipe = null;
    if (Math.abs(dx) < 60 || Math.abs(dy) > 60) return;
    lastSwipeAt = Date.now();
    const next = C.addDaysYMD(ui.traceDate, dx < 0 ? 1 : -1);
    if (next <= C.todayYMD()) { ui.traceDate = next; ui.pointKey = null; render({}); }
  }, { passive: true });
  document.addEventListener('pointerdown', markActivity, { passive: true });
  function beginAway() {
    if (lastHiddenAt) return;
    lastHiddenAt = Date.now();
    if (!gateMode) showPrivacyShield();
  }
  function endAway() {
    if (document.hidden) return;
    const away = lastHiddenAt ? Date.now() - lastHiddenAt : 0;
    lastHiddenAt = null;
    if (gateMode) { hidePrivacyShield(); return; }
    if (state.lockEnabled && keyInfo && Number(state.settings.autoLockMinutes) > 0 && away > Number(state.settings.autoLockMinutes) * 60000) {
      lockApp().then(hidePrivacyShield, hidePrivacyShield);
      return;
    }
    hidePrivacyShield();
    lastActivity = Date.now();
    const today = C.todayYMD();
    if (today !== lastDay) { lastDay = today; const dlg = $('#appModal'); if (!dlg || !dlg.open) render({}); }
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) beginAway(); else endAway(); });
  window.addEventListener('blur', beginAway);
  window.addEventListener('focus', endAway);
  window.addEventListener('popstate', () => {
    if (pendingHistoryBacks > 0) { pendingHistoryBacks -= 1; return; }
    if (!activeOverlay) return;
    if (activeOverlay.type === 'modal' && modalBusy && modalBusy()) {
      // Do not let Back cancel an import that is already saving.
      try { history.pushState({ sokeriOverlay: 'modal' }, ''); } catch (e) { /* ignore */ }
      return;
    }
    const type = activeOverlay.type;
    activeOverlay = null;
    if (type === 'nav') closeNav(false);
    else if (type === 'modal') closeModal(true);
  });
  setInterval(() => {
    if (gateMode) return;
    const today = C.todayYMD();
    if (today !== lastDay) { lastDay = today; const dlg = $('#appModal'); if (!dlg || !dlg.open) render({}); }
  }, 30000);
  window.addEventListener('online', () => { /* The app never needs the network. */ });
  window.addEventListener('offline', () => { /* The app never needs the network. */ });
  /* __APP_MORE__ */

  /* ================= boot ================= */
  async function boot() {
    try { storageMode = await ST.initStorage(); } catch (e) { storageMode = 'memory'; }
    registerServiceWorker();
    let loaded = null;
    try { loaded = await ST.loadRecord(); } catch (e) { loaded = null; }
    if (loaded && loaded.source) storageMode = loaded.source === 'indexeddb' ? 'indexeddb' : loaded.source;
    if (storageMode === 'memory') storageBanner = 'unavailable';
    applySettings();
    renderNav();
    const rec = loaded ? loaded.record : null;
    if (rec && ST.isEncryptedRecord(rec)) {
      storedEncryptedRecord = rec;
      showLockGate();
      return;
    }
    if (rec) {
      try {
        const parsed = stateFromPlainRecord(rec);
        state = parsed.state;
        storageBanner = null;
      } catch (e) {
        state = C.freshState();
        storageBanner = 'corrupt';
      }
    } else {
      state = C.freshState();
    }
    if (!state.settings.onboarded) { showOnboarding(); return; }
    exitGate();
    applySettings();
    render({ focusMain: false });
    startIdleWatch();
    registerServiceWorker();
  }
  let swRegistrationStarted = false;
  function registerServiceWorker() {
    if (swRegistrationStarted) return;
    swRegistrationStarted = true;
    try {
      if (!('serviceWorker' in navigator)) return;
      if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') return;
      const start = () => { navigator.serviceWorker.register('./sw.js').catch(() => {}); };
      // boot() is async, so the load event may already have fired before this runs.
      if (document.readyState === 'complete') start();
      else window.addEventListener('load', start, { once: true });
    } catch (e) { /* service worker is optional */ }
  }

  boot();
})();
