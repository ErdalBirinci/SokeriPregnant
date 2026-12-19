/* SokeriPregnant CSV core: pure parsing and mapping functions shared by the page and the Blob worker. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.Sokeri = root.Sokeri || {}; root.Sokeri.csvCore = factory(); }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function detectDelimiter(text) {
    const sample = String(text || '').slice(0, 64000);
    const lines = [];
    let cur = '', inQ = false;
    for (let i = 0; i < sample.length && lines.length < 40; i++) {
      const ch = sample[i];
      if (ch === '"') { if (inQ && sample[i + 1] === '"') { cur += '""'; i++; } else inQ = !inQ; cur += ch; continue; }
      if (!inQ && (ch === '\n' || ch === '\r')) {
        if (ch === '\r' && sample[i + 1] === '\n') i++;
        if (cur.trim() !== '') lines.push(cur);
        cur = ''; continue;
      }
      cur += ch;
    }
    if (cur.trim() !== '') lines.push(cur);
    const candidates = [',', ';', '\t'];
    let best = ',', bestScore = 0;
    for (const d of candidates) {
      const counts = [];
      for (const line of lines.slice(0, 20)) {
        let n = 0, q = false;
        for (let i = 0; i < line.length; i++) {
          const ch = line[i];
          if (ch === '"') { if (q && line[i + 1] === '"') i++; else q = !q; }
          else if (ch === d && !q) n++;
        }
        if (n > 0) counts.push(n);
      }
      if (!counts.length) continue;
      counts.sort((a, b) => a - b);
      const median = counts[Math.floor(counts.length / 2)];
      const score = median * 10 + Math.min(counts.length, 20);
      if (score > bestScore) { bestScore = score; best = d; }
    }
    return best;
  }

  async function parseCsvText(text, delimiter, onProgress) {
    const src = String(text || '');
    const d = delimiter || ',';
    const rows = [];
    let row = [], field = '', inQ = false;
    let i = src.charCodeAt(0) === 0xFEFF ? 1 : 0;
    const n = src.length;
    let nextYield = 4000;
    while (i < n) {
      const ch = src[i];
      if (inQ) {
        if (ch === '"') {
          if (src[i + 1] === '"') { field += '"'; i += 2; continue; }
          inQ = false; i++; continue;
        }
        field += ch; i++; continue;
      }
      if (ch === '"' && field === '') { inQ = true; i++; continue; }
      if (ch === d) { row.push(field); field = ''; i++; continue; }
      if (ch === '\n' || ch === '\r') {
        if (ch === '\r' && src[i + 1] === '\n') i++;
        row.push(field); rows.push(row); row = []; field = ''; i++;
        if (rows.length >= nextYield) {
          if (onProgress) onProgress(rows.length, i, n);
          await new Promise((resolve) => setTimeout(resolve, 0));
          nextYield += 4000;
        }
        continue;
      }
      field += ch; i++;
    }
    if (field !== '' || row.length > 0) { row.push(field); rows.push(row); }
    const cleaned = [];
    for (const r of rows) if (r.some((c) => String(c).trim() !== '')) cleaned.push(r);
    if (onProgress) onProgress(cleaned.length, n, n);
    return cleaned;
  }

  function normalizeHeaderLabel(h) {
    return String(h === undefined || h === null ? '' : h).replace(/^\uFEFF/, '').trim().toLowerCase().replace(/\s+/g, ' ');
  }

  function findHeaderInfo(records) {
    let bestIdx = -1, bestScore = 0;
    const limit = Math.min(records.length, 40);
    for (let i = 0; i < limit; i++) {
      const row = records[i] || [];
      if (row.length < 2) continue;
      let hits = 0;
      for (const cell of row) {
        const h = normalizeHeaderLabel(cell);
        if (!h) continue;
        if (/(timestamp|datetime|zeitstempel|marca temporal|horodatage|tijdstempel|date|datum|fecha|data|time|zeit|uhrzeit|hora|heure|ora|tijd|glucose|glukose|glucosa|glicose|glucosio|glyc|glukoz|glikoz|şeker|sensör|okuma|değer|reading|value|valor|valeur|valore|waarde|wert|sensor|event|ereignis|tipo de|type d|record type|aufzeichnungstyp|tarih|saat|zaman|isig)/.test(h)) hits++;
      }
      if (hits >= 2 && hits > bestScore) { bestScore = hits; bestIdx = i; }
    }
    if (bestIdx >= 0) {
      const rawHeaders = (records[bestIdx] || []).map((h) => String(h === undefined || h === null ? '' : h).replace(/^\uFEFF/, '').trim());
      const headers = rawHeaders.map((h, i) => h || ('Column ' + (i + 1)));
      return { headerRowIndex: bestIdx, headers, rawHeaders, dataStart: bestIdx + 1 };
    }
    const width = records[0] ? records[0].length : 0;
    const headers = [];
    for (let i = 0; i < width; i++) headers.push('Column ' + (i + 1));
    return { headerRowIndex: -1, headers, rawHeaders: headers.slice(), dataStart: 0 };
  }

  function isValidDateParts(y, m, d) {
    if (!(y >= 1900 && y <= 2200) || m < 1 || m > 12 || d < 1) return false;
    const dim = new Date(Date.UTC(y, m, 0)).getUTCDate();
    return d <= dim;
  }

  function parseTimestamp(raw, format, timezone) {
    const s = String(raw === undefined || raw === null ? '' : raw).trim().replace(/\s+/g, ' ');
    if (!s) return null;
    const tz = timezone === 'utc' ? 'utc' : 'local';
    const fmt = format || 'auto';
    const iso = /^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,6}))?)?\s*(Z|[+-]\d{2}:?\d{2})?$/i.exec(s);
    if (iso && (fmt === 'auto' || fmt === 'iso')) {
      const y = +iso[1], mo = +iso[2], d = +iso[3], h = +iso[4], mi = +iso[5], sec = iso[6] ? +iso[6] : 0;
      if (!isValidDateParts(y, mo, d) || h > 23 || mi > 59 || sec > 59) return null;
      let ms = Date.UTC(y, mo - 1, d, h, mi, sec);
      if (iso[8]) {
        if (iso[8].toUpperCase() === 'Z') ms -= 0;
        else {
          const off = iso[8].replace(':', '');
          const sign = off[0] === '-' ? -1 : 1;
          const oh = +off.slice(1, 3), om = +off.slice(3, 5);
          if (oh > 14 || om > 59) return null;
          ms -= sign * (oh * 60 + om) * 60000;
        }
      } else if (tz === 'local') {
        const dt = new Date(y, mo - 1, d, h, mi, sec, 0);
        return dt.getTime();
      }
      return ms;
    }
    if (fmt === 'iso') return null;

    let re, map;
    if (fmt === 'ymd' || fmt === 'ymd_12' || fmt === 'auto') {
      re = /^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})[ T]+(\d{1,2}):(\d{2})(?::(\d{2}))?(?:\.\d+)?\s*(AM|PM|am|pm)?$/;
      map = { y: 1, mo: 2, d: 3, h: 4, mi: 5, sec: 6, ap: 7, mode: 'ymd' };
      let m = re.exec(s);
      if (m) {
        const hasAp = !!m[7];
        if ((fmt === 'ymd' && hasAp) || (fmt === 'ymd_12' && !hasAp)) return null;
        const r = buildTimestamp(m, map, hasAp, tz);
        if (r !== null || fmt !== 'auto') return r;
      }
    }
    if (fmt === 'dmy' || fmt === 'dmy_dot' || fmt === 'dmy_12' || fmt === 'auto') {
      const sep = fmt === 'dmy_dot' ? '\\.' : (fmt === 'dmy' || fmt === 'dmy_12' ? '[-/]' : '[-/.]');
      re = new RegExp('^(\\d{1,2})' + sep + '(\\d{1,2})' + sep + '(\\d{2,4})[ T]+(\\d{1,2}):(\\d{2})(?::(\\d{2}))?(?:\\.\\d+)?\\s*(AM|PM|am|pm)?$');
      const m = re.exec(s);
      if (m) {
        const hasAp = !!m[7];
        if ((fmt === 'dmy_12' && !hasAp) || (fmt === 'dmy_dot' && hasAp)) return null;
        const r = buildTimestamp(m, { d: 1, mo: 2, y: 3, h: 4, mi: 5, sec: 6, ap: 7, mode: 'dmy' }, hasAp, tz);
        if (r !== null || fmt !== 'auto') return r;
      }
    }
    if (fmt === 'mdy' || fmt === 'mdy_12' || fmt === 'auto') {
      const sep = fmt === 'mdy' || fmt === 'mdy_12' ? '[-/]' : '[-/.]';
      re = new RegExp('^(\\d{1,2})' + sep + '(\\d{1,2})' + sep + '(\\d{2,4})[ T]+(\\d{1,2}):(\\d{2})(?::(\\d{2}))?(?:\\.\\d+)?\\s*(AM|PM|am|pm)?$');
      const m = re.exec(s);
      if (m) {
        const hasAp = !!m[7];
        if (fmt === 'mdy_12' && !hasAp) return null;
        const r = buildTimestamp(m, { mo: 1, d: 2, y: 3, h: 4, mi: 5, sec: 6, ap: 7, mode: 'mdy' }, hasAp, tz);
        if (r !== null || fmt !== 'auto') return r;
      }
    }
    return null;
  }

  function buildTimestamp(m, map, hasAp, tz) {
    const yRaw = +m[map.y], mo = +m[map.mo], d = +m[map.d];
    const y = String(m[map.y]).length <= 2 ? (yRaw < 70 ? 2000 + yRaw : 1900 + yRaw) : yRaw;
    let h = +m[map.h];
    const mi = +m[map.mi], sec = m[map.sec] ? +m[map.sec] : 0;
    if (hasAp) {
      const ap = String(m[map.ap]).toUpperCase();
      if (h < 1 || h > 12) return null;
      if (ap === 'AM') h = h === 12 ? 0 : h;
      else h = h === 12 ? 12 : h + 12;
    } else if (h > 23) return null;
    if (!isValidDateParts(y, mo, d) || mi > 59 || sec > 59) return null;
    return tz === 'utc' ? Date.UTC(y, mo - 1, d, h, mi, sec) : new Date(y, mo - 1, d, h, mi, sec, 0).getTime();
  }

  function detectDateFormat(samples, layout, delimiter) {
    const vals = (samples || []).map((s) => String(s === undefined || s === null ? '' : s).trim()).filter(Boolean).slice(0, 60);
    if (!vals.length) return 'auto';
    const hasAp = vals.filter((s) => /\b(AM|PM|am|pm)\b/.test(s)).length >= vals.length * 0.6;
    const isoCount = vals.filter((s) => /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}/.test(s)).length;
    if (isoCount >= vals.length * 0.6) return 'iso';
    const ymdCount = vals.filter((s) => /^\d{4}[\/.\-]\d{1,2}[\/.\-]\d{1,2}[ T]+\d{1,2}:\d{2}/.test(s)).length;
    if (ymdCount >= vals.length * 0.6) return hasAp ? 'ymd_12' : 'ymd';
    let firstGt12 = false, secondGt12 = false, dot = 0, slash = 0, dash = 0;
    for (const s of vals) {
      const m = /^(\d{1,2})([\/.\-])(\d{1,2})\2(\d{2,4})/.exec(s);
      if (!m) continue;
      if (+m[1] > 12) firstGt12 = true;
      if (+m[3] > 12) secondGt12 = true;
      if (m[2] === '.') dot++; else if (m[2] === '/') slash++; else dash++;
    }
    if (hasAp) {
      if (firstGt12 && !secondGt12) return 'dmy_12';
      if (secondGt12 && !firstGt12) return 'mdy_12';
      return (layout === 'libre' && firstGt12) ? 'dmy_12' : 'mdy_12';
    }
    if (firstGt12 && !secondGt12) return dot ? 'dmy_dot' : 'dmy';
    if (secondGt12 && !firstGt12) return 'mdy';
    if (dot > slash && dot > dash) return 'dmy_dot';
    if (layout === 'carelink') return (delimiter === ';' && !hasAp) ? 'dmy' : 'mdy';
    if (layout === 'libre') return 'dmy';
    return slash > dash ? 'mdy' : 'dmy';
  }

  function parseGlucose(raw, unit) {
    const s = String(raw === undefined || raw === null ? '' : raw).trim().replace(/\s+/g, '');
    if (s === '') return { status: 'empty' };
    if (!/^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(s)) return { status: 'invalid' };
    const num = Number(s.replace(',', '.'));
    if (!Number.isFinite(num)) return { status: 'invalid' };
    const mgdl = unit === 'mmol/L' ? num * 18.016 : num;
    if (mgdl < 20 || mgdl > 600) return { status: 'outOfRange' };
    return { status: 'ok', mgdl };
  }

  function detectCsvLayout(records, delimiter) {
    const info = findHeaderInfo(records || []);
    const raw = info.rawHeaders.map(normalizeHeaderLabel);
    const look = (test) => raw.findIndex(test);
    const lookAll = (test) => { const out = []; raw.forEach((h, i) => { if (test(h)) out.push(i); }); return out; };
    const dataRows = (records || []).slice(info.dataStart);
    const cell = (row, i) => i >= 0 && row && row[i] !== undefined ? String(row[i]) : '';

    const tsCol = look((h) => /timestamp|datetime|zeitstempel|marca temporal|sello de tiempo|horodatage|tijdstempel|fecha y hora|datum uhrzeit/.test(h) || h === 'date time' || h === 'date/time' || h === 'datum zeit' || h === 'data ora' || h === 'tarih saat' || h === 'tarih-zaman' || h.indexOf('zaman damgas') >= 0);
    const dateCol = look((h) => h === 'date' || h === 'device date' || h === 'reading date' || h === 'datum' || h === 'gerätedatum' || h === 'messdatum' || h === 'fecha' || h === 'fecha de lectura' || h === 'fecha del dispositivo' || h === 'data' || h === 'tarih' || h === 'ölçüm tarihi');
    const clockCol = look((h) => h === 'time' || h === 'device time' || h === 'reading time' || h === 'uhrzeit' || h === 'zeit' || h === 'hora' || h === 'hora de lectura' || h === 'hora del dispositivo' || h === 'heure' || h === 'ora' || h === 'tijd' || h === 'saat' || h === 'zaman' || h === 'ölçüm saati');
    const eventCol = look((h) => /^(event type|record type|event|ereignisart|ereignistyp|aufzeichnungstyp|tipo de evento|tipo de registro|type d['’]événement|type d['’]enregistrement|tipo di evento|tipo di registrazione|gebeurtenistype|registratietype)$/.test(h));
    const glucoseCols = lookAll((h) => /glucose|glukose|glucosa|glicose|glucosio|glyc|glukoz|glikoz|şeker|sensör|okuma|\b(value|sg|cgm|gl|reading)\b/.test(h));

    function unitFromHeader(idx) {
      const h = raw[idx] || '';
      if (h.indexOf('mmol') >= 0) return 'mmol/L';
      if (h.indexOf('mg/dl') >= 0 || h.indexOf('mg / dl') >= 0 || h.indexOf('mgdl') >= 0) return 'mg/dL';
      return null;
    }
    function guessUnit(idx) {
      const fromHeader = unitFromHeader(idx);
      if (fromHeader) return fromHeader;
      const vals = [];
      for (let i = 0; i < Math.min(dataRows.length, 80); i++) {
        const p = parseGlucose(cell(dataRows[i], idx), 'mg/dL');
        if (p.status === 'ok') vals.push(p.mgdl);
      }
      vals.sort((a, b) => a - b);
      if (!vals.length) return 'mg/dL';
      return vals[Math.floor(vals.length / 2)] <= 35 ? 'mmol/L' : 'mg/dL';
    }

    let layout = 'generic', single = true, timeCol = tsCol, dCol = dateCol, cCol = clockCol, gCol = -1;
    let filterCol = -1, filterValue = '', timezone = 'local', format = 'auto', unit = 'mg/dL';
    const known = {};

    const historicCol = look((h) => /(hist[oó]r|historisch|historial|historique)/.test(h) && /(gluc|glyc|gluk|glic)/.test(h));
    const scanCol = look((h) => /(scan|escaneo|escaneada|escaneado)/.test(h) && /(gluc|glyc|gluk|glic)/.test(h));
    const sensorCol = look((h) => /sensor[ -]?(glucose|glukose|glucosa|glicose|glucosio)/.test(h) || /(glucosa|glucose|glukose|glucosio)[^]*sensor|valor del sensor/.test(h));
    const rateCol = /rate of change|änderungsgeschwindigkeit|velocidad de cambio|taux de variation|snelheid van verandering|velocità di variazione/;
    let valueCol = look((h) => /glucose value|glukosewert|valor de glucosa|valor de la glucosa|valeur de glucose|glucosewaarde|valore di glucosio|glucose reading/.test(h));
    if (valueCol < 0) valueCol = look((h) => /(glucose|glukose|glucosa|glicose|glucosio|glyc)/.test(h) && !rateCol.test(h));
    const clarityTsCol = look((h) => /timestamp|zeitstempel|marca temporal|horodatage|tijdstempel/.test(h));
    const clarityEventCol = look((h) => /^(event type|ereignisart|tipo de evento|type d['’]événement|tipo di evento|gebeurtenistype)$/.test(h));

    if (clarityTsCol >= 0 && clarityEventCol >= 0 && valueCol >= 0 && historicCol < 0 && scanCol < 0) {
      layout = 'dexcom'; known.dexcom = true;
      timeCol = clarityTsCol; dCol = -1; cCol = -1; single = true;
      gCol = valueCol;
      filterCol = clarityEventCol; filterValue = 'EGV';
      format = 'iso'; timezone = 'local';
      unit = guessUnit(gCol);
    } else if ((historicCol >= 0 || scanCol >= 0) && tsCol >= 0) {
      layout = 'libre'; known.libre = true;
      timeCol = tsCol; dCol = -1; cCol = -1; single = true;
      if (historicCol >= 0) { gCol = historicCol; filterValue = '0'; }
      else { gCol = scanCol; filterValue = '1'; }
      filterCol = eventCol >= 0 ? eventCol : -1;
      if (filterCol < 0) filterValue = '';
      unit = guessUnit(gCol);
      timezone = 'local';
      format = 'auto';
    } else if (sensorCol >= 0 && dateCol >= 0 && clockCol >= 0) {
      layout = 'carelink'; known.carelink = true;
      single = false; dCol = dateCol; cCol = clockCol; timeCol = -1; gCol = sensorCol;
      unit = guessUnit(gCol); timezone = 'local'; format = 'auto';
    } else if (sensorCol >= 0 && tsCol >= 0) {
      layout = 'carelink'; known.carelink = true;
      single = true; timeCol = tsCol; dCol = -1; cCol = -1; gCol = sensorCol;
      unit = guessUnit(gCol); timezone = 'local'; format = 'auto';
    } else {
      gCol = glucoseCols.length ? glucoseCols[0] : -1;
      if (gCol < 0) gCol = look((h) => h === 'value' || h === 'gl' || h === 'sg' || h === 'cgm' || h === 'reading');
      if (tsCol >= 0) { single = true; timeCol = tsCol; dCol = -1; cCol = -1; }
      else if (dateCol >= 0 && clockCol >= 0) { single = false; dCol = dateCol; cCol = clockCol; timeCol = -1; }
      else if (dateCol >= 0) { single = true; timeCol = dateCol; dCol = -1; cCol = -1; }
      else if (clockCol >= 0) { single = true; timeCol = clockCol; dCol = -1; cCol = -1; }
      else { single = true; timeCol = raw.length ? 0 : -1; dCol = -1; cCol = -1; }
      if (gCol < 0) gCol = Math.min(1, Math.max(0, raw.length - 1));
      unit = guessUnit(gCol);
      format = 'auto';
      if (eventCol >= 0 && raw[eventCol].indexOf('record type') >= 0) { filterCol = eventCol; filterValue = ''; }
    }

    // Sample timestamp strings for format detection.
    const samples = [];
    for (let i = 0; i < Math.min(dataRows.length, 80); i++) {
      const row = dataRows[i];
      const rawTime = single ? cell(row, timeCol) : (cell(row, dCol) + ' ' + cell(row, cCol)).trim();
      if (rawTime) samples.push(rawTime);
    }
    if (format === 'auto') format = detectDateFormat(samples, layout, delimiter);
    // If Libre/CareLink timestamps were detected as ISO, keep ISO (parse supports it).
    if (!format) format = 'auto';

    const mapping = {
      layout, single, timeCol: single ? timeCol : -1, dateCol: single ? -1 : dCol, clockCol: single ? -1 : cCol,
      glucoseCol: gCol, unit, format, timezone, filterCol, filterValue: filterValue || ''
    };
    return {
      ok: !!records && records.length > 0 && raw.length > 0,
      delimiter: delimiter || ',', headerRowIndex: info.headerRowIndex, headers: info.headers,
      previewRows: dataRows.slice(0, 12), totalDataRows: dataRows.length, mapping
    };
  }

  function mapCsvRow(row, mapping) {
    const m = mapping || {};
    if (m.filterCol >= 0 && m.filterValue !== undefined && String(m.filterValue).trim() !== '') {
      const v = String(row && row[m.filterCol] !== undefined && row[m.filterCol] !== null ? row[m.filterCol] : '').trim().toLowerCase();
      if (v !== String(m.filterValue).trim().toLowerCase()) return { status: 'ignored', reason: 'nonGlucoseRow' };
    }
    const rawGlucose = row && m.glucoseCol >= 0 ? row[m.glucoseCol] : '';
    const g = parseGlucose(rawGlucose, m.unit);
    if (g.status === 'empty') return { status: 'ignored', reason: 'emptyGlucose' };
    if (g.status === 'invalid') return { status: 'ignored', reason: 'nonNumericGlucose' };
    if (g.status === 'outOfRange') return { status: 'ignored', reason: 'outOfRange' };
    let rawTime;
    if (m.single) rawTime = row && m.timeCol >= 0 ? row[m.timeCol] : '';
    else rawTime = ((row && m.dateCol >= 0 ? row[m.dateCol] : '') || '') + ' ' + ((row && m.clockCol >= 0 ? row[m.clockCol] : '') || '');
    const ts = parseTimestamp(rawTime, m.format || 'auto', m.timezone || 'local');
    if (ts === null) return { status: 'ignored', reason: 'badTimestamp' };
    return { status: 'ok', ts, mgdl: g.mgdl };
  }

  // Deduplicate mapped readings by timestamp + source. existingKeys are strings like "1730000000000|cgm".
  function dedupeMappedRows(mappedRows, existingKeys) {
    const existing = new Set(existingKeys || []);
    const seen = new Set();
    const readings = [];
    let duplicates = 0;
    for (const r of mappedRows || []) {
      const source = r.source || 'cgm';
      const ts = Math.round(r.ts);
      const key = ts + '|' + source;
      if (existing.has(key) || seen.has(key)) { duplicates++; continue; }
      seen.add(key);
      readings.push({ ts: ts, mgdl: r.mgdl, source: source });
    }
    return { readings: readings, duplicates: duplicates };
  }

  return {
    detectDelimiter, parseCsvText, normalizeHeaderLabel, findHeaderInfo, isValidDateParts,
    parseTimestamp, buildTimestamp, detectDateFormat, parseGlucose, detectCsvLayout, mapCsvRow, dedupeMappedRows
  };
});
