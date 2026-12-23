<p align="center">
  <img src="icons/icon-192.png" width="96" height="96" alt="SokeriPregnant app icon">
</p>

<h1 align="center">SokeriPregnant</h1>

<p align="center">
  See your glucose data in pregnancy and when planning a pregnancy against the target range you enter yourself,<br>
  in a <strong>private, offline, installable PWA.</strong>
</p>

<p align="center">
  <a href="https://erdalbirinci.github.io/SokeriPregnant/"><strong>Live app</strong></a> ·
  <a href="https://erdalbirinci.github.io/SokeriPregnant/tests.html">Browser tests</a> ·
  <a href="https://github.com/ErdalBirinci/SokeriPregnant">GitHub repository</a>
</p>

> **Important:** SokeriPregnant is not a medical device. It does not give medical advice, calculate insulin doses, diagnose, or predict pregnancy outcomes. It does not recommend or prefill target-range values. Always follow your care team’s plan.

**Version:** 1.1.0 · **Technology:** Vanilla HTML / CSS / JavaScript · **No build step** · **No npm** · **No external resources**

---

## Table of contents

- [Overview](#overview)
- [Screenshots](#screenshots)
- [Features](#features)
- [Medical safety and limits](#medical-safety-and-limits)
- [Privacy and security](#privacy-and-security)
- [CSV formats and import wizard](#csv-formats-and-import-wizard)
- [Installation](#installation)
- [Usage flow](#usage-flow)
- [Project structure](#project-structure)
- [Storage format and backups](#storage-format-and-backups)
- [Tests and verification](#tests-and-verification)
- [Accessibility](#accessibility)
- [Known limitations](#known-limitations)
- [GitHub Pages deployment](#github-pages-deployment)
- [Manual QA and device tests](#manual-qa-and-device-tests)

---

## Overview

SokeriPregnant helps pregnant people with type 1 diabetes, and people planning a pregnancy, import CGM (continuous glucose monitoring) exports or fingerstick readings. The app shows how much time glucose spent **below range, in range and above range** against the **target range the user enters**.

The goal is not to interpret data or recommend treatment. The goal is to see personal patterns and prepare for appointments.

- **Runs entirely in the browser.** Data never leaves the device.
- **Opens offline.** After the first load, the app shell comes from the cache.
- **Installable.** Can be added to the home screen or app list on Android, iPhone and desktop.
- **No account.** No sign-up, email, analytics, cookies, ads, CDN or external fonts.
- **Six-language interface:** English (default), Turkish, Spanish, French, German and Arabic. The interface uses a bright, premium 3D design; Arabic is laid out right to left.

> Screenshots were taken with the app’s **fictional sample data**. They contain no real person’s health data.

---

## Screenshots

### Mobile and app views

| Welcome and safety notes | Overview: target-range distribution | Daily trace |
| --- | --- | --- |
| <img src="docs/screenshots/01-onboarding.png" width="250" alt="SokeriPregnant welcome screen in English: six-language selector, not a medical device, data stays on the device, the user enters the target range."> | <img src="docs/screenshots/02-home.png" width="250" alt="Mobile overview: 0% below range, 89% in range, 11% above range, a patterned distribution bar and the range-in-use card."> | <img src="docs/screenshots/04-daily-trace.png" width="250" alt="Desktop daily trace: glucose curve with target band, threshold lines, selected reading of 100 mg/dL at 05:00 and the point detail card."> |
| On first launch, language choice, medical limits and privacy are explained clearly. | Large percentages, a patterned distribution bar and the target range in use appear together. | Hour-by-hour glucose curve, threshold lines, selected point and single-tab-stop keyboard navigation. |

| Ambulatory glucose profile (AGP) | Calendar heat map | Weekly by gestational week |
| --- | --- | --- |
| <img src="docs/screenshots/05-agp.png" width="250" alt="AGP chart: 10–90 and 25–75 percentile bands, median line and target band."> | <img src="docs/screenshots/06-calendar.png" width="250" alt="Calendar: coloured and patterned cells showing the daily percentage of time in range."> | <img src="docs/screenshots/07-weekly.png" width="250" alt="Stacked weekly bars by gestational week with trimester separators."> |
| Percentile bands in 30-minute windows, median and target band. | Percentage text and pattern on every day, plus a full data table. | Weekly below-range / in-range / above-range distribution with trimester boundaries. |

| Appointment summary | CSV import wizard | Dark theme |
| --- | --- | --- |
| <img src="docs/screenshots/08-summary.png" width="250" alt="Appointment summary: period, target ranges used, period statistics and printable sheet."> | <img src="docs/screenshots/10-csv-wizard.png" width="250" alt="CSV wizard: detected FreeStyle Libre layout, column mapping fields and preview table."> | <img src="docs/screenshots/09-dark-home.png" width="250" alt="Overview screen in dark theme: percentages, distribution bar and target-range card."> |
| One printable page: period, ranges, statistics, AGP, weekly chart and questions. | Detected layout, delimiter, header row and mapping fields; always editable by hand. | Light, dark or system-matched theme. The default is light. |

### Desktop view

<p align="center">
  <img src="docs/screenshots/03-desktop-home.png" width="820" alt="SokeriPregnant overview screen on desktop: left navigation, sample-data banner, period selector, distribution card, target-range card and raw reading summary.">
</p>

---

## Features

### Language, units and target range

- **Six languages:** English (default), Turkish, Spanish, French, German and Arabic. The language can be changed on first launch and in Settings. English and Turkish texts live in `js/i18n.js`; the other four languages live in `js/i18n-es.js`, `js/i18n-fr.js`, `js/i18n-de.js` and `js/i18n-ar.js`. Every language contains the same 737 keys; Arabic is shown right to left with `dir="rtl"`.
- **mg/dL and mmol/L** units. Conversion: `1 mmol/L = 18.016 mg/dL`. Values are always stored as mg/dL.
- **No target values are recommended or prefilled.** The user enters the range their care team gave them. The screen shows this note: *“Enter the target range your care team gave you. SokeriPregnant does not recommend target values.”*
- **Six threshold fields:** very low (optional), low, target lower limit, target upper limit, high and very high (optional). Ordering and sensible bounds are checked with clear error messages.
- **Multiple range profiles and an optional start date.** Each reading is checked against the profile active on its date (the latest profile whose start date is on or before the reading date). When a new profile is added, older data keeps its old profile. A single profile with no start date applies to all history.

### Data entry

- **CSV import wizard:** best-effort layout detection for FreeStyle Libre / LibreView, Dexcom Clarity, Medtronic CareLink and generic CSV files. Column mapping and a live preview of the first 10 rows are always shown next.
  - BOM, metadata rows, comma / semicolon / tab delimiters, decimal commas, quoted fields, mixed record types, empty cells, regional date formats and German / Spanish headers from supported vendors are supported.
  - Parsing and mapping run in a **Web Worker** loaded from a Blob URL; the page stays responsive and progress is announced.
- **Duplicate removal:** based on timestamp + source. The result screen shows new readings, skipped duplicates and ignored rows with their reasons.
- **Sanity filter:** values outside 20–600 mg/dL are ignored and counted visibly.
- **Manual entry:** value, date/time and source (fingerstick or other). Fingerstick readings appear as diamond markers and do not count in target-range statistics unless “CGM + manual” is selected in Settings. Readings can be edited or deleted with confirmation.
- **Sample data:** Settings → *Load sample data* generates about 59 days of fictional CGM data, a fictional profile, an estimated due date (EDD) and a timeline. It is clearly marked with a banner and watermark. While it is active, real readings are hidden, adding/importing is blocked, and sample data is not exported or mixed with real data. It is removed with one tap.

### Pregnancy timeline

- **EDD (estimated due date) or LMP (last menstrual period)** with the 280-day calculation.
- Gestational weeks + days display and the note *“approximate; your care team’s dating takes priority.”*
- Configurable trimester convention (default 13w6d / 27w6d).
- **Planning mode** (pregnancy labels are hidden) and, after an optional delivery date, **postpartum mode**. The delivery date is marked on the calendar; pregnancy labels stop after delivery.

### Metrics

- Time-weighted **below range / in range / above range** percentages, with very-low and very-high bands.
- Mean, standard deviation, CV%, lowest, highest, number of readings and **CGM coverage**.
- Optional **overnight / daytime** split and a configurable overnight window.
- Gaps longer than the gap limit (default 20 minutes) are not counted in any range; they are treated as missing data.
- Coverage is the ratio of CGM readings in the selected period to expected readings. The expected interval can be automatic or 1 / 5 / 15 minutes; the warning threshold is set by the user. It is not a clinical threshold.
- **GMI or estimated HbA1c is never shown anywhere.**

### Charts and views

All charts are hand-written **inline SVG**. Every chart has a text/table alternative and an accessible name.

- **Overview:** horizontal stacked bar with large, simple percentages and the target range in use.
- **Daily trace:** target band, threshold lines, fingerstick markers, previous/next day navigation, touch swipe and a single keyboard tab stop. Use Left/Right arrows to move between readings and Home/End for the first/last reading; the full value and time are shown.
- **AGP (Ambulatory Glucose Profile):** 10th–90th and 25th–75th percentile bands and the median by time of day.
- **Calendar heat map:** colour and pattern based on the daily percentage of time in range; percentage text in every cell, accessible description/legend and a full daily table.
- **Weekly bars by gestational week:** with trimester separators.
- **Compare two periods:** last 7/14/30 days against the previous 7/14/30 days; absolute differences only (A − B), with no interpretation or good/bad label.
- **Appointment summary:** period, range profile(s) used, summary numbers, AGP, weekly chart, a free-text *“Questions for my care team”* box and the footer: *“Generated locally by SokeriPregnant. Not medical advice.”*

### Export / import, backup and privacy

- **Statistics CSV** and **plain (unencrypted) raw JSON** export.
- **Optional password-protected JSON backup:** a separate backup password with WebCrypto PBKDF2-SHA256 (600,000 iterations, random 16-byte salt) + AES-GCM. The exported file contains no readable readings.
- **JSON import:** strict schema validation, preview, merge or replace mode (replace asks for a second confirmation). Encrypted backup import uses the same preview flow.
- **Delete all data:** two-step confirmation.
- **Optional app lock:** PIN or passphrase; WebCrypto PBKDF2-SHA256 (600,000 iterations, random 16-byte salt) + AES-GCM. Lock screen on launch, auto-lock after inactivity (off / 1 / 5 / 10 / 15 / 30 / 60 minutes), and a **“Hide numbers”** button in the header. Lock setup offers a shortcut to download a JSON backup before locking. A plain privacy cover hides content when the app goes to the background.
- **“Hide numbers”:** masks glucose values, percentages, numbers and times in the interface. It does not change stored data.

### Design, accessibility and PWA

- Mobile-first, bright light theme with a soft layered gradient backdrop, floating glass header and sidebar, porcelain cards with layered depth shadows, 3D buttons and teal-to-indigo accents. Range colours are always paired with **pattern + label + text**. Outside the urgent symptoms page, there is no red “failure” styling.
- Light / dark / system-matched theme, **large-text mode**, visible focus, keyboard support, `prefers-reduced-motion` support and a skip link.
- Single tab stop and arrow-key navigation in the daily trace; chart summaries are announced once to screen readers; visual axes are hidden from assistive technology.
- CSV import announces the start, quarter milestones and the result with `aria-live`; it does not announce every row batch.
- Dialogs: focus moves to the title, Tab keeps focus inside the dialog, Escape closes it, and focus returns to the opening element; on destructive confirmations, initial focus is on **Cancel**.
- **PWA:** `manifest.json`, 192/512 and maskable icons, a cache-first app shell, a versioned cache and cleanup of old caches. On Android, the Back button closes an open menu or dialog before leaving the app.

---

## Medical safety and limits

SokeriPregnant **is not a medical device** and is not intended to diagnose, treat, monitor or prevent any condition.

- It does not give medical advice; does not calculate or recommend insulin doses; does not predict pregnancy outcomes or risk; and does not say whether glucose is “good” or “bad”.
- It does not recommend target values. There is no default or prefilled range. Without a range, raw data can be viewed (daily trace and AGP without percentages), but range statistics need the user’s own range.
- It does not interpret ketones, blood pressure, weight or any other clinical value. It tracks glucose only.
- The user must always follow their care team’s plan. Every statistics screen has the note *“Talk to your care team about these numbers.”* at the bottom.
- If the user feels unwell or has urgent symptoms, the **“Urgent symptoms?”** page in the app tells them to contact emergency services (default **112**, editable) or their care team. This page is always reachable from onboarding, the lock screen and the menu.

---

## Privacy and security

- **No data leaves the device.** There is no account, sign-up, name/email field, analytics, telemetry, cookie, fingerprinting, CDN, external font, script, image or tracker.
- **Content Security Policy (CSP):** `connect-src 'none'`; images only from the same origin / data / blob; scripts from the same origin or a Blob URL (for the local Web Worker). `object-src 'none'`, `media-src 'none'`, `form-action 'self'`.
- **Data storage:** **IndexedDB** first, with **localStorage** as a fallback; always inside `try/catch`. If storage is unavailable, the app shows a clear warning and keeps data in memory for the session only.
- CSV parsing, statistics, charts and export/import run entirely in the browser.
- **App lock:** when enabled, data is encrypted with WebCrypto before it is stored on the device. PBKDF2-SHA256 (random salt, 600,000 iterations) derives an AES-GCM key; the stored record contains only the salt, IV, ciphertext, iteration count and language/emergency-number hints.
  - Protects against casual access on a shared or lost phone. It does not give full protection against a determined attacker, malware, a compromised device/browser, screenshots, or someone who knows the PIN.
  - If the PIN/passphrase is forgotten, encrypted data cannot be recovered. Lock setup offers a JSON backup download; lock reset deletes the encrypted local data.
  - Plain JSON and CSV exports are **unencrypted**; keep them safe. The optional encrypted JSON backup is encrypted in the browser with a separate backup password. Anyone who gets the file can try passwords offline; if the backup password is forgotten, the backup cannot be recovered.
  - While the lock is off, data is stored unencrypted in the browser profile.
  - Auto-lock runs while the app is running; if the page is hidden and the time has expired when you return, it locks.
- **“Hide numbers”** only masks the interface; it does not change stored data.
- Clearing browser site data deletes everything; there is no cloud copy. For a personal backup, use the encrypted JSON backup or the plain raw JSON export.
- The service worker caches only the app’s own static files; it never caches or sends user data.

---

## CSV formats and import wizard

Automatic detection is a **best-effort guess**. Sensors and vendors can change export formats; regional settings differ. The mapping step is always shown, so every file can be corrected by hand and even an unrecognised file can be imported.

### FreeStyle Libre / LibreView

A typical current LibreView export has a 19-column header with title/metadata rows above it and mixed record types:

```text
Glucose Data,Generated on,03-01-2026 09:00 UTC,Generated by,Test Person
Device,Serial Number,Device Timestamp,Record Type,Historic Glucose mg/dL,Scan Glucose mg/dL,...
FreeStyle Libre 3,123,03-01-2026 12:05 AM,0,102,,
FreeStyle Libre 3,123,03-01-2026 12:25 AM,1,,118,
```

- Comma or semicolon exports and German / Spanish localised headers are supported (for example `Gerätezeitstempel` / `Sello de tiempo del dispositivo`, `Historische Glukose` / `Historial de glucosa`).
- Timestamp: 12-hour `MM-DD-YYYY hh:mm AM/PM` or 24-hour day-first formats (`DD-MM-YYYY HH:mm`, `DD.MM.YYYY HH:mm`, `DD/MM/YYYY HH:mm`).
- Glucose: the **Historic Glucose** column. Scan glucose and other record types are skipped by the default record-type filter (`Record Type = 0`).
- Unit: inferred from the header (`mg/dL` or `mmol/L`, including decimal commas).

### Dexcom Clarity

Current Clarity exports have 14 columns, quoted fields, an optional BOM and metadata/alert rows above the header:

```text
Index,Timestamp (YYYY-MM-DDThh:mm:ss),Event Type,Event Subtype,Patient Info,Device Info,Source Device ID,Glucose Value (mg/dL),...
1,,FirstName,,Test,,,,,
2,2026-03-01T08:00:00,EGV,,,,iOS G7,110,...
3,2026-03-01T08:07:00,Calibration,,,,iOS G7,121,...
```

- Comma or semicolon and German / Spanish headers are supported (for example `Zeitstempel` / `Marca temporal`, `Ereignisart` / `Tipo de evento`, `Glukosewert` / `Valor de glucosa`).
- Timestamp: ISO 8601 in device local time (or UTC when the file says so; timezone behaviour is selectable).
- Glucose: `Glucose Value` / `Glukosewert` / `Valor de glucosa`; unit from the header, including `mmol/L` with decimal commas.
- Filter: `Event Type = EGV`; calibration, alert, carbohydrate and other rows are ignored. Non-numeric labels such as `High`/`Low`/`Niedrig` are skipped.

### Medtronic CareLink

MiniMed 780G and Guardian 4 CareLink exports are split into sections with patient header info, marker rows and repeated Pump/Sensor headers:

```text
Last Name;First Name;Patient ID;System ID;Start Date;End Date;Device;MiniMed 780G MMT-1886;...
"Test";"Person";"";"";"04.07.2026 00:00:00";"05.07.2026 00:00:00";"Serial Number";XXXXXXXXXX;...
...
-------;MiniMed 780G MMT-1886;Sensor;XXXXXXXXXX;-------
Index;Date;Time;...;Sensor Glucose (mg/dL);ISIG Value;...
94,00000;2026/07/05;03:43:00;...;108;19,24;...
```

- Sectioned Pump/Sensor exports, separate date and time columns, and these regional formats are supported: `YYYY/MM/DD` + 24-hour, `MM/DD/YYYY` + 12-hour, day-first `DD/MM/YYYY` + 24-hour, and semicolons.
- Glucose: `Sensor Glucose`; ISIG is ignored. Pump rows, repeated headers, section markers and event rows without sensor glucose are skipped.
- Unit: from the header, including `mmol/L` with decimal commas. Decimal commas in other columns are ignored.
- Filter: no extra filter is needed; rows with an empty `Sensor Glucose` cell are skipped.

### Generic CSV / other exporters

- Comma, semicolon or tab delimiters are detected.
- The header row is found with English, Turkish, German and Spanish keywords (for example `Timestamp`, `Date`, `Time`, `Glucose`, `Tarih`, `Saat`, `Glukoz`, `Şeker`, `Zeitstempel`, `Glukose`, `Fecha`, `Glucosa`). Files without a header row are read from row 1 and columns are numbered.
- Both decimal commas (`5,6`) and decimal points are accepted in glucose values; the unit must be selected in the wizard.
- mmol/L can be inferred from a header containing `mmol`; otherwise mg/dL is assumed first.

### Mapping step (always shown)

After the file is read, the wizard shows badges for delimiter, header row, detected layout and row count; then the user sees:

1. **Timestamp layout** – a single combined timestamp column or separate date and clock columns.
2. **Timestamp column** (or **date column** + **clock column**), **Glucose column** – all columns are listed with numbered names.
3. **Unit** – mg/dL or mmol/L.
4. **Timestamp format** – Auto, ISO 8601, YYYY-MM-DD HH:MM, YYYY-MM-DD HH:MM AM/PM, Day-Month-Year, Month-Day-Year, Day.Month.Year, Day/Month/Year AM/PM, Month/Day/Year AM/PM.
5. **Timezone treatment** – treat file time as local time, or treat it as UTC and convert to local time. ISO timestamps with an explicit `Z` or offset are always converted correctly to local time.
6. **Record type filter (optional)** – import only when the selected column equals the selected value (for example `Record Type = 0` or `Event Type = EGV`). Empty glucose cells are always skipped.
7. **Preview of the first 10 rows** – raw time, raw glucose, parsed local time, parsed value and status (Ready, Skipped: not a glucose row, empty, non-numeric, outside 20–600 mg/dL, or duplicate).

Commit with **Import** or leave without changes using **Cancel**. The result screen reports new readings, skipped duplicates, ignored rows and the reason breakdown. Importing the same file again adds zero new readings.

### Other input notes

- After CSV import, readings are stored as `source: "cgm"`; manual entries become `fingerstick` or `other`.
- The sanity range is 20–600 mg/dL (about 1.1–33.3 mmol/L). Values outside it are ignored and counted.
- CSV import is blocked while sample data is loaded; remove the sample data first.
- For very large files, parsing and mapping run in a Web Worker loaded from a Blob URL; the page stays responsive and progress is announced.

---

## Installation

### Live app

The app is published on GitHub Pages:

**https://erdalbirinci.github.io/SokeriPregnant/**

To publish your own copy, see the [GitHub Pages deployment](#github-pages-deployment) section below.

### Android (Chrome, Edge, Samsung Internet)

1. Open the HTTPS address in Chrome.
2. Choose **Install app** / **Add to Home screen** from the browser menu (Chrome may also show an install icon in the address bar).
3. Confirm. SokeriPregnant opens in its own window and works offline after the first successful load.

### iOS / iPadOS (Safari)

1. Open the HTTPS address in **Safari**.
2. Tap **Share** → **Add to Home Screen**.
3. Confirm with **Add**. The icon appears on the home screen and the app opens full screen. Offline use works after the first load; iOS may clear the cache or site data under storage pressure, so keep a JSON backup.
4. If you will use the installed app, enter or import your data there. iOS may keep data for Safari and the Home Screen app separately. To move data between them, export raw JSON from one and import it into the other.

### Desktop

Chrome/Edge: use the install icon in the address bar or *Install SokeriPregnant* in the menu. Firefox/Safari on desktop: use the app in a normal tab; offline caching still works where a service worker is supported.

---

## Usage flow

1. **Welcome:** choose a language, read the three information points and accept. The app clearly states that it is not a medical device and does not recommend target values.
2. **Enter a target range:** from Overview, choose *Enter my target range*. Enter the lower and upper limits your care team gave you, with optional extra thresholds. A new profile has no prefilled values.
3. **Add data:** Data → import CSV or add a manual reading. To try it quickly, use Settings → *Load sample data* (fictional data, never exported).
4. **Review:** target-range distribution in Overview, selected day’s readings in Daily trace, within-day pattern in AGP, daily percentages in Calendar, gestational weeks in Weekly, and absolute differences between two periods in Compare.
5. **Prepare for an appointment:** write your questions in Appointment summary and print it or save it as a PDF.
6. **Back up:** Data → export an encrypted JSON backup (with a separate backup password of at least 8 characters) or export plain raw JSON. For discreet use, use the *Hide numbers* button in the header.

---

## Project structure

```text
index.html                 App shell, CSP, gate/dialog/toast roots, script order
styles.css                 All styles, themes, responsive rules and print sheet
manifest.json              PWA manifest (icons, theme #EEF4FB, standalone)
sw.js                      Service worker: cache-first app shell, versioned cache
tests.html                 Browser self-test page
README.md                  This file
DEVICE-QA.md               Physical-device and manual QA checklist
.nojekyll                  Empty file so GitHub Pages skips Jekyll builds
.gitignore                 Local tool folders and OS files
icons/
  icon.svg                 Standard icon source
  icon-maskable.svg        Maskable icon source (full bleed, safe centre)
  icon-192.png             Standard icon, 192x192
  icon-512.png             Standard icon, 512x512
  icon-maskable-192.png    Maskable icon, 192x192
  icon-maskable-512.png    Maskable icon, 512x512
js/
  i18n.js                  English and Turkish texts, language list, direction (LTR/RTL) + number/date/glucose formatters
  i18n-es.js               Spanish texts (737 keys)
  i18n-fr.js               French texts (737 keys)
  i18n-de.js               German texts (737 keys)
  i18n-ar.js               Arabic texts (737 keys, RTL)
  core.js                  Pure logic: units, gestational age, trimesters, profiles, periods,
                           time-weighted metrics, AGP, weekly stats, calendar matrix,
                           settings normalization, backup validation, sample data generation
  csv-core.js              Pure CSV/date/glucose parsing, layout detection, row mapping, duplicate removal
  csv.js                   Blob URL Web Worker client and serialized worker main code
  storage.js               IndexedDB + localStorage fallback, WebCrypto app lock and encrypted backups
  charts.js                Hand-written SVG renderers (stacked bar, daily trace, AGP, weekly bars)
  app.js                   Views, state, dialogs, events, startup
  csv-fixtures.js          Synthetic vendor CSV fixtures for tests (fictional data)
  tests.js                 Pure-function test suite (39 tests)
docs/screenshots/          Screenshots taken from the app for the README
```

All paths are relative, so the app works from a GitHub Pages subfolder such as `/SokeriPregnant/` without changes.

### Storage format

- **Plain record:** `{ app: "SokeriPregnant", format: "plain", version: 1, data: { ...state } }`.
- **Encrypted record:** `{ app: "SokeriPregnant", format: "encrypted", enc: "aes-gcm", kdf: "PBKDF2-SHA256", iterations: 600000, salt, iv, ciphertext, lang, emergencyNumber }`.
- **Encrypted backup file:** `{ app: "SokeriPregnant", format: "encrypted-backup", v: 1, enc: "aes-gcm", kdf: "PBKDF2-SHA256", iterations: 600000, salt, iv, ciphertext }`. The ciphertext decrypts to the JSON text of the plain backup payload (same fields as raw JSON export). App-lock records and encrypted backup files are separate formats and cannot be used interchangeably. A wrong password and damaged ciphertext cannot be told apart; both give the “wrong password or damaged file” error.
- If IndexedDB fails, localStorage stores `{ __fallback: true, record }`.
- Reading values are canonical mg/dL; timestamps are epoch milliseconds; range profiles hold an optional start date (`YYYY-MM-DD`).
- Corrupt or unreadable storage falls back gracefully; a storage banner explains that data is kept in memory only.

---

## Storage format and backups

### Backup types

| Method | Encrypted? | What it contains | Use |
| --- | --- | --- | --- |
| Statistics CSV | No | Period statistics and summary | Sharing a table with a clinician |
| Raw JSON | No | Readings, profiles, settings, questions | Moving between devices, plain backup |
| Encrypted JSON backup | Yes (AES-GCM + PBKDF2-SHA256) | Encrypted form of the raw JSON payload | Safe personal backup |

- The encrypted backup needs a separate backup password (at least 8 characters). It is independent of the app-lock password.
- If the backup password is forgotten, the file cannot be recovered. A wrong password and a damaged file give the same friendly error; the dialog stays open.
- The JSON import preview offers merge or replace. Replace asks for a second confirmation. Raw JSON import passes strict schema validation; app identity, version, readings, profiles and settings are checked.
- Sample data never enters any export and is never mixed with real data.

### Strict validation and failure states

- Future manual readings are rejected; imported future rows may fall outside “up to now” periods.
- Invalid JSON, a truncated `encrypted-backup`, a wrong app identity or corrupt reading/profile data produce a clear error message; existing data is not changed.
- If storage is corrupt, the app does not crash; it shows a banner and continues in memory when possible.

---

## Tests and verification

- **Browser:** open the [tests.html](https://erdalbirinci.github.io/SokeriPregnant/tests.html) page (or `/tests.html` on a local server). The summary should show **39 passed, 0 failed**.
- **Node:** run `node js/tests.js` in the project folder. Node 18+ is enough; no packages are needed.

Coverage:

- Unit conversion and the 18.016 factor, display rounding.
- 280-day gestational age from EDD and LMP, trimester boundary dates (13w6d/14w0d and 27w6d/28w0d), custom conventions, postpartum status.
- Range profile validation, duplicate start-date rules, profile selection by date (retroactive earliest and open-ended profiles).
- Time-weighted target-range calculation with gap limits, missing gaps, carry-in readings, clamping to now, source filter (CGM only / all), overnight/daytime windows, coverage percentage and warning level, percentage rounding.
- Percentile interpolation and 30-minute AGP bins.
- CSV parsing (BOM, CRLF, quotes, delimiter, metadata), decimal commas, sanity filter, timestamp formats and timezone / 12-hour behaviour, Libre / Dexcom / CareLink layout detection, generic Turkish-header semicolon CSV, duplicate removal on re-import.
- Synthetic vendor fixtures in `js/csv-fixtures.js`: current 19-column LibreView (US 12-hour, German/Spanish day-first semicolon + decimal comma), 14-column Dexcom Clarity (US BOM/quoted, German mmol/L and Spanish semicolon), Medtronic CareLink (sectioned 780G `YYYY/MM/DD`, EU day-first mmol/L semicolon, US 12-hour comma).
- Period builder, weekly gestational statistics and Monday-first calendar matrix.
- JSON backup validation: valid files, defaults and strict rejection of a wrong app identity / version / readings / profiles / settings.
- Encrypted JSON backup: WebCrypto round trip, fresh salt/IV, wrong-password and tamper rejection, strict outer-format validation, rejection of app-lock records and `NO_CRYPTO` behaviour.
- Six languages: English is the default; each language has the same 737 keys, no empty strings and identical placeholder sets to English; 24 critical safety/privacy texts are translated in every non-English language; Arabic is RTL.
- Sample data size / determinism / content and settings normalization.

### Accessibility verification in this release

- `node --check` passed on every changed script.
- Node tests: **39 passed, 0 failed**. Headless Chrome test page: **39 passed, 0 failed**.
- All six languages were checked in the browser interface: default English, onboarding title and accept button, urgent-symptoms dialog with the `112` emergency number, no placeholder left over and no raw translation key; Arabic switches to right-to-left.
- Synthetic 100-point daily trace: a single tab stop, Left/Right/Home/End keys work without changing the day, the SVG summary and keyboard hint are correct, visual axes are hidden, and the accessibility tree contains 100 point buttons.
- Dialog test: Tab stays inside the dialog, Escape returns focus, destructive confirmation starts on Cancel; weekly chart labels and hide-numbers mode were verified.
- Synthetic 20,000-row CSV: analysis announces start + 3 milestones; import announces `Importing…` + 3 milestones + the full result; mapping focuses the first field and the result focuses the Done button.
- **Not verified:** a real screen reader (TalkBack / VoiceOver) and physical-phone behaviour. Device checks remain in `DEVICE-QA.md` (TOUCH-14).

---

## Accessibility

- **Daily trace:** the chart is a single tab stop; one point has `tabindex="0"`, the others `-1`. Left/Right arrows move between readings, Home/End go to the first/last reading. Use the Previous day / Next day buttons or the date picker to change the day; chart arrows do not change the day. The focused point is announced once; the visual detail box is not a second live region.
- **Chart summaries:** the daily trace and weekly chart use `role="group"` / meaningful labels; visual axes and grid are inside `aria-hidden`. With hide numbers on, the chart uses a single “numbers hidden” label and does not repeat it.
- **CSV:** there is no live region in the wizard body. A live region inside the modal announces the start, quarter milestones (the first report that passes 25 / 50 / 75 percent) and the result; it does not announce every row batch. Mapping focuses the first field; the result focuses the Done button.
- **Dialogs:** focusable title, `aria-modal="true"`, persistent polite live region, Tab loop, Escape to close and focus return to the opening element. On destructive confirmation, initial focus is on Cancel.
- **Other:** visible focus, 44 px target sizes, `prefers-reduced-motion`, large-text mode, light/dark theme, table alternatives.
- **Limitation:** real screen-reader and phone tests have not been done yet. Use the `DEVICE-QA.md` TOUCH-14 item for a full screen-reader pass.

---

## Known limitations

- **Not a medical device; no advice, dose, diagnosis or outcome prediction.** It only visualises glucose against the user’s own range.
- **No live sensor connection.** Data comes from CSV export or manual entry. There is no cloud sync, multi-device sync or server backup.
- **GMI or estimated HbA1c is never shown**, because these estimates can be misleading in pregnancy.
- **CSV layouts change.** Vendor formats and regional settings differ; automatic detection is best-effort and the mapping step must be checked against the preview. Scan glucose, calibrations and alerts are skipped by default; only one glucose value per timestamp is imported.
- **Glucose only.** Ketones, blood pressure, insulin, food and weight are not interpreted or stored.
- **Time-weighted percentages** depend on the gap limit and data coverage. Sparse data, long sensor gaps or a single fingerstick reading produce percentages over very little time and trigger the caution warning. Mean, SD and CV are calculated per reading, not time-weighted.
- **Coverage** is the ratio of CGM readings in the selected period to expected readings; it is capped at 100% and clamped to now. The expected interval can be automatic or 1/5/15 minutes. It is not a clinical threshold.
- **Timezone / DST and clock changes:** file timestamps are parsed as local time unless UTC is selected; DST transitions use the browser’s local rules. Local-time CSV exports that cross DST can be ambiguous. Future manual readings are rejected; imported future rows may fall outside “up to now” periods.
- **Sample data is fictional** (generated deterministically from the device clock) and never enters exports or real statistics. While active, real readings are hidden and adding/importing is blocked.
- **App lock** does not give full protection against a determined attacker, malware, a compromised browser/device, screenshots, or someone who knows the PIN. If the PIN is forgotten, there is no recovery; reset deletes the data. Plain JSON and CSV are unencrypted; use the encrypted JSON backup. If the backup password is forgotten, it cannot be recovered, and anyone who gets the file can try passwords offline. Auto-lock runs only while the app is running; if a background tab is suspended, locking may be delayed until the next check. The app-switcher privacy cover is triggered when the page loses focus; some phones may capture the recent-apps thumbnail before the cover is drawn.
- **Print output** depends on the browser print engine and paper size; the summary is designed for A4 portrait. Charts with very little data show a neutral “not enough readings” message instead of misleading bands. On some iOS versions, `window.print()` may not open the print panel from a Home Screen app; in that case print from a desktop browser or Safari (if data stores differ, use JSON export/import).
- **Storage:** IndexedDB is preferred, with an automatic localStorage fallback. Private browsing or blocked storage may work in memory for the session only. Clearing browser data deletes everything; there is no server copy.
- **iOS** does not show a PWA install prompt; use Safari → Share → Add to Home Screen. Safari and the Home Screen app may keep separate data stores; storage may be cleared under system pressure. Install first and use JSON export/import to move data.
- **Browser support:** current browsers with ES2017+, SVG, WebCrypto and (for worker import) Web Workers. Without WebCrypto, app lock and encrypted backups are disabled with a clear message; without Web Workers, CSV import shows an error instead of freezing or failing silently.
- **Six languages are supported:** English (default), Turkish, Spanish, French, German and Arabic. Translations preserve the medical safety and privacy notes; Arabic supports right-to-left layout. If you add a new string, add it to every language file.
- **Accessibility:** a real screen-reader and physical-phone pass has not been done yet; details are above and in `DEVICE-QA.md`.

---

## GitHub Pages deployment

The repository and Pages deployment are ready:

- Repository: **https://github.com/ErdalBirinci/SokeriPregnant** (public)
- App: **https://erdalbirinci.github.io/SokeriPregnant/**
- Test page: **https://erdalbirinci.github.io/SokeriPregnant/tests.html**

The project is made of static files; it needs no server code, environment variables or build command.

### Publishing your own copy

1. Create a repository named `SokeriPregnant` on GitHub.
2. Push the contents of this folder to the repository root; `index.html`, `sw.js`, `manifest.json`, `icons/` and `js/` must be at the top level.
3. In the repository, go to **Settings → Pages → Build and deployment → Source: Deploy from a branch**; select the `main` branch and the `/ (root)` folder, then save.
4. Wait for the Pages build. The app opens at `https://<user>.github.io/SokeriPregnant/`.
5. Open it over HTTPS. Relative paths support subfolder hosting without changes; the service worker and PWA install require HTTPS (GitHub Pages provides it).
6. After the first load, turn off the network in DevTools (or switch to airplane mode) and reload; the app should still open. When you update files, increase `VERSION` in `sw.js` so the new cache replaces the old one; users may need one reload.
7. The `.nojekyll` file makes Pages skip the Jekyll build; it must stay in the root folder.

> **Note:** `sw.js` currently uses `v1.1.0`. If you change the app shell, increase `VERSION` and follow the `DEVICE-QA.md` OFF-07 step.

---

## Manual QA and device tests

For a physical Android and iPhone pass, device-only checks and troubleshooting steps, see [`DEVICE-QA.md`](DEVICE-QA.md). Items marked `[D]` need real hardware and have not been run on a phone.

Key manual checks:

- **Offline mode:** after the first load, turn off the network and reload; every view should open. Service Workers and Cache Storage should show a single `sokeripregnant-vX.Y.Z` cache.
- **App-lock pass:** download a backup, set a PIN, lock, try a wrong/right PIN, reload the page, test auto-lock. “Hide numbers” should mask values in every chart, summary and list.
- **CSV wizard:** import Libre, Dexcom, CareLink and generic CSV samples; check metadata, record filter, preview statuses and duplicate removal on re-import. On a large file, progress announcements should be start + quarter milestones + result; there should be no announcement for every batch.
- **Data and backups:** export/import statistics CSV, plain JSON and encrypted JSON backup; wrong password, damaged file, merge/replace, two-step delete, and verifying that sample data is not exported.
- **Daily trace:** single tab stop, arrow keys, Home/End, day buttons and touch swipe; the focused point is announced once.
- **Accessibility:** focus trap in dialogs, Escape, focus return, Cancel focus on destructive confirmation; large text, 200% zoom, reduced motion and dark theme.
- **Privacy:** no cookies, no external requests, clean CSP console, only same-origin static files in the network tab.

---

## License

Released under the [MIT License](LICENSE). You may use, copy, modify and share the app, with the copyright and permission notice kept in copies.

## Contributing and feedback

This project is made of static files only; after a change, at least run `node js/tests.js` and the `tests.html` page. Do not weaken the medical safety and privacy rules:

- Do not add medical advice, dosing, diagnosis, outcome prediction or “good/bad” interpretation.
- Do not recommend or prefill target values.
- Do not add external network requests, analytics, cookies or CDNs; CSP `connect-src 'none'` must stay.
- Do not remove the required warnings and privacy notes.

You can open an issue on the GitHub repository to report a bug or suggest an improvement.

---

<p align="center">
  <strong>SokeriPregnant does not give medical advice. Always follow your care team’s plan.</strong><br>
  <em>Talk to your care team about these numbers.</em>
</p>
