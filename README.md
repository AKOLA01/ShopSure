<<<<<<< HEAD
# ShopSure – E-commerce QA & Test Automation

![Playwright](https://img.shields.io/badge/Playwright-JavaScript-2EAD33?logo=playwright&logoColor=white)
![Tests](https://img.shields.io/badge/test%20cases-75-1F4E5A)
![Automated](https://img.shields.io/badge/automated-80%25-1F4E5A)
![CI](https://img.shields.io/badge/CI-GitHub%20Actions-2088FF?logo=githubactions&logoColor=white)

An end-to-end QA project on a live e-commerce site, [automationexercise.com](https://automationexercise.com). It includes the test plan, 75 designed test cases, manual execution tracking, defect logging, and a Playwright suite (UI + API) built on the Page Object Model and run in CI.

> **Status:** test design and automation framework are complete. Manual execution, defect logging and the final report are the next phase. Results will be published here once they exist (see [QA_Summary.md](Final-Report/QA_Summary.md)).

---

## What's covered

| Module | Requirement | Test cases | Automated | Key checks |
|---|---|---|---|---|
| Registration | FR-01 | 10 | 8 | Valid signup, duplicate email, required fields, 5 invalid email formats, password masking |
| Login / Logout | FR-02 | 9 | 7 | Valid/invalid credentials, empty fields, logout, session after Back + reload |
| Product browsing | FR-03 | 5 | 4 | Listing has a name and price on every card, product details, category and brand navigation |
| Search | FR-04 | 6 | 5 | Exact, partial, no-result and empty search, script input not executed |
| Cart | FR-05 | 10 | 7 | Add, remove, quantity boundaries 1/2/10/99, duplicate add, line and grand totals, persistence |
| Checkout | FR-06 | 9 | 5 | Guest blocked, address shown matches registration, order summary total, order placed, empty card form |
| Contact | FR-07 | 5 | 4 | Valid submit with attachment, missing or invalid email, empty form |
| UI / Performance | NFR-01–03 | 6 | 5 | Homepage, navigation, responsive overflow, DOM-ready budget, Chrome vs Edge |
| Public API | §7.1 | 15 | 15 | All 14 documented endpoints, plus a duplicate-account check |
| **Total** | | **75** | **60** | All 16 PRD scenarios (TS-001 – TS-016) mapped |

Full traceability (requirement → scenario → test case) is on the **Traceability** tab of [Test_Cases.xlsx](Test-Cases/Test_Cases.xlsx).

## Repository layout

```text
ShopSure/
├── README.md
├── PRD.md                              Product requirements
├── Test-Plan/Test_Plan.md              Scope, approach, entry/exit criteria, risks
├── Test-Cases/Test_Cases.xlsx          75 test cases · summary · traceability matrix
├── Test-Data/Test_Data.xlsx            47 data rows · expected cart totals (formulas)
├── Bug-Reports/Bug_Report.xlsx         Defect log (PRD §12 fields) · summary · areas to probe
├── Manual-Testing/Execution_Report.xlsx  Per-browser execution log · dashboard · regression cycles
├── Automation/
│   ├── playwright.config.js            5 projects: chromium, chrome, edge, mobile-chrome, api
│   ├── pages/                          Page objects (9 pages + BasePage)
│   ├── fixtures/                       Page-object injection, ad blocking, API-seeded users, evidence
│   ├── tests/ui/                       8 UI spec files
│   ├── tests/api/                      2 API spec files
│   ├── test-data/                      testData.json + upload file
│   └── utils/                          API client, data factory, price parser
├── Screenshots/{Passed,Failed}/        Evidence (failures are saved automatically)
├── Final-Report/QA_Summary.md          Final report template
└── .github/                            CI workflow + bug report issue template
```

## Running the tests

**Requirements:** Node.js 18+ and Git.

```bash
cd Automation
npm install
npx playwright install chromium        # add "chrome msedge" for cross-browser runs

npm test                 # Chromium UI + API (66 tests)
npm run test:smoke       # @smoke subset, quick health check
npm run test:api         # API only, no browser
npm run test:edge        # Microsoft Edge
npm run test:mobile      # Pixel 7 viewport, @responsive tests
npm run test:cross-browser
npm run test:headed      # watch it run
npm run report           # open the HTML report
```

| Variable | Default | Purpose |
|---|---|---|
| `BASE_URL` | `https://automationexercise.com` | Point the suite at another environment |
| `PERF_BUDGET_MS` | `8000` | DOMContentLoaded budget for TC-PERF-001 |
| `CAPTURE_EVIDENCE` | unset | `1` also saves screenshots of passing tests to `Screenshots/Passed/` |

Reports are written to `Automation/reports/` (HTML, JUnit XML, JSON). Failed tests keep a screenshot, video and trace (`npx playwright show-trace <trace.zip>`).

## Framework design

- **Page Object Model.** Locators and actions live in `pages/`. Specs contain only the test flow and assertions.
- **Stable locators.** The site exposes `data-qa` attributes, so `testIdAttribute` is set to `data-qa` and `getByTestId()` is used first. No XPath and no positional selectors.
- **No fixed waits.** Only Playwright auto-waiting and web-first assertions (`toBeVisible`, `toHaveText`…).
- **Isolated test data.** The `registeredUser` fixture creates a new account through the public API before the test and deletes it afterwards, so tests can run in parallel in any order. `authenticatedUser` also logs that account in through the UI.
- **Ad blocking.** The site serves Google ads and full-page interstitials that cover buttons at random. A fixture blocks ad and consent network requests for every test, which removes the main source of flakiness.
- **Arithmetic checks.** Cart and checkout tests read prices as numbers and assert `line total = price × qty` and `grand total = Σ lines`, rather than comparing against hard-coded strings.
- **Native validation checks.** Empty and invalid inputs are checked through the browser's `validity` API, so the tests work the same in Chrome and Edge, independent of browser-specific tooltip text.
- **Tags.** `@smoke`, `@regression`, `@responsive` and `@api` let you choose which subset to run.
- **CI.** GitHub Actions runs Chromium + API on every push and PR, the full cross-browser matrix nightly, and uploads reports and failure screenshots as artifacts.

## Test documentation

| Document | Contents |
|---|---|
| [Test Plan](Test-Plan/Test_Plan.md) | Scope, design techniques, automation strategy, entry/exit criteria, severity definitions, risks |
| [Test Cases](Test-Cases/Test_Cases.xlsx) | Steps, data, expected results, execution columns, live summary and traceability |
| [Test Data](Test-Data/Test_Data.xlsx) | Valid/invalid/boundary/security data with IDs referenced from the test cases |
| [Execution Report](Manual-Testing/Execution_Report.xlsx) | Chrome / Edge / mobile status per case, auto-calculated pass rate, regression and automation run logs |
| [Bug Report](Bug-Reports/Bug_Report.xlsx) | Defect log with dropdowns, severity × status summary, example entry, exploratory hypotheses |
| [QA Summary](Final-Report/QA_Summary.md) | Final report template |

## Author
## Author

**Abdullah Kola** · [GitHub](https://github.com/AKOLA01)

*automationexercise.com is a public practice site provided for QA learning. This project is not affiliated with it.*
## Test Execution Results

The ShopSure automated regression suite was executed using Playwright across Chromium and Edge.

| Metric | Result |
|---|---:|
| Total Test Cases | 179 |
| Passed | 179 |
| Failed | 0 |
| Pass Rate | 100% |
| Execution Time | 15 minutes |

### Test Execution Evidence

![Final Playwright Test Execution](./Screenshots/Passed/Playwright_Regression_179_Passed.png)
**Final Status:** All 179 automated tests passed during the final single-worker regression execution.
=======
# ShopSure
E-commerce Application QA &amp; Test Automation using Playwright and JavaScript
>>>>>>> b936e3ffeedd4d87ec80a14df2a17bce364a36bf
