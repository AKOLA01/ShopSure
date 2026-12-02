# ShopSure – Test Plan

| | |
|---|---|
| **Project** | ShopSure – E-commerce QA & Test Automation |
| **Application under test** | [automationexercise.com](https://automationexercise.com) (public demo shop) |
| **Plan version** | 1.0 |
| **Based on** | [PRD v1.0](../PRD.md) |
| **Author** | Aryan Bose |
| **Status** | Ready for execution |

---

## 1. Purpose

This plan covers how ShopSure will test the Automation Exercise web shop: what gets tested, how, with which tools, in what order, and when testing counts as finished. It turns the PRD's requirements (FR-01 to FR-07, NFR-01 to NFR-05) and scenarios (TS-001 to TS-016) into a schedule of work.

## 2. Test items

| Module | Requirement | Pages / endpoints |
|---|---|---|
| Registration | FR-01 | `/login` (signup form), `/signup`, `/account_created`, `/delete_account` |
| Login / Logout | FR-02 | `/login`, `/logout` |
| Product browsing | FR-03 | `/products`, `/product_details/:id`, `/category_products/:id`, `/brand_products/:brand` |
| Search | FR-04 | `/products?search=` |
| Cart | FR-05 | `/view_cart`, add-to-cart modal |
| Checkout | FR-06 | `/checkout`, `/payment`, `/payment_done/:id` |
| Contact | FR-07 | `/contact_us` |
| Public API | PRD §7.1 | `/api/*` (14 documented endpoints) |

## 3. Scope

**In scope:** functional, UI, positive, negative and boundary-value testing; manual execution; Playwright automation for UI and API; cross-browser testing on Chrome and Edge; responsive checks on a mobile viewport; regression after defects are found; non-destructive security checks (session handling, authentication on protected pages, input validation).

**Out of scope (PRD §7.2):** real payments or payment gateway integration, physical delivery, admin back-office, production penetration testing and load testing, and any third-party system not reachable through the site (including the ad network).

## 4. Approach

### 4.1 Test design techniques

| Technique | Where it is applied |
|---|---|
| Equivalence partitioning | Valid vs invalid emails, registered vs unregistered users, existing vs non-existing search terms |
| Boundary-value analysis | Cart quantity (0, 1, 2, 99, very large), password and name length |
| Decision table | Login outcomes (email valid/invalid × password valid/invalid/empty) |
| State transition | Logged out → logged in → logged out (+ Back button); cart empty → items → empty |
| Error guessing / exploratory | Direct URL access to `/checkout`, script input in search, ads covering controls |
| Arithmetic verification | Cart line total = unit price × quantity; checkout total = sum of lines |

### 4.2 Manual testing

All 75 test cases in [Test_Cases.xlsx](../Test-Cases/Test_Cases.xlsx) are run by hand at least once on Chrome. Results go in the yellow columns, and every failure gets a screenshot and an entry in [Bug_Report.xlsx](../Bug-Reports/Bug_Report.xlsx). The 15 manual-only cases are exploratory or need human judgement (layout, invoice download, behaviour the PRD does not define).

### 4.3 Automation

| Item | Decision |
|---|---|
| Tool | Playwright Test, JavaScript, Node 18+ |
| Pattern | Page Object Model (`Automation/pages/`) + custom fixtures (`Automation/fixtures/`) |
| Locators | `data-qa` attributes through `getByTestId()` first, then roles and ids. No XPath, no positional CSS |
| Waits | Playwright auto-waiting and web-first assertions only; no `waitForTimeout` |
| Test data | `test-data/testData.json` for fixed data; `utils/dataFactory.js` creates a unique user per test |
| Isolation | Each test gets a new browser context. Users are created through the public API before a test and deleted afterwards |
| Flakiness controls | Ad and consent network requests blocked; one retry on CI, and retried passes are reported as flaky |
| Evidence | Screenshot, video and trace kept on failure; full-page screenshot copied to `Screenshots/Failed/` |
| Reports | HTML, JUnit XML and JSON in `Automation/reports/` |
| CI | GitHub Actions: Chromium + API on every push and PR; Chrome, Edge and mobile nightly |

Automated coverage: 60 of 75 test cases (80%), which is 66 Playwright tests per default run because data-driven cases expand.

### 4.4 API testing

The 14 endpoints on the site's API list are checked with Playwright's `request` fixture (and can be repeated in Postman). The API returns its status inside the JSON body as `responseCode`; tests assert on that and also record the real HTTP status so any mismatch is visible in the report.

## 5. Entry and exit criteria

### Entry

- PRD approved and the site reachable.
- Test cases and test data reviewed.
- Automation dependencies installed (`npm install`, `npx playwright install`).

### Exit

- 100% of test cases executed (Pass, Fail, Blocked or Skipped – none left at Not Executed).
- Pass rate of at least 90% across executed cases, **or** every failure has a logged defect.
- No Critical defect left Open.
- Automated regression run is green, or every red test is linked to a known defect.
- Final QA summary report written.

### Suspension / resumption

- Suspend if the site is down or a blocker prevents login or cart use for more than half a day. Resume when it is back and a smoke run passes.

## 6. Test environment

| Item | Value |
|---|---|
| URL | <https://automationexercise.com> |
| OS | Windows 11 (manual), Ubuntu (CI) |
| Browsers | Google Chrome (stable), Microsoft Edge (stable), Chromium (Playwright bundled) |
| Viewports | 1366×768 desktop; Pixel 7 (412×915) for responsive checks |
| Tools | Playwright, Node.js, VS Code, Postman, Excel, Git, GitHub Actions |

## 7. Defect management

Every defect uses the fields in PRD §12 plus Linked TC, Environment and Reproducibility.

| Severity | Meaning |
|---|---|
| Critical | Core journey blocked with no workaround (cannot log in, cannot place an order, wrong amount charged) |
| High | Major function wrong or a security gap (wrong total, checkout reachable without login) |
| Medium | Works with a workaround, or wrong validation / message |
| Low | Cosmetic, text, minor layout |

| Priority | Meaning |
|---|---|
| High | Fix before the next regression cycle |
| Medium | Fix in this cycle if time allows |
| Low | Backlog |

Lifecycle: **Open → In Progress → Fixed → Closed**, with **Reopened** when a retest fails and **Rejected** when it is not a defect.

> Because the site under test is a public demo we do not control, "Fixed" will rarely happen. Defects stay Open with evidence. Regression testing then confirms they are still reproducible and that nothing else broke.

## 8. Schedule

| Phase | Activity | Days | Output |
|---|---|---|---|
| 1 | Explore the site, analyse requirements | 1 | Notes, confirmed test data |
| 2 | Test planning and test case design | 2 | This plan, Test_Cases.xlsx, Test_Data.xlsx |
| 3 | Manual execution | 2 | Execution_Report.xlsx filled in |
| 4 | Defect logging | 1 | Bug_Report.xlsx, screenshots |
| 5 | Playwright automation | 3 | `Automation/`, HTML report |
| 6 | Regression and final report | 1 | Regression Cycles tab, QA_Summary.md |
| | **Total** | **10** | |

## 9. Risks and mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Public site is shared, so data and behaviour can change without notice | Tests break for reasons outside the project | Confirm reference product data at the start of each cycle; keep expected values in one JSON file |
| Ads and Google vignette pop-ups cover elements | Flaky automation, blocked manual steps | Block ad hosts in fixtures; log any usability impact as a defect (TC-UI-005) |
| Rate limiting or downtime | Blocked execution | Limit parallel workers to 2 on CI; retry once; suspend per §5 |
| Leftover test accounts | Clutter, duplicate-email collisions | Unique emails per run; delete every account in fixture teardown |
| PRD expects features the site may not have (e.g. changing quantity inside the cart) | Requirement cannot be verified | Record as a requirement gap in the bug log and the final report, not as a failed automation step |

## 10. Deliverables

1. Test Plan (this document)
2. [Test cases + traceability matrix](../Test-Cases/Test_Cases.xlsx)
3. [Test data](../Test-Data/Test_Data.xlsx)
4. [Manual execution report](../Manual-Testing/Execution_Report.xlsx)
5. [Bug report log](../Bug-Reports/Bug_Report.xlsx)
6. [Playwright suite](../Automation/) and HTML/JUnit reports
7. [Screenshots and evidence](../Screenshots/)
8. [Final QA summary](../Final-Report/QA_Summary.md)
