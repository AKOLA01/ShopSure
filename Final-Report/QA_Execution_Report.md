# ShopSure — QA Execution Report

## 1. Project Overview

**Project:** ShopSure — E-commerce Application QA & Test Automation  
**Application Under Test:** https://automationexercise.com/  
**Automation Framework:** Playwright  
**Programming Language:** JavaScript  
**Browsers:** Chromium and Edge  
**Testing Type:** Functional UI Testing and Automated Regression Testing

## 2. Test Execution Summary

| Metric | Result |
|---|---:|
| Total Test Cases | 179 |
| Passed | 179 |
| Failed | 0 |
| Pass Rate | 100% |
| Final Execution Time | 15 minutes |
| Workers | 1 |

**Final Status: PASSED**

## 3. Initial Test Execution

The initial parallel execution produced the following results:

| Metric | Result |
|---|---:|
| Total Tests | 179 |
| Passed | 174 |
| Failed | 5 |
| Initial Pass Rate | 97.2% |

Five tests initially failed across the cart, checkout and product modules.

## 4. Failure Investigation and Retesting

The five initially failing test cases were investigated and executed individually using one worker.

| Test ID | Test Scenario | Retest Result |
|---|---|---|
| TC-CRT-006 | Line totals are correct for multiple products | PASSED |
| TC-CRT-007 | Cart contents persist across page navigation | PASSED |
| TC-CHK-003 | Order summary shows correct products, quantities and total | PASSED |
| TC-CHK-005 | Payment cannot be submitted with empty card details | PASSED |
| TC-PRD-002 | Product details show correct information | PASSED |

During investigation, the application displayed a temporary queue-full message indicating website overload.

All five tests subsequently passed individually.

## 5. Final Regression Execution

After individual retesting, the complete test suite was executed again using:

`npx playwright test --workers=1`

Final results:

- 179 tests passed.
- 0 tests failed.
- 100% pass rate.
- Total execution time: 15 minutes.

## 6. Key Findings

1. All 179 automated tests passed during the final single-worker execution.
2. The five initial failures were not reproducible during individual retesting.
3. The application displayed a temporary heavy-load message during one failed execution.
4. Single-worker execution provided a successful final regression run.
5. No reproducible application defect was confirmed from these five initial failures.

## 7. QA Activities Performed

- Reviewed application requirements and functionality.
- Prepared and executed functional test scenarios.
- Automated UI test cases using Playwright and JavaScript.
- Tested product browsing and product details.
- Tested shopping cart functionality and persistence.
- Tested checkout and payment validation.
- Investigated failed automated tests.
- Performed individual test retesting.
- Executed full regression testing.
- Generated Playwright HTML test reports.

## 8. Conclusion

The final regression execution completed successfully, with all 179 automated tests passing.

The initial failures were investigated and successfully retested. The temporary website overload observed during investigation indicates that external application availability may affect automated test execution.

The project demonstrates practical experience in software testing, test automation, failure investigation, regression testing and QA reporting.

**Final Result: 179/179 Tests Passed — 100% Pass Rate.**