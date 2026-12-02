# ShopSure — Bug Investigation & Retesting Report

## 1. Overview

**Project:** ShopSure — E-commerce Application QA & Test Automation  
**Testing Framework:** Playwright  
**Language:** JavaScript  
**Application Under Test:** https://automationexercise.com/

This report documents the investigation and retesting of five test cases that failed during the initial automated test execution.

## 2. Initial Failures

The initial test execution produced five failures out of 179 tests.

| Test ID | Module | Failure Observed |
|---|---|---|
| TC-CRT-006 | Shopping Cart | Product details heading was not found |
| TC-CRT-007 | Shopping Cart | Cart persistence test failed |
| TC-CHK-003 | Checkout | Proceed To Checkout element was not found |
| TC-CHK-005 | Checkout | Logged-in user verification failed |
| TC-PRD-002 | Products | Product image failed to load |

## 3. Investigation Findings

### TC-CRT-006 — Line Totals

**Initial observation:** The test timed out while waiting for the product information heading.

**Investigation:** The browser trace displayed a website message indicating that the website was under heavy load and its queue was full.

**Retest:** Passed during individual execution.

### TC-CRT-007 — Cart Persistence

**Initial observation:** The test failed during the initial parallel execution.

**Retest:** Passed during individual execution with one worker.

### TC-CHK-003 — Checkout Order Summary

**Initial observation:** Playwright timed out while locating the Proceed To Checkout element.

**Retest:** Passed during individual execution with one worker.

### TC-CHK-005 — Empty Card Validation

**Initial observation:** The expected logged-in user information was not found.

**Retest:** Passed during individual execution with one worker.

### TC-PRD-002 — Product Details

**Initial observation:** The product image was visible, but its natural image width was zero.

**Retest:** Passed during individual execution with one worker.

## 4. Retesting Results

| Test ID | Retest Environment | Result |
|---|---|---|
| TC-CRT-006 | Chromium, 1 worker | PASSED |
| TC-CRT-007 | Chromium, 1 worker | PASSED |
| TC-CHK-003 | Edge, 1 worker | PASSED |
| TC-CHK-005 | Edge, 1 worker | PASSED |
| TC-PRD-002 | Edge, 1 worker | PASSED |

**Retesting summary:** 5 passed, 0 failed.

## 5. Final Regression Verification

After individual retesting, the complete test suite was executed using:

`npx playwright test --workers=1`

Final results:

- Total test cases: 179
- Passed: 179
- Failed: 0
- Pass rate: 100%
- Execution time: 15 minutes

## 6. Root Cause Assessment

The initial failures were not reproducible during individual retesting or the final single-worker regression execution.

A temporary website overload was directly observed in the trace for TC-CRT-006.

The available evidence suggests that website instability and/or parallel execution may have contributed to the initial failures. However, the exact root cause of every individual failure has not been independently confirmed.

No reproducible application defect was confirmed from these five failures.

## 7. Recommendations

1. Use controlled worker counts when testing an application with limited availability.
2. Investigate failed tests using Playwright traces, screenshots and execution logs.
3. Retest intermittent failures before classifying them as application defects.
4. Maintain separate records for initial execution and final regression results.
5. Continue monitoring external website availability during automated testing.

## 8. Conclusion

All five initially failing test cases passed during individual retesting.

The subsequent full regression execution also completed successfully, with all 179 test cases passing.

The investigation demonstrates practical experience in test failure analysis, evidence collection, retesting, regression testing and QA documentation.

**Final Regression Status: 179 Passed / 179 Total Tests.**