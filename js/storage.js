/* SokeriPregnant storage and encryption layer: IndexedDB with localStorage fallback; WebCrypto PBKDF2 + AES-GCM for app lock and password-protected backups. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.Sokeri = root.Sokeri || {}; root.Sokeri.storage = factory(); }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const DB_NAME = 'sokeripregnant';
  const DB_VERSION = 1;
  const STORE = 'kv';
  const KEY = 'state';
  const LS_KEY = 'sokeripregnant.state.v1';
  const PBKDF2_ITERATIONS = 600000;
  const APP_ID = 'SokeriPregnant';

  let mode = 'indexeddb';
  let dbPromise = null;
  let memoryRecord = null;
  let cryptoOverride = null;

  function hasIDB() { return typeof indexedDB !== 'undefined' && indexedDB !== null; }
  function lsAvailable() {
    try {
      if (typeof localStorage === 'undefined') return false;
      const k = '__sokeri_probe__';
      localStorage.setItem(k, '1');
      localStorage.removeItem(k);
      return true;
    } catch (e) { return false; }
  }
  function openDb() {
    if (!hasIDB()) return Promise.reject(new Error('NO_IDB'));
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      let settled = false;
      let req;
      try { req = indexedDB.open(DB_NAME, DB_VERSION); }
      catch (e) { reject(e); return; }
      req.onupgradeneeded = () => {
        try { if (!req.result.objectStoreNames.contains(STORE)) req.result.createObjectStore(STORE); } catch (e) { /* handled below */ }
      };
      req.onsuccess = () => { if (!settled) { settled = true; resolve(req.result); } };
      req.onerror = () => { if (!settled) { settled = true; reject(req.error || new Error('IDB_OPEN')); } };
      req.onblocked = () => { if (!settled) { settled = true; reject(new Error('IDB_BLOCKED')); } };
      setTimeout(() => { if (!settled) { settled = true; reject(new Error('IDB_TIMEOUT')); } }, 5000);
    }).catch((e) => { dbPromise = null; throw e; });
    return dbPromise;
  }
  function idbGet() {
    return openDb().then((db) => new Promise((resolve, reject) => {
      try {
        const tx = db.transaction(STORE, 'readonly');
        const req = tx.objectStore(STORE).get(KEY);
        req.onsuccess = () => resolve(req.result === undefined ? null : req.result);
        req.onerror = () => reject(req.error || new Error('IDB_GET'));
      } catch (e) { reject(e); }
    }));
  }
  function idbPut(value) {
    return openDb().then((db) => new Promise((resolve, reject) => {
      try {
        const tx = db.transaction(STORE, 'readwrite');
        tx.objectStore(STORE).put(value, KEY);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => reject(tx.error || new Error('IDB_PUT'));
        tx.onabort = () => reject(tx.error || new Error('IDB_ABORT'));
      } catch (e) { reject(e); }
    }));
  }
  function idbDelete() {
    return openDb().then((db) => new Promise((resolve, reject) => {
      try {
        const tx = db.transaction(STORE, 'readwrite');
        tx.objectStore(STORE).delete(KEY);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => reject(tx.error || new Error('IDB_DELETE'));
      } catch (e) { reject(e); }
    }));
  }
  function lsGet() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.__fallback) return parsed.record || null;
      return parsed; // tolerate a legacy plain record
    } catch (e) { return null; }
  }
  function lsPut(record) { try { localStorage.setItem(LS_KEY, JSON.stringify({ __fallback: true, record })); return true; } catch (e) { return false; } }
  function lsRemove() { try { if (typeof localStorage !== 'undefined') localStorage.removeItem(LS_KEY); } catch (e) { /* ignore */ } }

  async function initStorage() {
    try { await openDb(); mode = 'indexeddb'; }
    catch (e) { mode = lsAvailable() ? 'localstorage' : 'memory'; }
    return mode;
  }
  function getMode() { return mode; }

  async function loadRecord() {
    // A fallback marker means a newer save went to localStorage after an IndexedDB failure.
    const marker = (() => {
      try {
        const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(LS_KEY) : null;
        if (!raw) return null;
        const p = JSON.parse(raw);
        return p && p.__fallback ? p.record : null;
      } catch (e) { return null; }
    })();
    if (marker) return { record: marker, source: 'localstorage' };
    if (mode === 'indexeddb') {
      try {
        const rec = await idbGet();
        if (rec) return { record: rec, source: 'indexeddb' };
        const ls = lsGet();
        if (ls) return { record: ls, source: 'localstorage' };
        return { record: null, source: 'indexeddb' };
      } catch (e) {
        const ls = lsGet();
        if (ls) { mode = 'localstorage'; return { record: ls, source: 'localstorage' }; }
        if (lsAvailable()) { mode = 'localstorage'; return { record: null, source: 'localstorage' }; }
        mode = 'memory';
        return { record: memoryRecord, source: 'memory' };
      }
    }
    if (mode === 'localstorage') return { record: lsGet(), source: 'localstorage' };
    return { record: memoryRecord, source: 'memory' };
  }

  async function saveRecord(record) {
    if (mode === 'memory') return { ok: false, mode: 'memory' };
    if (mode === 'indexeddb') {
      try {
        await idbPut(record);
        try { if (typeof localStorage !== 'undefined' && localStorage.getItem(LS_KEY) !== null) lsRemove(); } catch (e) { /* ignore */ }
        return { ok: true, mode: 'indexeddb' };
      } catch (e) {
        mode = lsAvailable() ? 'localstorage' : 'memory';
      }
    }
    if (mode === 'localstorage') {
      if (lsPut(record)) return { ok: true, mode: 'localstorage' };
      mode = 'memory';
      memoryRecord = record;
      return { ok: false, mode: 'memory' };
    }
    memoryRecord = record;
    return { ok: false, mode: 'memory' };
  }

  async function clearAll() {
    memoryRecord = null;
    lsRemove();
    try { await idbDelete(); } catch (e) { /* ignore */ }
    // Remove any other keys this app may have created in localStorage.
    try {
      if (typeof localStorage !== 'undefined') {
        for (let i = localStorage.length - 1; i >= 0; i--) {
          const k = localStorage.key(i);
          if (k && k.indexOf('sokeripregnant') === 0) localStorage.removeItem(k);
        }
      }
    } catch (e) { /* ignore */ }
  }

  /* ---------- WebCrypto ---------- */
  function cryptoObj() {
    if (cryptoOverride) return cryptoOverride;
    return (typeof globalThis !== 'undefined' && globalThis.crypto && globalThis.crypto.subtle) ? globalThis.crypto : null;
  }
  function setCryptoForTests(c) { cryptoOverride = c; }
  function cryptoAvailable() {
    const c = cryptoObj();
    if (!c || !c.subtle) return false;
    if (typeof window !== 'undefined' && window.isSecureContext === false) return false;
    return typeof c.subtle.importKey === 'function' && typeof c.subtle.deriveKey === 'function';
  }
  function bytesToB64(bytes) {
    let binary = '';
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    if (typeof btoa === 'function') return btoa(binary);
    if (typeof Buffer !== 'undefined') return Buffer.from(bytes).toString('base64');
    throw new Error('NO_BASE64');
  }
  function b64ToBytes(b64) {
    if (typeof atob === 'function') {
      const binary = atob(b64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      return bytes;
    }
    if (typeof Buffer !== 'undefined') return new Uint8Array(Buffer.from(b64, 'base64'));
    throw new Error('NO_BASE64');
  }
  function randomBytes(len) {
    const c = cryptoObj();
    const out = new Uint8Array(len);
    c.getRandomValues(out);
    return out;
  }
  async function deriveAesKey(passphrase, saltBytes, iterations) {
    const c = cryptoObj();
    const enc = new TextEncoder();
    const baseKey = await c.subtle.importKey('raw', enc.encode(passphrase), 'PBKDF2', false, ['deriveKey']);
    return c.subtle.deriveKey(
      { name: 'PBKDF2', salt: saltBytes, iterations: iterations, hash: 'SHA-256' },
      baseKey, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']
    );
  }
  function isEncryptedRecord(rec) {
    return !!(rec && typeof rec === 'object' && rec.format !== 'encrypted-backup' && rec.enc === 'aes-gcm' && typeof rec.ciphertext === 'string' && typeof rec.salt === 'string' && typeof rec.iv === 'string' && Number.isFinite(rec.iterations));
  }
  function makePlainRecord(state) {
    return { app: APP_ID, format: 'plain', version: 1, savedAt: Date.now(), data: state };
  }
  async function sealState(state, keyInfo, meta) {
    const c = cryptoObj();
    if (!c) throw new Error('NO_CRYPTO');
    const enc = new TextEncoder();
    const iv = randomBytes(12);
    const ct = await c.subtle.encrypt({ name: 'AES-GCM', iv: iv }, keyInfo.key, enc.encode(JSON.stringify(state)));
    const m = meta || {};
    return {
      app: APP_ID, format: 'encrypted', v: 1, enc: 'aes-gcm', kdf: 'PBKDF2-SHA256', iterations: keyInfo.iterations,
      salt: keyInfo.salt, iv: bytesToB64(iv), ciphertext: bytesToB64(new Uint8Array(ct)),
      lang: ['en', 'tr', 'es', 'fr', 'de', 'ar'].indexOf(m.lang) >= 0 ? m.lang : 'en', emergencyNumber: typeof m.emergencyNumber === 'string' ? m.emergencyNumber : '112', savedAt: Date.now()
    };
  }
  async function createEncryption(state, passphrase, meta) {
    if (!cryptoAvailable()) throw new Error('NO_CRYPTO');
    const saltBytes = randomBytes(16);
    const key = await deriveAesKey(passphrase, saltBytes, PBKDF2_ITERATIONS);
    const keyInfo = { key, salt: bytesToB64(saltBytes), iterations: PBKDF2_ITERATIONS };
    const record = await sealState(state, keyInfo, meta);
    return { record, keyInfo };
  }
  async function unlockRecord(record, passphrase) {
    if (!isEncryptedRecord(record)) throw new Error('NOT_ENCRYPTED');
    if (!cryptoAvailable()) throw new Error('NO_CRYPTO');
    const c = cryptoObj();
    let keyInfo, plainBuf;
    try {
      const saltBytes = b64ToBytes(record.salt);
      const iterations = Math.max(100000, Math.min(2000000, Number(record.iterations) || PBKDF2_ITERATIONS));
      const key = await deriveAesKey(passphrase, saltBytes, iterations);
      const iv = b64ToBytes(record.iv);
      plainBuf = await c.subtle.decrypt({ name: 'AES-GCM', iv: iv }, key, b64ToBytes(record.ciphertext));
      keyInfo = { key, salt: record.salt, iterations };
    } catch (e) {
      const err = new Error('BAD_PIN'); err.code = 'BAD_PIN'; throw err;
    }
    try {
      const text = new TextDecoder().decode(plainBuf);
      const state = JSON.parse(text);
      if (!state || typeof state !== 'object') throw new Error('BAD_STATE');
      return { state, keyInfo };
    } catch (e) {
      const err = new Error('CORRUPT'); err.code = 'CORRUPT'; throw err;
    }
  }

  /* ---------- Password-protected JSON backups (separate format from the app-lock record) ---------- */
  function isEncryptedBackup(obj) {
    return !!(obj && typeof obj === 'object' && obj.app === APP_ID && obj.format === 'encrypted-backup' && obj.v === 1 &&
      obj.enc === 'aes-gcm' && obj.kdf === 'PBKDF2-SHA256' &&
      typeof obj.ciphertext === 'string' && obj.ciphertext.length > 0 &&
      typeof obj.salt === 'string' && obj.salt.length > 0 &&
      typeof obj.iv === 'string' && obj.iv.length > 0 &&
      Number.isFinite(obj.iterations) && obj.iterations >= 100000 && obj.iterations <= 2000000);
  }
  async function encryptBackup(payload, passphrase) {
    if (!cryptoAvailable()) throw new Error('NO_CRYPTO');
    if (typeof passphrase !== 'string' || passphrase.length < 1) throw new Error('BAD_PASSWORD');
    const c = cryptoObj();
    const saltBytes = randomBytes(16);
    const key = await deriveAesKey(passphrase, saltBytes, PBKDF2_ITERATIONS);
    const iv = randomBytes(12);
    const ct = await c.subtle.encrypt({ name: 'AES-GCM', iv: iv }, key, new TextEncoder().encode(JSON.stringify(payload)));
    return {
      app: APP_ID, format: 'encrypted-backup', v: 1, enc: 'aes-gcm', kdf: 'PBKDF2-SHA256',
      iterations: PBKDF2_ITERATIONS, salt: bytesToB64(saltBytes), iv: bytesToB64(iv),
      ciphertext: bytesToB64(new Uint8Array(ct))
    };
  }
  async function decryptBackup(obj, passphrase) {
    if (!isEncryptedBackup(obj)) { const err = new Error('NOT_ENCRYPTED_BACKUP'); err.code = 'NOT_ENCRYPTED_BACKUP'; throw err; }
    if (!cryptoAvailable()) { const err = new Error('NO_CRYPTO'); err.code = 'NO_CRYPTO'; throw err; }
    if (typeof passphrase !== 'string' || passphrase.length < 1) { const err = new Error('BAD_PASSWORD'); err.code = 'BAD_PASSWORD'; throw err; }
    const c = cryptoObj();
    let saltBytes, ivBytes, ctBytes;
    try {
      saltBytes = b64ToBytes(obj.salt); ivBytes = b64ToBytes(obj.iv); ctBytes = b64ToBytes(obj.ciphertext);
      if (saltBytes.length < 8 || ivBytes.length !== 12 || ctBytes.length < 16) throw new Error('BAD_SHAPE');
    } catch (e) {
      const err = new Error('CORRUPT_BACKUP'); err.code = 'CORRUPT_BACKUP'; throw err;
    }
    let plainBuf;
    try {
      const key = await deriveAesKey(passphrase, saltBytes, obj.iterations);
      plainBuf = await c.subtle.decrypt({ name: 'AES-GCM', iv: ivBytes }, key, ctBytes);
    } catch (e) {
      const err = new Error('BAD_PASSWORD'); err.code = 'BAD_PASSWORD'; throw err;
    }
    try {
      const payload = JSON.parse(new TextDecoder().decode(plainBuf));
      if (!payload || typeof payload !== 'object' || Array.isArray(payload)) throw new Error('BAD_PAYLOAD');
      return payload;
    } catch (e) {
      const err = new Error('CORRUPT_BACKUP'); err.code = 'CORRUPT_BACKUP'; throw err;
    }
  }

  return {
    PBKDF2_ITERATIONS, initStorage, getMode, loadRecord, saveRecord, clearAll,
    cryptoAvailable, setCryptoForTests, isEncryptedRecord, makePlainRecord,
    sealState, createEncryption, unlockRecord, deriveAesKey, randomBytes, bytesToB64, b64ToBytes,
    isEncryptedBackup, encryptBackup, decryptBackup
  };
});
