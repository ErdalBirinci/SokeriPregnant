/* SokeriPregnant CSV worker client. The worker is built from a Blob URL using shared csv-core functions. */
(function (root) {
  'use strict';
  const core = root.Sokeri.csvCore;

  /* This function is serialized and run inside the Blob worker. It must not reference outer variables. */
  function csvWorkerMain() {
    'use strict';
    const jobs = new Map();
    let seq = 0;
    self.onmessage = async (event) => {
      const msg = event.data || {};
      try {
        if (msg.type === 'analyze') {
          let text = '';
          if (msg.file && typeof msg.file.text === 'function') text = await msg.file.text();
          else if (typeof msg.text === 'string') text = msg.text;
          else throw new Error('NO_FILE');
          const delimiter = detectDelimiter(text);
          const records = await parseCsvText(text, delimiter, (rows, parsed, total) => {
            self.postMessage({ type: 'analyzeProgress', id: msg.id, rows: rows, parsed: parsed, total: total });
          });
          const layout = detectCsvLayout(records, delimiter);
          const dataRows = records.slice(layout.headerRowIndex >= 0 ? layout.headerRowIndex + 1 : 0);
          const jobId = 'j' + (++seq);
          jobs.set(jobId, { rows: dataRows });
          // Keep memory bounded: only the newest few unfinished jobs are retained.
          if (jobs.size > 3) { const first = jobs.keys().next().value; jobs.delete(first); }
          self.postMessage({ type: 'analyzed', id: msg.id, jobId: jobId, result: layout });
        } else if (msg.type === 'map') {
          const job = jobs.get(msg.jobId);
          if (!job) throw new Error('JOB_EXPIRED');
          const mapping = msg.mapping || {};
          const rows = job.rows;
          const total = rows.length;
          const mapped = [];
          const reasons = { nonGlucoseRow: 0, emptyGlucose: 0, nonNumericGlucose: 0, outOfRange: 0, badTimestamp: 0 };
          for (let i = 0; i < total; i++) {
            const res = mapCsvRow(rows[i], mapping);
            if (res.status !== 'ok') {
              reasons[res.reason] = (reasons[res.reason] || 0) + 1;
            } else {
              mapped.push({ ts: Math.round(res.ts), mgdl: res.mgdl, source: 'cgm' });
            }
            if (i % 2000 === 1999 || i === total - 1) {
              self.postMessage({ type: 'mapProgress', id: msg.id, done: i + 1, total: total });
            }
          }
          const deduped = dedupeMappedRows(mapped, msg.existingKeys || []);
          jobs.delete(msg.jobId);
          self.postMessage({ type: 'mapped', id: msg.id, readings: deduped.readings, duplicates: deduped.duplicates, ignored: reasons, totalRows: total });
        } else if (msg.type === 'cancel') {
          jobs.delete(msg.jobId);
        }
      } catch (err) {
        self.postMessage({ type: 'error', id: msg.id || null, message: String(err && err.message || err) });
      }
    };
  }

  function buildWorkerSource() {
    // Include every helper used by the shared functions: the worker source is built only from these serialized functions.
    const fns = [core.detectDelimiter, core.parseCsvText, core.normalizeHeaderLabel, core.findHeaderInfo, core.isValidDateParts, core.parseTimestamp, core.buildTimestamp, core.detectDateFormat, core.parseGlucose, core.detectCsvLayout, core.mapCsvRow, core.dedupeMappedRows];
    return '"use strict";\n' + fns.map((f) => f.toString()).join('\n') + '\n(' + csvWorkerMain.toString() + ')();\n';
  }

  function CsvWorkerClient() {
    const blob = new Blob([buildWorkerSource()], { type: 'text/javascript' });
    this.url = URL.createObjectURL(blob);
    this.worker = new Worker(this.url);
    this.seq = 0;
    this.pending = new Map();
    this.worker.onmessage = (ev) => {
      const msg = ev.data || {};
      const p = this.pending.get(msg.id);
      if (!p) return;
      if (msg.type === 'analyzeProgress' || msg.type === 'mapProgress') {
        if (p.onProgress) { try { p.onProgress(msg); } catch (e) { /* ignore UI callback errors */ } }
        return;
      }
      this.pending.delete(msg.id);
      if (msg.type === 'error') { p.reject(new Error(msg.message || 'WORKER_ERROR')); return; }
      p.resolve(msg);
    };
    this.worker.onerror = () => {
      for (const p of this.pending.values()) p.reject(new Error('WORKER_CRASHED'));
      this.pending.clear();
    };
  }
  CsvWorkerClient.prototype.request = function (payload, transfer, onProgress) {
    const id = ++this.seq;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject, onProgress });
      try { this.worker.postMessage(Object.assign({ id: id }, payload), transfer || []); }
      catch (e) { this.pending.delete(id); reject(e); }
    });
  };
  CsvWorkerClient.prototype.analyze = function (file, onProgress) {
    return this.request({ type: 'analyze', file: file }, [], onProgress).then((msg) => ({ jobId: msg.jobId, result: msg.result }));
  };
  CsvWorkerClient.prototype.map = function (jobId, mapping, existingKeys, onProgress) {
    return this.request({ type: 'map', jobId: jobId, mapping: mapping, existingKeys: existingKeys }, [], onProgress);
  };
  CsvWorkerClient.prototype.cancel = function (jobId) {
    try { this.worker.postMessage({ type: 'cancel', jobId: jobId }); } catch (e) { /* ignore */ }
  };
  CsvWorkerClient.prototype.terminate = function () {
    for (const p of this.pending.values()) { try { p.reject(new Error('WORKER_TERMINATED')); } catch (e) { /* ignore */ } }
    this.pending.clear();
    try { this.worker.terminate(); } catch (e) { /* ignore */ }
    try { URL.revokeObjectURL(this.url); } catch (e) { /* ignore */ }
  };

  function createCsvWorker() {
    if (typeof Worker === 'undefined' || typeof Blob === 'undefined' || typeof URL === 'undefined' || !URL.createObjectURL) {
      throw new Error('NO_WORKER');
    }
    return new CsvWorkerClient();
  }

  root.Sokeri.csv = { createCsvWorker: createCsvWorker, buildWorkerSource: buildWorkerSource, CsvWorkerClient: CsvWorkerClient };
})(typeof globalThis !== 'undefined' ? globalThis : this);
