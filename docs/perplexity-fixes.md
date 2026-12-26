# EM Evidence | Paediatric HALO QRH: fixes from the Perplexity review

26 December 2026. Works through `docs/perplexity-review-astra.md`, the only review report in `docs/` (there is no `perplexity-security-*.md` file). Nothing has been committed, pushed or deployed.

## Summary

| Result | Findings |
|---|---|
| Fixed, with a test | 8: B01 to B08 |
| Not real | 0 |
| Needs owner decision | 35: C01 to C34 (clinical content) and B09 |

**None of the five critical findings (C01 to C05) is fixed. All are clinical content, so they need your decision, and they should be looked at first.**

- `index.html` was not changed, so no clinical wording has changed and the committed PDF still matches its source.
- There are no database security rules in this project, so there is nothing to publish separately.
- The fixes reach the website and the Android app only when each is next built and released.

## Fixed

Every fault was reproduced in Chrome first. Each test failed before the fix and passes after it. All tests are in `test/web.test.mjs`, under the finding's id.

| ID | Severity | What was wrong and what changed | Files | Confidence |
|---|---|---|---|---|
| B01 | high | After a long scroll, changing tabs left the start of the new card about 1,265 px above the screen. It now stops just below the two fixed bars, in both directions. Opening a page at `#action` had a similar fault (heading hidden behind the bars) and is fixed too. | `build/app.js` | High |
| B02 | high | The amiodarone, atropine and IO boxes under the WETFLAG table were cut off on narrow phones. They now stack. Tested at 320, 360 and 375 px, but not with enlarged system fonts. | `build/web.css` | High |
| B03 | high | Printing a single web card lost text. All 13 two-page procedure cards were affected, including the LAST card's 30 kg example doses. Cards now run on to further sheets, and Action starts on a new sheet. | `build/web.css` | High |
| B04 | medium | With no signal, the PDF button failed without explanation, and the PDF address showed the home page. Both now say the PDF needs signal and link to the offline booklet. A saved copy opens if there is one. | `build/app.js`, `build/sw.template.js`, `build/web.css` | High |
| B05 | medium | Diagrams opened only by tap or click, and Tab could leave the viewer. They now open with Enter or Space, keep focus inside, close with Escape and return focus to the diagram. | `build/app.js`, `build/web.css` | High for keyboard; moderate for screen readers (none was run) |
| B06 | medium | The booklet's Home and Print buttons overlapped on phones. At 600 px and below they now sit above the pages. | `build/build.mjs` | High |
| B07 | medium | Booklet tick-boxes worked only by click. They now work with Tab, Space and Enter, and report their state to screen readers. | `build/build.mjs` | High |
| B08 | low | Searching "debrief" or "STOP 5" did not find the debrief. It now does, and "booklet" finds the booklet. | `build/app.js`, `build/build.mjs` | High |

### Things to know about these fixes

- **B03:** a printed procedure card now takes 4 or 5 sheets, because it uses the larger web text. For the compact two-page layout, print the PDF or the booklet.
- **B04:** the review suggested changing only the offline worker. In Chrome, download links skip that worker, so the button itself needed a change as well. If a phone reports a connection that does not actually work, the browser's own download error still appears.
- **B04, optional decision:** the PDF (5.7 MB) is still not saved automatically for offline use. Saving it would use more data on every install and update.

### Test set-up added

The project had no tests. `npm test` now builds the site and runs nine browser tests, with no new packages. `package.json` has the new command and `README.md` has one line about it. The GitHub workflows were not changed, so the tests do not yet run automatically.

## Needs owner decision

Every passage quoted by C01 to C34 is in the handbook, and the arithmetic I re-checked is right. "Confirmed" below means only that. **I did not re-check the outside guidelines the review cites**, so whether each suggested change is clinically right needs a clinician, and pharmacy where doses are involved.

### Start here: the handbook disagrees with itself

These can be seen without any outside guideline. Confidence: high.

| ID | Severity | The disagreement | Decision needed |
|---|---|---|---|
| C06 | high | Age 8 is in both tube bands ("1–8yr" and "≥8yr"). | Which band age 8 belongs to, and whether age alone should decide |
| C11 | high | Prepare says not to delay cardioversion for sedation in collapse. Action says "Sedate before shocking if conscious" without that exception. | Whether to repeat the exception on Action; ketamine dose and exclusions |
| C17 | high | Action says "PENETRATING + SOL = PROCEED" and drops Prepare's time limit, injury site and exclusions. | Which criteria must appear on Action |
| C18 | high | Burns fluid threshold is >10% on Prepare but ≥10% on Action and the overview. Action omits maintenance fluids. | One threshold, and whether to add maintenance |
| C20 | high | At 12 years, 4 × uncuffed tube size gives 28 Fr; the table says 12–24 Fr. | Which sizing rule applies; when to use suction |
| C22 | high | 2 ml of 1% lidocaine is 20 mg: 6.7 mg/kg in a 3 kg infant, against the handbook's 5 mg/kg limit. | A weight-limited volume |
| C28 | medium | 5 ml/kg of 5% glucose gives 0.25 g/kg; 2 ml/kg of 10% gives 0.20 g/kg. | Whether to keep the 5% option, and at what volume |
| C30 | medium | Pads are given for <10 kg and >10 kg, but not exactly 10 kg. | Pad cut-off, pacing settings and analgesia |
| C32 | medium | Xylometazoline is given for <12 and >12 years, but not age 12. | Age bands, minimum age and product |
| C34 | medium | Prepare doubles the lipid infusion only "if not stable". That line on Action omits the condition. | Whether to repeat the condition on Action |

### Other clinical findings

Wording confirmed: high confidence. Clinical correctness: not independently checked.

| ID | Severity | Decision needed |
|---|---|---|
| C01 | **critical** | Cannula rescue: which device and ventilation method, and how full expiration is ensured |
| C02 | **critical** | Internal paddles: 10–20 J is given for every weight (2–4 J/kg at 5 kg). Agree a weight-based schedule |
| C03 | **critical** | Thoracotomy stop criteria: whether ">30 mins CPR" and no visible cardiac activity should stand alone |
| C04 | **critical** | Pacing: when to start compressions for a slow pulse with poor perfusion, and whether to pace during CPR |
| C05 | **critical** | Tension pneumothorax: whether trauma should go to thoracostomy rather than needle first |
| C07 | high | Neonatal airway: whether absent CO₂ alone should mean withdrawing the tube, and the syringe-barrel step |
| C08 | high | Tube depth and size: the formula gives 12 cm at birth. Add newborn and infant values? |
| C09 | high | First shock: whether to show an adult ceiling (4 J/kg is 240 J at 60 kg) |
| C10 | high | SVT: adenosine in compromised children, neonatal dosing, and when to escalate |
| C12 | high | Fluids: separate limits for sepsis, cardiogenic shock and active bleeding |
| C13 | high | Phenytoin: rate, maximum dose and monitoring (20 mg/kg is 1.6 g at 80 kg) |
| C14 | high | Hysterotomy: the "Ignore bleeding" wording, and the TXA dose for this indication |
| C15 | high | Hysterotomy: whether "after the 2nd CPR cycle" reads as a required wait. You changed this wording recently (#21) |
| C16 | high | Breech GTN: "400mcg (1-2 puffs)" gives no dose per puff. Clarify the total and monitoring |
| C19 | high | Escharotomy: whether to include deep partial-thickness burns, and the referral threshold |
| C21 | high | Pericardiocentesis: needle size for neonates, and ultrasound during arrest |
| C23 | high | Canthotomy: whether a measured pressure is required when no tonometer is available |
| C24 | high | Posterior packing: Foley balloon volume, position check and compatible devices |
| C25 | high | TXA in facial trauma: time limit and follow-on infusion |
| C26 | high | Local anaesthetic maximum doses: age, product and block limits, especially in neonates |
| C27 | high | IO access: whether to add an attempt limit and age-adjusted landmarks |
| C29 | medium | Weight: order of preference for sources, and children over 12 or with a high BMI |
| C31 | medium | Central line depth: whether the formula applies to the approach described |
| C33 | medium | Chlorhexidine: precautions near the eye and in premature babies |

### B09: lipid location is an unfilled template (low)

Real; confidence high. The LAST card shows "[FILL IN LOCAL LOCATION]". It was left because only you know where the lipid is kept, or whether this should stay a general edition with neutral wording.

After any change to `index.html`, the PDF must be regenerated. The existing GitHub workflow does this on `main`.

## Final results

| Check | Result |
|---|---|
| `npm test` before the fixes | 0 passed, 9 failed |
| `npm test` after the fixes | **9 passed, 0 failed** |
| `npm run build` | **Passed**: 14 procedures from 31 pages, no warnings |
| Printed web pages against their source text | 16 pages printed to PDF; no words missing |
| Booklet printed before and after | 31 pages; same text and appearance |

Tests ran in the Chrome already on this computer (`CHROMIUM_PATH=/usr/bin/google-chrome`), not the Playwright version the project pins.

Not tested: the Android app (no Android SDK here, so it was not built), real phones, Safari, Firefox and screen readers. The app uses the same web files, so B01, B02, B05, B06, B07 and B08 should carry over (moderate confidence).
