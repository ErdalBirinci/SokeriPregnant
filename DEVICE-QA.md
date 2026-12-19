# SokeriPregnant: physical-device QA checklist and fix instructions

This document covers the checks that need a real Android phone or iPhone: PWA install, offline start, CSV import, app lock, print summary and touch behaviour.

## Status of this checklist

- **No physical Android or iPhone was available while this checklist was written.** No item marked `[D]` has been run on a phone. Every `[D]` item stays **UNVERIFIED** until a tester runs it on real hardware.
- Computer checks (`[C]`) do **not** clear a device item. A desktop browser, responsive mode or emulator cannot replace a phone for install, OS print dialogs, file pickers, app switching, real touch gestures, safe areas or phone performance.
- The checklist was first written against app version `1.0.0` and service worker cache `sokeripregnant-v1.0.2`. Code-level fixes found during that pass are now in app version `1.0.0` with service worker cache `sokeripregnant-v1.0.6` (`APP_VERSION` in `js/app.js`, `VERSION` in `sw.js`). Record the exact build you test.
- Fix instructions are conditional. Apply only the fix that matches the failure you observe, then repeat the failed check on both platforms where it applies.

### Code-level fixes applied after the checklist draft

These issues came from checklist and code inspection, not from a phone. They were checked only in desktop Chrome with synthetic events. The matching `[D]` checks still need real phones.

- CSV Cancel during "Analyzing" now closes the dialog and terminates the worker (`renderCsvWizard` and `disposeWizard` in `js/app.js`; `terminate` in `js/csv.js`). See CSV-10.
- A top-layer privacy cover appears on blur or app hide and stays until the auto-lock decision finishes (`#privacyShield`, `beginAway` and `endAway`). See LOCK-05, LOCK-06 and OFF-01.
- Menu and dialog overlays push a history entry, so Android Back closes them before the app can exit. A running import is protected from Back. See TOUCH-06.
- Safe-area padding was added to the main content, drawer, gate and dialog actions. Small buttons, icon buttons, modal close, checkbox rows and calendar cells at 360 px now use 44 px targets. See TOUCH-07 to TOUCH-10.
- Swipe starts in the outer 24 px are ignored, and point taps within 350 ms after a swipe are ignored. See TOUCH-03 to TOUCH-05.
- Questions are saved when the box loses focus and when Print is tapped. See PRINT-06.
- README install guidance now says to install first and to use JSON export/import if iOS keeps Safari and Home Screen app data separate. See INST-I4.
- CSV layout detection now accepts localized German and Spanish headers, semicolon exports with decimal commas, and sectioned CareLink exports with year-first or day-first dates. Synthetic vendor fixtures and tests are in `js/csv-fixtures.js` and `js/tests.js`.
- Optional password-protected JSON backup export and import use a separate `encrypted-backup` format with PBKDF2-SHA256 (600,000 iterations) + AES-GCM. Plain JSON export/import still works. Covered by computer self-tests (38 total); file download, file picker and phone performance for this flow were not run on a physical device.
- Accessibility review: the daily trace now uses a roving tabindex (one tab stop; Left/Right/Home/End move between readings; day changes use the day toolbar), chart visual axes are hidden from assistive technology, CSV import announces start, quarter milestones and result, and dialogs keep focus inside on Tab, close on Escape and return focus to the opener. Checked in desktop Chrome with DOM and accessibility-tree checks; no real screen reader or phone was available. See TOUCH-14 and the README accessibility checks.

### Marks used in this document

| Mark | Meaning |
| --- | --- |
| `[D]` | **Device-only.** Must be run on a physical phone. No desktop substitute. |
| `[D-M]` | **Device-only, deeper inspection needs a Mac.** On iPhone, JavaScript console, service worker and IndexedDB inspection need macOS Safari Web Inspector. Without a Mac, record "not inspected" instead of pass. Android inspection needs a computer with Chrome and USB debugging. |
| `[C]` | Computer pre-check. Can be done before the phone tests. |
| PASS / FAIL / BLOCKED / NOT RUN | Use these results in the record sheet. Do not use PASS for an item you could not observe. |

All numbered checks in section 3 are **device-only** and carry `[D]` or `[D-M]` in the checkbox line.

---

## 1. Test setup

### 1.1 Devices and browsers

Use at least one Android phone and one iPhone.

| Device | Minimum test configuration | Optional extra coverage |
| --- | --- | --- |
| Android phone | Current Chrome from Google Play, HTTPS URL, normal profile (not Incognito) | Samsung Internet or Edge; a small/older phone (about 360 CSS px wide) |
| iPhone | Current iOS Safari, HTTPS URL. Test the oldest iOS version you support if you can | Small iPhone (for example iPhone SE size); iOS large-text or display-zoom setting |

All browsers on iPhone use WebKit. Test Safari first. Do not use an in-app browser opened from a mail, chat or social app for install tests.

### 1.2 Build and URL

1. Put the release on the HTTPS URL you plan to use (for example `https://<user>.github.io/SokeriPregnant/`). Local `http://127.0.0.1` works on a computer only and is not a phone test.
2. Record the URL, app version, service worker `VERSION`, device model, OS version, browser version, tester and date.
3. Use a **staging URL** for the service worker update test (OFF-07). Do not change production `VERSION` just to test updates.
4. If you change any app file, bump `VERSION` in `sw.js` before deploying. The browser keeps the old cache until the new service worker activates.

### 1.3 Test kit and state

Prepare these before starting. Use **fictional data only**. Do not put real health data on a shared test phone.

| Item | How to prepare |
| --- | --- |
| Small Libre CSV | Save the fixture in Appendix A as `sp-libre-small.csv` |
| Turkish semicolon CSV | Save the second fixture in Appendix A as `sp-turkish-semicolon.csv` |
| Large CSV (100,000 rows) | Run the generator command in Appendix A and save `sp-large-100k.csv` to the phone |
| Valid JSON backup | Import the small CSV in the app, export raw JSON (Data → Export raw JSON), and copy the file to the phone |
| Invalid JSON | A text file `sp-invalid.json` containing `{"app":"Wrong"}` |
| Test PIN | Pick a throwaway PIN such as `2468`. It protects fictional test data only |
| Test phone number | Use a non-emergency number for the `tel:` dialer check. Do not place a real emergency call |

**Clean state before each platform pass:**

- Uninstall the installed app or remove its home-screen icon.
- Clear the site data for the app URL in the browser.
- On Android Chrome: Chrome menu → Settings → Site settings → All sites → SokeriPregnant → Delete and reset (or use the site information icon in the address bar).
- On iPhone: Settings → Safari → Advanced → Website Data → remove entries for the app URL. Also delete the home-screen icon if it exists.

**Test-data date note:** the fixtures use dates in 2025 and March 2026. At the time of writing, "Last 30 days" will not show them. In the app, choose period **Custom** and a range that covers the fixture date, or check the reading count on the Data page. For print tests with full charts, load sample data (Settings → Load sample data) after CSV tests are finished.

### 1.4 Evidence and bug record

For each failure, record:

- Check ID, device model, OS version, browser version, installed mode or browser tab, online or offline.
- What you tapped, what you expected, what happened. Add a screenshot or screen recording where the failure is visual (clipping, print layout, dialer).
- Console text when available. On iPhone without a Mac, write "console not available".
- Result: PASS, FAIL, BLOCKED or NOT RUN.

---

## 2. Computer pre-checks before the phone pass

- [ ] **C-01 [C]** From the project folder, run `node js/tests.js`. Expected: 38 passed, 0 failed.
- [ ] **C-02 [C]** Open `tests.html` over a local HTTPS or localhost server in Chrome. Expected: 38 passed, 0 failed.
- [ ] **C-03 [C]** In Chrome DevTools device mode at 390 × 844, check onboarding, each view, the CSV mapping dialog and the summary screen. Check the browser console is clean and no external requests appear in the Network panel.
- [ ] **C-04 [C]** Check the print preview in Chrome at A4 portrait using sample data. Expected: one page with all sections and both footer lines. This preview does not prove Android or iPhone print results.
- [ ] **C-05 [C]** Confirm every file in `APP_SHELL` in `sw.js` exists and returns 200 on the deployed URL. A single missing file makes `cache.addAll` fail and breaks offline start.
- [ ] **C-06 [C]** Confirm `VERSION` in `sw.js` is the version you intend to ship, and that `manifest.json` and all four PNG icons load from the deployed URL.

---

## 3. Device QA checklist

### A. PWA install

#### Android (Chrome)

- [ ] **INST-A1 [D]** With the browser in a clean state, open the HTTPS URL online. Chrome menu must offer **Install app** (or the install icon in the address bar). Install it. Expected: the app appears on the home screen and in the app drawer as SokeriPregnant.
- [ ] **INST-A2 [D]** Launch from the icon and from the app drawer. Expected: standalone window, no address bar, no browser tabs, app name in the recent-apps card.
- [ ] **INST-A3 [D]** Check the icon and launch appearance: the icon is the teal drop, not a generic globe or a screenshot; the maskable icon is not visibly cut off in round, square or squircle masks; the splash/background is close to `#F7F6F2`.
- [ ] **INST-A4 [D]** Long-press the icon → App info (or App details). Expected: SokeriPregnant appears as an installed web app and can be uninstalled there. If only "Remove shortcut" exists, record FAIL for install.
- [ ] **INST-A5 [D]** First launch after install shows onboarding in Turkish (or the language you selected while testing), and accepting it opens the Home empty state. Wait for one full load before continuing.
- [ ] **INST-A6 [D]** Optional: repeat INST-A1 and INST-A2 in Samsung Internet or Edge if you support those browsers. Record the browser name.

#### iPhone (Safari)

- [ ] **INST-I1 [D]** Open the HTTPS URL in Safari, not in an in-app browser. Tap **Share → Add to Home Screen → Add**. Expected: the icon and name appear on the Home Screen. iOS has no install banner or install prompt; do not mark missing prompt as a bug.
- [ ] **INST-I2 [D]** Launch from the Home Screen icon. Expected: full-screen standalone app with no Safari address bar or toolbar. Check the top bar is below the status bar / Dynamic Island and the first heading is not covered.
- [ ] **INST-I3 [D]** Check the Home Screen icon and label. Expected: a sharp app icon, not a blank tile or page screenshot. The label may shorten to "SokeriPreg…" on the Home Screen; that is normal iOS truncation.
- [ ] **INST-I4 [D]** Storage sharing check: before adding to the Home Screen, add one manual reading in Safari. Add the app to the Home Screen, open it, and check whether that reading is present. Then add a different reading in the installed app and check whether it appears in Safari. Record the result. The app has no cross-container sync; this test decides which guidance applies (see F1).
- [ ] **INST-I5 [D]** After installing, open the app once online and wait for the first screen to finish loading. Offline start cannot work before this first successful load.
- [ ] **INST-I6 [D]** Optional: delete the Home Screen icon, clear Safari website data, re-add the app. Expected: fresh onboarding and empty data. This confirms clean reinstall works.

### B. Offline start and updates

- [ ] **OFF-01 [D]** Install the app and open it online once. Navigate to Home. Turn on Airplane Mode and turn off Wi-Fi and mobile data. Fully close the app from the recent-apps view. Launch it from the Home Screen icon. Expected: the app opens to its normal UI from the icon, with no browser offline page and no missing-file error.
- [ ] **OFF-02 [D]** While still offline, open every view: Home, Daily trace, AGP, Calendar, Weekly, Compare, Appointment summary, Data, Settings and Urgent symptoms. Expected: each view opens, charts draw and navigation works.
- [ ] **OFF-03 [D]** While offline, add a manual reading, add or edit a range profile, and import `sp-libre-small.csv` from local storage. Fully close and relaunch the app offline. Expected: the new data is still present. Remove sample data first if it is loaded; sample data blocks import.
- [ ] **OFF-04 [D]** While offline, restart the phone. After unlocking the phone, keep Airplane Mode on and launch the app from its icon. Expected: normal offline start. If this fails, record whether the phone had been rebooted before the app was launched online at least once.
- [ ] **OFF-05 [D-M]** Deep inspection: on Android, connect USB debugging and inspect the installed app with Chrome DevTools; on iPhone, use macOS Safari Web Inspector. Expected: one cache named `sokeripregnant-vX.Y.Z` with 19 entries, and an activated service worker controlling the page. If you cannot inspect, write "not inspected".
- [ ] **OFF-06 [D]** Leave the app closed for at least 24 hours (or open other apps and fill storage moderately), then launch it offline again. Record if data or the app shell was lost. This is an iOS storage-eviction risk that code cannot fully remove.
- [ ] **OFF-07 [D-M]** Update test on staging: bump `VERSION` in `sw.js` (for example `v1.0.6` → `v1.0.7`) and deploy a harmless visible text change. Launch the installed app online and close it fully. Reopen it twice. Expected: the new version appears after one or two full restarts. On Android, also verify the old `sokeripregnant-*` cache is gone. On iPhone without a Mac, use the visible text change as evidence and mark deep cache cleanup "not inspected".
- [ ] **OFF-08 [D]** After OFF-07, repeat OFF-01. Expected: the updated version still starts offline.

### C. CSV import from phone storage

- [ ] **CSV-01 [D]** Save `sp-libre-small.csv` to the phone: on Android to Downloads or Google Drive; on iPhone to On My iPhone or iCloud Drive in the Files app. In the app open Data → CSV import → Choose file. Expected: the system file picker opens and the file can be selected.
- [ ] **CSV-02 [D]** Check the mapping step: layout badge, detected delimiter, header row, total rows, first 10 preview rows, and horizontal scrolling of the preview table. Expected: Libre layout is detected, Record Type filter is `0`, and the preview fits by scrolling inside its box without widening the page.
- [ ] **CSV-03 [D]** Change one mapping value (for example unit or timestamp format) and check the preview updates. Change it back. Expected: preview statuses change correctly.
- [ ] **CSV-04 [D]** Tap Cancel on the mapping step. Return to Data and check the reading count. Expected: no readings added and no partial import.
- [ ] **CSV-05 [D]** Import `sp-libre-small.csv`. Expected result: **8 new readings, 0 duplicates skipped, 4 rows ignored** (1 non-glucose/scan row, 1 empty glucose, 1 non-numeric, 1 outside 20–600 mg/dL). Check 8 + 0 + 4 = 12 data rows.
- [ ] **CSV-06 [D]** Import the same file again. Expected result: **0 new readings, 8 duplicates skipped, 4 rows ignored**. Total reading count must not change. Repeat on both phones.
- [ ] **CSV-07 [D]** Import `sp-turkish-semicolon.csv` (UTF-8; add a BOM if your editor supports it). Expected: semicolon delimiter, separate Date and Time columns, mmol/L inferred, and **3 new readings** at 5.4, 5.8 and 6.1 mmol/L; **2 ignored** (1 empty, 1 non-numeric). Units in the app can stay mg/dL; stored values display as about 97, 104 and 110 mg/dL.
- [ ] **CSV-08 [D]** Import `sp-large-100k.csv` on a clean data set (or after CSV-07; its dates do not overlap). While it runs, check that the progress bar advances, the percentage text changes and the app does not freeze. Record the total time. Expected result: **100,000 new readings, 0 duplicates, 0 ignored**. Check 100,000 + 0 + 0 = 100,000 rows. After it finishes, open Data and scroll the entries list; the app must stay responsive.
- [ ] **CSV-09 [D]** Large-file interruption risk: start a fresh re-import of the large file, then lock the phone or switch to another app for about 30 seconds, and return. Expected: the import finishes or the app remains usable; the reading count stays consistent. If it stalls, record whether the dialog is stuck and whether a re-import deduplicates correctly. Use a fresh app state for this test if needed.
- [ ] **CSV-10 [D]** Tap Cancel during the "Analyzing" step of a large file. Expected: analysis stops, the dialog closes, and no data changes. The Cancel button is not available while readings are being saved (importing). If the button does nothing, record FAIL and see F3.
- [ ] **CSV-11 [D]** Repeat CSV-01 from a cloud provider: Google Drive on Android (if installed) and iCloud Drive on iPhone. If the CSV is greyed out, record the provider name and exact screen. On My iPhone / Downloads working is acceptable for baseline; cloud-provider blocking is a fix item.
- [ ] **CSV-12 [D]** While offline (Airplane Mode), import `sp-libre-small.csv` on a fresh state. Expected: import works fully offline. (Can be combined with OFF-03.)

### D. App lock and privacy

- [ ] **LOCK-01 [D]** With the small CSV imported (real data mode, sample off) and a range profile saved, export a raw JSON backup. Then Settings → App lock → turn on lock with test PIN `2468`. Measure how long encryption takes. Expected: busy state is visible, encryption completes without freezing, stats stay unchanged, and Settings shows "App lock is on" with the AES-GCM + PBKDF2 pill.
- [ ] **LOCK-02 [D]** Tap **Lock now**. Expected: lock gate replaces the app; no numbers or tabs are visible behind it. Enter a wrong PIN. Expected: friendly error, no data shown. Enter the correct PIN. Expected: data is intact.
- [ ] **LOCK-03 [D]** With lock on, fully close the app and relaunch it from the icon. Expected: the lock gate appears before any reading, chart or profile. Unlock and verify data.
- [ ] **LOCK-04 [D]** Set auto-lock to 1 minute. Leave the app open without touching it for about 70–80 seconds. Expected: it locks without a tap. Unlock, tap around, then wait again. Expected: taps reset the idle timer.
- [ ] **LOCK-05 [D]** Keep auto-lock at 1 minute. Open the app, background it for about 20–30 seconds, and return. Expected: still unlocked, and the idle timer starts again from your return (current design). Background it for more than 60–70 seconds and return. Expected: lock gate appears.
- [ ] **LOCK-06 [D]** App-switcher privacy check: with lock on, background the app and open the recent-apps / app-switcher view. Expected: the preview shows only the app icon and "SokeriPregnant" on a plain background, with no glucose numbers, charts or questions. The cover is drawn when the page loses focus or becomes hidden; record any numbers still visible in the OS thumbnail and how long they stay. Also check with a dialog open when backgrounding.
- [ ] **LOCK-07 [D]** Use the header "Hide numbers" toggle. Check Home (big numbers, metrics, range panel), Daily trace detail, AGP text, Data entries, CSV preview and Summary. Expected: values, percentages, counts and time are masked with dots; dates and labels remain readable. Reload the app. Expected: hide-numbers persists; lock gate shows no numbers while locked.
- [ ] **LOCK-08 [D]** With lock on and Airplane Mode enabled, fully close and relaunch the app. Unlock with the PIN. Expected: lock gate and unlock both work offline; WebCrypto does not need a network.
- [ ] **LOCK-09 [D]** Change the PIN, lock again and unlock with the new PIN. Then disable lock with the current PIN and relaunch. Expected: no lock gate after disabling. Optional, but confirms both flows.
- [ ] **LOCK-10 [D]** Only on disposable test data or after a backup: on the lock gate open "I forgot my PIN" and reset. Expected: warning, confirmation, encrypted data deleted, onboarding shown. Do not run this on data you need.
- [ ] **LOCK-11 [D-M]** Inspect stored data while lock is enabled (Android DevTools or Mac Safari Web Inspector). Expected: the saved record has `format: "encrypted"` with `salt`, `iv`, `ciphertext` and `iterations`, and no readable glucose values. If you cannot inspect, write "not inspected".

### E. Appointment summary and print

Preparation: load sample data or import the small CSV and set a custom period. For a full sheet with all charts, sample data is easiest. Type 2–4 short questions in the questions box and wait at least one second before printing.

- [ ] **PRINT-01 [D]** From the Summary screen, tap **Print / save as PDF** inside the installed app. Expected: the OS print or PDF panel opens. On Android, check the preview and choose **Save as PDF**. On iPhone, check the print preview and use **Save to Files** (or Share → Save to Files) to store a PDF; AirPrint is optional. **Known risk:** `window.print()` may not open the print panel from an iPhone Home Screen app on some iOS versions. Record exactly what happens, including whether it works in a Safari tab.
- [ ] **PRINT-02 [D]** Open the saved PDF. Check paper size A4 portrait and page count. Expected for typical data and 2–4 short questions: **exactly one page**. Check all sections are present and not cut: title, generated date, period, range profile(s), in-range/below/above and other stats, AGP, weekly chart, questions and footer.
- [ ] **PRINT-03 [D]** Check the footer on the printed page. Expected: both lines are visible: "Generated locally by SokeriPregnant. Not medical advice." and "Talk to your care team about these numbers." If sample data is active, the sample watermark must also print.
- [ ] **PRINT-04 [D]** Check chart rendering on paper/PDF: target band, percentile bands, stacked bar patterns and labels are visible. If background colors are missing, check whether the print dialog has a "Background graphics" option; patterns must not be the only way to read the chart (text labels must remain). Record washed-out or unreadable output.
- [ ] **PRINT-05 [D]** Check long questions: enter about 10 lines of text and print again. Record the page count. One page is expected for normal notes; record whether long notes spill to a second page (see F5 before changing anything).
- [ ] **PRINT-06 [D]** After closing the print panel, return to the app. Expected: Summary is still open, questions remain, and the app is responsive. Fully close and relaunch the app after waiting one second. Expected: typed questions persisted.
- [ ] **PRINT-07 [D]** With Airplane Mode on, print the summary to PDF. Expected: print preview and PDF save work offline. No network is needed.
- [ ] **PRINT-08 [D]** Check special states: (a) with no range profile, print the summary; raw/percentile content appears and range percentages are left out as described. (b) With hide-numbers on, check whether the print preview also masks numbers (dots). Record the result; do not print real data in public.

### F. Touch behaviour

- [ ] **TOUCH-01 [D]** Scroll Home, Settings, Calendar and Summary with one finger. Expected: smooth vertical scrolling, no horizontal page wobble, no sticky top bar covering focused content. Open a long dialog (CSV mapping or profile edit); the dialog body scrolls, and header close button and bottom action buttons stay reachable.
- [ ] **TOUCH-02 [D]** Open the menu drawer by tapping the menu button on a phone-sized screen. Expected: drawer opens, scrim and a nav item close it, the page scrolls to the top, and the urgent-symptoms link at the bottom is reachable, including in landscape.
- [ ] **TOUCH-03 [D]** Open Daily trace on a day with readings (sample data works). Tap a CGM point. Expected: the point is highlighted and the detail box shows exact value, time and source. Tap a fingerstick diamond and another point. Expected: detail updates each time. On a dense day, record whether points are too small to select reliably.
- [ ] **TOUCH-04 [D]** Swipe over the Daily trace chart, starting in the middle of the chart, not at the screen edge. Expected: swipe left (finger moves right to left) goes to the next day; swipe right goes to the previous day. A short swipe (less than about 60 px) or a mostly vertical/diagonal swipe must not change the day. Back-swipe on the first/earliest day and forward-swipe on today must not go beyond the limit. Record if point selection fires together with a day change, or if the page scrolls instead of changing day.
- [ ] **TOUCH-05 [D]** Edge-swipe check on both phones: repeat TOUCH-04 starting in the outer 24 px near the left or right screen edge. Expected: the day does not change (the app ignores starts in this edge strip). On iPhone, the app must not navigate back/forward, leave the app, or open a system gesture sheet. Also check that vertical bounce/overscroll does not move the sticky header.
- [ ] **TOUCH-06 [D]** Android Back check: open the menu, press Back. Open a dialog, press Back. Open the CSV wizard, press Back. Start a large import and press Back while it is saving. Expected: Back closes the open menu or dialog first, and only then leaves the app. It must not cancel an import that is already saving. Verify the system Back gesture and the Back button, then reopen menus/dialogs several times and confirm Back does not need extra presses.
- [ ] **TOUCH-07 [D]** Check touch target sizes visually and by tapping: top-bar buttons, prev/next day arrows, Calendar day cells (try the smallest supported phone width), modal close ×, checkboxes/radios, profile edit/delete, reading edit/delete, and CSV Cancel/Import buttons. The app now sets 44 px targets for `.icon-action`, `.modal-close`, `.btn-small`, checkbox rows and calendar cells at 360 px wide (at narrower widths the calendar can scroll inside its box). WCAG 2.2 AA minimum is 24 px; the project's own target is 44 px. Check a very narrow 320 px phone and the in-app large-text mode for any control that is still hard to hit.
- [ ] **TOUCH-08 [D]** Rotate the phone to landscape on Home, Daily trace, Calendar and an open dialog. Expected: no clipped controls, no horizontal page scroll, charts remain usable, dialog actions stay reachable. Rotate back; check the view is still usable.
- [ ] **TOUCH-09 [D]** Safe-area check on iPhone (notched or Dynamic Island model) and a gesture-navigation Android phone: verify the top bar is below the status bar, the bottom of the page and sticky toast sit above the home indicator/gesture bar, and the menu drawer's urgent link and dialog action buttons are not under the system gesture area. Safe-area insets are applied in CSS to the top bar, main content, drawer, gate, dialog actions and toast. `env(safe-area-inset-*)` is zero in desktop testing, so the real notch and home-indicator spacing must be checked on the phone.
- [ ] **TOUCH-10 [D]** Small screen and large text: test a 320–360 px wide phone or use OS display zoom. Also turn on in-app large text (118%) and, separately, a larger OS font size. Expected: Home big numbers, period selector, range panel, Calendar cells, CSV mapping preview and Summary controls do not clip or force page-wide horizontal scrolling. Tables and wide charts may scroll inside their own boxes.
- [ ] **TOUCH-11 [D]** Inputs and keyboard: open the profile editor. Expected: glucose fields open a decimal keyboard (not a full alphabetic keyboard), date fields open the date picker, and the keyboard does not cover the focused field or the Save button (you can scroll to them). Repeat for manual reading entry, lock PIN (password keyboard), emergency number (telephone keyboard) and questions textarea. Typing in an input must not zoom the page on iPhone.
- [ ] **TOUCH-12 [D]** Tap feedback: buttons show a visible pressed/focus state; no control needs a double tap; no hover background sticks after a tap. On Calendar, tapping a day with data opens that day's trace, and empty/future days behave as designed.
- [ ] **TOUCH-13 [D]** Urgent-symptoms dialer check: change the emergency number in Settings to a non-emergency test number (or keep 112 but do not place the call). Open Urgent symptoms and tap the call button. Expected: the phone dialer opens with the number filled in; the call is not placed automatically. Cancel the dialer. Repeat from the lock-screen/onboarding urgent link. If no dialer opens, record FAIL.
- [ ] **TOUCH-14 [D]** Optional screen-reader smoke test (TalkBack on Android, VoiceOver on iPhone): unlock gate controls are reachable; chart summaries are announced once; Daily trace is one tab stop with Left/Right/Home/End moving between readings and Previous/Next day changing the day; CSV import start, progress milestones and result are announced; dialogs keep focus inside and return focus to the opener. This is device-only and needs a person who uses a screen reader for a full pass.

### G. Combined device-only checks

- [ ] **COMBO-01 [D]** In one session on each phone: go offline, add a manual reading, import `sp-libre-small.csv`, lock the app, unlock it, open Summary and save a PDF, fully close the app, relaunch offline and verify the data. Expected: every step works without network and data survives.
- [ ] **COMBO-02 [D]** After all tests, uninstall the app and clear browser site data. Reinstall from the HTTPS URL and confirm onboarding appears with no leftover test readings. Expected: clean state; no server copy exists.

---

## 4. Fix instructions by failure

Use this section only after a check fails. After any app change: bump `VERSION` in `sw.js`, redeploy, clear or update the installed app as described in OFF-07, and repeat the failed check plus OFF-01. Do not weaken safety or privacy rules to make a check pass.

### F1. Install failures

| Observed | Likely cause | Fix |
| --- | --- | --- |
| Android Chrome has no **Install app**, only "Add to Home screen" | App does not meet install criteria, or the site was opened offline/Incognito, or service worker is not controlling | Verify HTTPS, `manifest.json` loads with 200 and valid JSON, `start_url` and scope resolve to the subfolder, all four PNG icons return 200 with the declared sizes, and `sw.js` registers and activates. Clear site data, load online once, then reload and check the menu again. The app has no custom install button or `beforeinstallprompt` handler, so the browser menu is the expected entry point. |
| App installs but opens with browser bars | Installed as a shortcut, or manifest `display` not applied | Check `manifest.json` has `"display": "standalone"`. Remove the shortcut and install again from the browser menu. On iPhone, remove the icon and re-add it after any manifest change. |
| Android installed icon looks wrong or maskable icon is clipped | Maskable icon uses the regular artwork too close to the edge, or old icon cached | Confirm `manifest.json` uses the maskable PNGs for `purpose: "maskable"` and the regular PNGs for `purpose: "any"`. Regenerate icons as described in README section 6. Bump `sw.js` `VERSION`, reinstall, and check again. |
| iPhone icon is blank, blurry or a screenshot | `apple-touch-icon` failed to load, or iOS captured a stale icon | Confirm `./icons/icon-192.png` loads over HTTPS. For a sharper icon, add a 180×180 PNG as `apple-touch-icon.png`, update the `<link rel="apple-touch-icon">` in `index.html`, add it to `APP_SHELL` in `sw.js`, and bump `VERSION`. Delete the old icon, clear Safari site data and re-add. |
| iPhone standalone content sits under the status bar/notch | Safe-area inset missing or cached old CSS | Keep `viewport-fit=cover` in `index.html`. Check `.topbar` uses `padding-top: max(0.55rem, env(safe-area-inset-top))`; if content still overlaps, increase the inset or add an equivalent top padding on the standalone layout. Bump `VERSION` and re-test in installed mode. |
| Data saved in Safari does not appear in the iPhone Home Screen app (or the reverse) | iOS can keep separate website data for Safari and Home Screen web apps | Code cannot merge the two stores. Update the install instructions (README section 8 and any in-app text) to say: install first, then enter/import data in the installed app. To move existing data, export raw JSON from the source container and import it in the other container. Record this behavior in the test report. |

### F2. Offline start and update failures

| Observed | Likely cause | Fix |
| --- | --- | --- |
| Installed app shows a browser offline error | Service worker was never installed, or the app was never fully loaded online | First open must be online over HTTPS and allowed to finish. Confirm `navigator.serviceWorker` is available, the browser is not in private/Incognito mode, and `sw.js` is served from the same scope as `index.html`. On iPhone, use normal Safari and add the app after the first online load. |
| Some views or icons are missing offline; console shows a failed cache entry | One or more paths in `APP_SHELL` are missing or use a wrong relative path, so `cache.addAll` fails as a whole | Compare every path in `APP_SHELL` (`sw.js`) with the deployed files. Use relative paths with `./`. Confirm each URL returns 200 in an incognito desktop tab. Fix paths, bump `VERSION`, reload online twice, then reinstall if needed. |
| Offline start works on Android but not on iPhone | SW not yet active on iOS, storage evicted, or stale installation | Keep the app open online until the first screen is fully shown. Close it fully, reopen once online, then repeat OFF-01. If it still fails with a Mac, inspect the service worker in Safari Web Inspector. Confirm iOS is not blocking storage in private mode. |
| App stays on the old version after deploy | Cache-first service worker is serving the old cache; new worker not yet activated | Confirm `VERSION` in `sw.js` was increased. Close the app fully and reopen twice. If it still does not update, check that every `APP_SHELL` URL is valid on the new deploy, because a failed install leaves the old worker active. |
| Old cache remains after update | New worker not activated, or a different cache prefix was used | Keep cache names starting with `sokeripregnant-`; the `activate` handler deletes other caches with that prefix. Verify activation with Android DevTools or Mac Safari Web Inspector. |
| Data or app shell lost after days on iPhone | iOS storage eviction under storage pressure | No code fix can guarantee retention. Keep the existing warning in README and the backup advice. Optionally add a one-time `navigator.storage.persist()` request during onboarding to ask the browser for persistent storage; treat it as best-effort and re-test OFF-06. Never describe data as guaranteed. |

### F3. CSV import failures

| Observed | Likely cause | Fix |
| --- | --- | --- |
| CSV is greyed out in the iPhone picker for a cloud provider, but works from On My iPhone | Provider reports a MIME type or UTI not covered by the `accept` list | Use On My iPhone or iCloud Drive as the documented workaround. If this is common, broaden `accept` on `#csvFile` in `js/app.js` (currently `.csv,text/csv,text/plain,.txt`) or remove the `accept` filter and validate after selection. Bump `VERSION` and re-test CSV-01 and CSV-11. |
| Tapping Cancel during "Analyzing" does nothing | In the v1.0.3 fix, `renderCsvWizard` was changed to block closing only while `importing`, and `closeModal` now terminates the wizard worker. If it still fails, the old cache or an older build may be running, or the button is being tapped during saving | Confirm the installed app is using cache `sokeripregnant-v1.0.3` or newer (OFF-07). Check `busy` in `renderCsvWizard` returns true only when `wizard.stage === 'importing'`, and `closeModal` calls `disposeWizard()` when not preserving the wizard. Re-test CSV-10, then import a small file to confirm the wizard still works. Bump `VERSION` after any change. |
| Large import stalls or the dialog hangs after locking the phone or switching apps | The OS suspends the Web Worker while backgrounded | Check first whether the import finishes after returning; data is only merged after the worker resolves, so a hung worker should not leave partial rows. If it stays stuck, allow closing and retrying; deduplication makes a retry safe. For a code fix, acquire a screen wake lock during import where supported (`navigator.wakeLock.request('screen')`) and release it at the end, or split mapping into chunks saved incrementally with the same timestamp + source dedupe. Test on both phones. |
| CSV expands the page horizontally on a phone | Preview table has a large minimum width and its scroll box is not containing it | Confirm `.csv-preview-scroll { overflow-x: auto; }` and `.csv-preview-scroll table.data { min-width: 660px; }` still apply. Check the mapping dialog for any unwrapped wide fields; keep the table scroll inside its border and do not reduce font size below readable. Re-test TOUCH-10. |
| All rows are skipped or dates are wrong | Wrong timestamp column, date format, timezone or record filter; timestamp crosses DST or uses UTC | Correct the choices in the mapping step and watch the preview. If auto-detection is wrong for a vendor, fix `detectCsvLayout` or the header keywords in `js/csv-core.js`, add a fixture test in `js/tests.js`, then bump `VERSION`. |
| Re-import creates duplicates | Timestamps parsed differently between imports, or source is not `cgm` | Confirm the same mapping (especially timezone and format) is used both times. Dedupe key is timestamp + source (`ts|cgm`). If the first import was manual or "all", the keys differ by source; that is expected. |
| Import is blocked | Sample data is active | Remove sample data from the banner or Settings first. This is intentional; do not bypass it. |

### F4. App lock and privacy failures

| Observed | Likely cause | Fix |
| --- | --- | --- |
| App lock cannot be enabled or shows "WebCrypto not supported" | Page is not in a secure context, or the browser lacks WebCrypto | Use the HTTPS URL, not a plain HTTP LAN address. Confirm `window.crypto.subtle` exists. Do not enable a fake or plaintext-only fallback; the app must keep showing the honest unavailable message if WebCrypto is missing. |
| Unlock or enable takes many seconds | PBKDF2-SHA256 with 600,000 iterations is intentionally slow, especially on older phones | Measure and record the time; this is expected work, not a freeze. The button should show the busy text and be disabled. If it is unacceptable on a supported old phone, lower the iteration count only as a deliberate, documented security tradeoff and keep it at or above the 100,000 minimum enforced in `unlockRecord`. Existing records store their own iteration count, so do not remove that logic. Re-test LOCK-01 and LOCK-08. |
| App still shows data after Lock now, or after relaunch | State not cleared, or plaintext record was saved while lock was on | Check `lockApp()` clears `state` and `keyInfo` and calls `showLockGate()`; check `persist()` uses `ST.sealState` whenever `keyInfo` exists. Inspect storage with developer tools to confirm `format: "encrypted"` and no plaintext readings. Fix the enable/unlock flow so `keyInfo` is always set after enabling. Never keep a readable copy in localStorage as a fallback when lock is enabled. |
| App-switcher preview shows numbers (LOCK-06) | The OS may take the thumbnail before the page's blur/visibility event runs, or the privacy cover is not showing | In v1.0.3, `#privacyShield` (a top-layer `<dialog>`) is shown by `beginAway()` on `blur` and `visibilitychange` and stays until `endAway()` either unlocks the UI or completes `lockApp()`. Confirm the dialog exists in `index.html`, the CSS still styles `dialog.privacy-shield[open]`, and the listeners are registered. A phone that snapshots before any page event cannot be fully controlled by web code; if numbers appear in the thumbnail, document it as a limitation and keep auto-lock. Re-test LOCK-06 with and without an open dialog. |
| Auto-lock does not fire after returning from background | Timer was suspended while hidden and the return path did not lock | Check the `visibilitychange` handler: it records `lastHiddenAt` when hidden and calls `lockApp()` when the away time exceeds `autoLockMinutes`. Confirm `autoLockMinutes` is saved as a number and the setting is not `0` (off). If the app was force-closed, boot must show the gate from the encrypted record. Re-test LOCK-04 and LOCK-05. |
| Auto-lock fires immediately after a short app switch | Idle timer counted time while the app was in the background | Current code resets `lastActivity` on return. Verify it runs when the app becomes visible and `gateMode` is null. Keep the intended behavior: short background trips do not lock; trips longer than auto-lock do. |
| "Hide numbers" misses a value | A view formats the value directly instead of using the hidden-aware helpers | Use `fNum`, `fG`, `fGU` and `fPct` in `js/app.js`, and pass `hide: hidden()` to chart renderers in `js/charts.js`. Search for raw `mgdl` or numeric output in view templates. Re-test LOCK-07 across all listed views. |
| Forgot-PIN reset destroys data unexpectedly | Expected behavior; encrypted data has no recovery key | Keep the warning and two-step confirmation. Never test on real data. Ensure the setup dialog still offers the unencrypted JSON backup download before enabling. |

### F5. Print summary failures

| Observed | Likely cause | Fix |
| --- | --- | --- |
| Print button does nothing in the iPhone Home Screen app | WebKit may not open the print panel from standalone web apps on some iOS versions; `window.print()` is the only current path | First test the same button in a Safari tab. If it works in Safari but not standalone, add a clear fallback message in the Summary view for installed iOS: tell the user to export a raw JSON backup, open the app in Safari and import it there, or print from a computer. Do not claim PDF export works in standalone. A reliable in-app PDF export would need new code and its own device QA. Update README limitations and re-test PRINT-01 on both phones. |
| Print opens on Android but there is no PDF option | Android print service selection differs by vendor | In the Android print panel choose "Save as PDF" from the printer/destination list. If no PDF service exists, install or enable one from the system print settings; this is outside the app. Record the device result. |
| PDF has two pages or content breaks in the middle | Content is taller than the A4 printable area; print CSS sizing too generous, or long questions | Check the `@media print` block in `styles.css`: `@page` is A4 portrait with 9 mm / 11 mm margins, chart SVGs are capped (`56 mm` and `50 mm`), sections use `break-inside: avoid`. Reduce chart height, section margins or font sizes slightly if typical data spills. For long questions, either accept a second page or show a short note in README that unusually long notes can add a page; do not silently delete the user's text. Bump `VERSION` and re-test PRINT-02 and PRINT-05 on both phones, since print engines differ. |
| Charts or footer are cut off at the bottom | Last section does not fit, or footer is pushed off | Reduce spacing above the footer, keep the footer in normal flow (not fixed), and check `.print-section` break rules. Confirm the questions box and footer are inside the `.print-sheet` article. Re-test. |
| Background colors, target bands or patterns are missing on paper/PDF | Print engine dropped backgrounds, or "Background graphics" is off | Check `print-color-adjust: exact` and `-webkit-print-color-adjust: exact` are still present. On phones, enable the print dialog's background option when available. Do not rely on color alone: keep the existing text labels, legends and patterns. If patterns vanish, strengthen chart borders/line strokes in print CSS so bands remain distinguishable. Re-test PRINT-04. |
| Questions are missing or stale in the PDF | The print sheet was built before the latest text was rendered, or the save debounce did not flush | The input handler updates `state.questions` and the print sheet immediately. In v1.0.3, `focusout` on `#questionsBox` and the Print button also call `persist()`. If text is still missing, confirm the typed text is in the Summary view before printing, and check those handlers in `js/app.js`. Re-test PRINT-06 on both phones. |
| Sample watermark is absent | Sample data is not active, or the date/period changed | Confirm the banner and page watermark are visible before printing; `buildPrintSheet` adds the watermark when `vd.isSample` is true. If the banner is absent, sample data is not active. |
| Page size is Letter or scaled differently | Printer or region defaults, or `@page size: A4` not honored | Choose A4 in the print dialog. If content is clipped on Letter, record the printer/region; keep A4 as the documented design and note the limitation in README if it matters for your users. |

### F6. Touch and layout failures

| Observed | Likely cause | Fix |
| --- | --- | --- |
| Swipe changes the day and also selects a point, or changes two days at once | A click fires after a swipe, or touchend is processed twice | In v1.0.3, `touchend` sets `lastSwipeAt` when a swipe passes the threshold, and the `.pt` click handler ignores clicks for 350 ms after that. If it still fails, verify on the device that `touchend` fires for the touch and that the click is not coming from keyboard handling. Keep the 60 px horizontal / 60 px vertical limits. Re-test TOUCH-03 and TOUCH-04. |
| Swipe works near the screen edge or triggers system back | Edge touches belong to the system gesture; the app now ignores swipe starts in the outer 24 px | In v1.0.3, `touchstart` ignores starts when `clientX <= 24` or `clientX >= window.innerWidth - 24`. If a mid-chart swipe still conflicts with an OS gesture, check the chart is not at the screen edge and confirm `.trace-wrap { touch-action: pan-y; }` applies. Record any OS gesture that still leaves the app; that part cannot always be blocked. Re-test TOUCH-04 and TOUCH-05. |
| Swipe does not change the day at all, but vertical scroll works | Touch-action conflict, touch starts outside `#traceChart`, or use of a mouse/stylus (swipe listens to touch events only) | Confirm `.trace-wrap { touch-action: pan-y; }` applies and the touch starts inside `#traceChart`. Confirm the handler checks for one touch and that the day did not change because the target day was beyond today. If horizontal moves are cancelled by the browser, test with a slightly smaller threshold (for example 48 px) only after confirming in TOUCH-04. Do not disable vertical scrolling. |
| Android Back closes the app while a menu or dialog is open | In v1.0.3, overlays push one history entry (`pushOverlayHistory`) and UI closes pop it (`releaseOverlayHistory`); the `popstate` handler closes the top overlay. If it still exits, the installed build may be old or the history guard was bypassed | Confirm cache `sokeripregnant-v1.0.3` or newer. Check that `openNav()` and `openModal()` call `pushOverlayHistory`, that `closeNav()`/`closeModal()` release it, and that `pendingHistoryBacks` is not blocking a real Back press. Back must stay blocked while an import is saving. Reopen a menu/dialog several times and test both the gesture and the button. Re-test TOUCH-06. |
| Bottom content sits under the iPhone home indicator, or Android gesture bar | Safe-area insets resolve to zero on desktop, or a new bottom control was added without padding | In v1.0.3, `.main`, `.nav-drawer`, `.gate` and `.modal-actions` use `env(safe-area-inset-bottom)`, and the drawer/gate also use the top inset. If content is still covered on a real phone, check the `.main` desktop media query at 1040 px and any fixed bottom controls added later. Re-test portrait and landscape on TOUCH-09 and TOUCH-08. |
| Page scrolls sideways on a phone, or a card is cut off | A fixed-width child escapes its container; common candidates are chart/table scroll boxes, calendar minimum width, unbroken text or long select options | Reproduce at the same CSS width in desktop responsive mode, then find the element wider than the viewport. Keep wide content inside `.chart-scroll`, `.table-scroll` or `.csv-preview-scroll` with `overflow-x: auto`, set `min-width: 0` on flex/grid children, and allow long text to wrap. Test at 320, 360 and 390 px with normal and large text. |
| Calendar days or small controls are hard to tap | Target sizes may be below 44 px at very narrow widths or after a CSS regression | In v1.0.3, `.icon-action`, `.modal-close` and `.btn-small` use 44 px, checkbox rows have a 44 px minimum height, and at 420 px wide and below the calendar uses a narrower card padding with `min-width: 322px` and small spacing so cells are about 44 px wide at 360 px. On a 320 px phone the calendar scrolls inside `.calendar-scroll`. Check large-text mode and very narrow phones; do not shrink text to fit. Re-test TOUCH-07 and TOUCH-10. |
| A tapped button keeps its hover color | Touch browsers emulate `:hover` | Move hover-only rules under `@media (hover: hover)` in `styles.css` or add an `:active` state for feedback. Re-test TOUCH-12. |
| iPhone zooms the page when an input is focused | Input font size is below 16 px | Inputs already inherit `1rem`; keep `font-size: 16px` or larger on `input`, `select` and `textarea` at phone widths. Do not disable pinch zoom in the viewport meta tag. Re-test TOUCH-11. |
| Keyboard covers the Save button in a dialog | The modal does not scroll the focused field/actions into view above the keyboard | Confirm `.modal-body` has `overflow-y: auto` and the dialog uses `max-height: 92dvh` with the `92vh` fallback. Add bottom padding inside the modal body and call `scrollIntoView({ block: 'nearest' })` on focused fields. Test profile, reading edit, CSV filter and lock forms. |
| Keyboard opens the wrong type for a numeric field | `inputmode` or `type` missing | Keep `inputmode="decimal"` on glucose fields, `inputmode="tel"` on emergency number and `type="date"` / `"time"` on date/time inputs. Fix the specific field in `js/app.js`; re-test TOUCH-11. |
| Call button does not open the dialer | Wrong link scheme, number stripped incorrectly, or an OS restriction | Confirm the link is `<a href="tel:...">` built by `telHref()` from the saved emergency number. Check the number contains at least one digit and only valid characters. Test again with a plain local test number. Do not change the safety text or auto-place a call. |
| Text or numbers are clipped in large-text or small-screen mode | Fixed heights, non-wrapping flex rows or oversized minimum widths | Check `.big-numbers`, `.metric-tile`, `.period-bar`, `.cal-day`, `.print-stat-grid` and CSV preview cells at 320–360 px with large text. Allow rows to wrap, remove fixed heights, and keep numeric values on one line only when they still fit. Re-test TOUCH-10. |

---

## 5. Release gate and record sheet

A device pass is complete only when every mandatory check below is PASS on a physical phone, or has a linked, accepted limitation in README. `[D]` items that were not run stay NOT RUN. Desktop results must not be copied into device columns.

| Area | Mandatory checks | Android | iPhone |
| --- | --- | --- | --- |
| PWA install | INST-A1 to INST-A5, INST-I1 to INST-I3, INST-I5 | [ ] | [ ] |
| Offline start | OFF-01 to OFF-04, OFF-08 | [ ] | [ ] |
| CSV import | CSV-01 to CSV-08, CSV-12 | [ ] | [ ] |
| App lock | LOCK-01 to LOCK-08 | [ ] | [ ] |
| Print summary | PRINT-01 to PRINT-04, PRINT-06, PRINT-07 | [ ] | [ ] |
| Touch behaviour | TOUCH-01 to TOUCH-05, TOUCH-07 to TOUCH-13 | [ ] | [ ] |
| Combined pass | COMBO-01, COMBO-02 | [ ] | [ ] |

**Record sheet (copy one row per check that fails):**

| Check ID | Device / OS / browser | Installed or tab | Online or offline | Expected | Actual | Evidence file | Fix applied / re-test result |
| --- | --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |  |

**Stop-ship failures (fix before release):**

- Cannot install on Android Chrome from the HTTPS URL, or cannot add to Home Screen from iPhone Safari.
- Installed app cannot start offline after one successful online load.
- CSV cancel adds data, or re-importing the same file adds duplicates.
- Lock gate can be bypassed after relaunch, or data remains readable while lock is on.
- Print summary opens and produces no usable PDF on both routes, or loses the required footer lines.
- A primary control cannot be tapped, the dialer link never opens, or content is inaccessible under the system bars.

---

## Appendix A. Test fixtures

### A.1 `sp-libre-small.csv` (Libre-style, comma, metadata rows)

Expected: 12 data rows; first import 8 new, 0 duplicates, 4 ignored; second import 0 new, 8 duplicates, 4 ignored. Ignored reasons: 1 non-glucose (scan, Record Type 1), 1 empty glucose, 1 non-numeric, 1 outside 20–600 mg/dL.

```csv
Glucose Data
Generated,2026-03-01
Device,Serial Number,Device Timestamp,Record Type,Historic Glucose mg/dL,Scan Glucose mg/dL
FreeStyle,123,01-03-2026 08:00,0,98,
FreeStyle,123,01-03-2026 08:05,0,104,
FreeStyle,123,01-03-2026 08:10,0,111,
FreeStyle,123,01-03-2026 08:15,0,109,
FreeStyle,123,01-03-2026 08:20,0,95,
FreeStyle,123,01-03-2026 08:25,0,102,
FreeStyle,123,01-03-2026 08:30,0,118,
FreeStyle,123,01-03-2026 08:35,0,121,
FreeStyle,123,01-03-2026 08:37,1,,112
FreeStyle,123,01-03-2026 08:40,0,,
FreeStyle,123,01-03-2026 08:45,0,abc,
FreeStyle,123,01-03-2026 08:50,0,650,
```

### A.2 `sp-turkish-semicolon.csv` (UTF-8; add a BOM if your editor supports it)

Expected detection: semicolon delimiter, generic layout, separate date and clock columns, `Day.Month.Year` format, unit mmol/L, 5 data rows. First import: 3 new, 2 ignored (1 empty, 1 non-numeric). Values: 5.4, 5.8, 6.1 mmol/L.

```csv
Tarih;Saat;Glukoz (mmol/L);Not
01.03.2026;08:00;5,4;
01.03.2026;08:05;5,8;
01.03.2026;08:10;6,1;
01.03.2026;08:15;;
01.03.2026;08:20;yok;
```

### A.3 Generate `sp-large-100k.csv`

Run this from the project folder with Node (no packages needed). It writes 100,000 valid readings from 1 January 2025, every 5 minutes, with values from 90 to 169 mg/dL.

```bash
node -e "const fs=require('fs');const p=n=>String(n).padStart(2,'0');const out=['Timestamp,Glucose Value (mg/dL)'];const t0=new Date(2025,0,1,0,0,0).getTime();for(let i=0;i<100000;i++){const d=new Date(t0+i*300000);out.push(d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+'T'+p(d.getHours())+':'+p(d.getMinutes())+':00,'+(90+(i*7)%80));}fs.writeFileSync('sp-large-100k.csv',out.join('\n'));console.log('rows',out.length-1);"
```

Expected import: 100,000 new, 0 duplicates, 0 ignored. If the fixture was generated on a computer, copy the file to the phone before CSV-08.

### A.4 Invalid JSON

Save this as `sp-invalid.json` to check friendly error handling (optional for the device pass; Data → Import backup):

```json
{"app":"Wrong"}
```
