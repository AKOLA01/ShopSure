# ShopSure – Final QA Summary Report

> **Template.** Fill this in after manual execution, automation runs and regression are finished. Replace every `_TBD_`. Take the numbers from the Dashboard tab of [Execution_Report.xlsx](../Manual-Testing/Execution_Report.xlsx) and the Summary tab of [Bug_Report.xlsx](../Bug-Reports/Bug_Report.xlsx). Do not estimate.

| | |
|---|---|
| **Application** | <https://automationexercise.com> |
| **Test period** | _TBD_ – _TBD_ |
| **Tester** | Aryan Bose |
| **Browsers** | Chrome _version_, Edge _version_, Pixel 7 viewport |
| **Report date** | _TBD_ |

---

## 1. Summary

_Two or three sentences: overall quality, the most important defects, and whether the critical shopping journey (register → search → cart → checkout → order) works._

## 2. Manual execution

| Metric | Value |
|---|---|
| Total test cases | 75 |
| Executed | _TBD_ |
| Passed | _TBD_ |
| Failed | _TBD_ |
| Blocked | _TBD_ |
| Skipped | _TBD_ |
| **Pass rate (of executed)** | _TBD_ % |

### By module

| Module | Total | Pass | Fail | Blocked | Pass rate |
|---|---|---|---|---|---|
| Registration | 10 | | | | |
| Login / Logout | 9 | | | | |
| Products | 5 | | | | |
| Search | 6 | | | | |
| Cart | 10 | | | | |
| Checkout | 9 | | | | |
| Contact | 5 | | | | |
| UI / General | 6 | | | | |
| API | 15 | | | | |

## 3. Automation results

| Project | Tests | Passed | Failed | Flaky | Skipped | Duration |
|---|---|---|---|---|---|---|
| chromium | | | | | | |
| api | | | | | | |
| chrome | | | | | | |
| edge | | | | | | |
| mobile-chrome | | | | | | |

- Automation coverage: **60 / 75 test cases (80%)**
- HTML report: _link to the CI artifact or a screenshot in `Screenshots/`_
- Failing automated tests and their linked defects: _list_

## 4. Defects

| Severity | Open | Closed / Rejected | Total |
|---|---|---|---|
| Critical | | | |
| High | | | |
| Medium | | | |
| Low | | | |

### Most important defects

| Bug ID | Title | Severity | Status | Evidence |
|---|---|---|---|---|
| | | | | |

## 5. Requirement gaps

_PRD requirements the site does not support (for example, changing quantity inside the cart if no such control exists). Record them as gaps, not test failures._

## 6. Regression

| Cycle | Date | Executed | Pass rate | New defects | Notes |
|---|---|---|---|---|---|
| 1 | | | | | |

## 7. Exit criteria check

| Criterion (Test Plan §5) | Met? | Notes |
|---|---|---|
| 100% of test cases executed | | |
| Pass rate ≥ 90%, or every failure has a defect | | |
| No Critical defect left Open | | |
| Automated regression green, or failures linked to defects | | |

## 8. Recommendations

_What should be fixed first and why; which areas need more testing._

## 9. Lessons learned

_What worked (API-seeded test users, ad blocking, POM), what you would change next time._
