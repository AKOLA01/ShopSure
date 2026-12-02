# Product Requirements Document (PRD)
# ShopSure – E-commerce Application QA & Test Automation

**Document Version:** 1.0  
**Project Type:** Quality Assurance (QA) & Test Automation  
**Testing Type:** Manual Testing + Automation Testing  
**Application Under Test:** [Automation Exercise](https://automationexercise.com/)  
**Automation Framework:** Playwright  
**Programming Language:** JavaScript  
**Status:** Planned

---

## 1. Project Overview

ShopSure is an end-to-end Quality Assurance project focused on testing an e-commerce web application. The project aims to validate the application's functionality, usability, reliability, and overall user experience through structured manual and automated testing.

The application simulates a real-world online shopping platform where users can register, log in, browse products, search for items, manage shopping carts, proceed through checkout, and place orders.

The project will involve identifying functional defects, documenting test cases, executing test scenarios, reporting bugs, and automating critical user journeys using Playwright.

## 2. Problem Statement

E-commerce applications involve multiple interconnected workflows, including user authentication, product discovery, cart management, checkout, and order processing.

Failures in these workflows can result in unsuccessful purchases, incorrect order information, poor user experience, and loss of customer trust.

ShopSure aims to identify such issues through systematic testing and ensure that important shopping workflows operate as expected.

## 3. Project Objectives

- Validate user registration and authentication functionality.
- Verify product browsing and search functionality.
- Test shopping cart operations and price calculations.
- Validate checkout and order placement workflows.
- Identify functional, UI, and usability defects.
- Perform positive, negative, and boundary-value testing.
- Create detailed test cases and test scenarios.
- Document and classify defects based on severity and priority.
- Automate critical test scenarios using Playwright.
- Perform regression testing after identifying or resolving defects.
- Generate a final QA execution and testing summary report.

## 4. Target Users and Roles

### 4.1 Guest User
- Browse available products.
- View product details.
- Search for products.
- Navigate through product categories.

### 4.2 Registered Customer
- Register an account.
- Log in and log out.
- Browse and search products.
- Add and remove products from the cart.
- Update product quantities.
- Proceed to checkout.
- Place orders.

### 4.3 QA Tester
- Analyse application requirements.
- Prepare test scenarios and test cases.
- Execute manual test cases.
- Identify and report defects.
- Perform automated testing.
- Verify defect fixes.
- Prepare testing reports.

**Note:** Administrative functionality is outside the initial testing scope.

## 5. Functional Requirements

### FR-01: User Registration

The application should allow new customers to create accounts.

Requirements:
- Users should be able to register using their personal details.
- Mandatory fields should be validated.
- Email addresses should follow a valid format.
- Duplicate email registration should be handled appropriately.
- Successful registration should display confirmation.
- Invalid or incomplete registration details should produce appropriate validation messages.

### FR-02: User Login and Logout

The application should provide authentication functionality.

Requirements:
- Users should log in using valid credentials.
- Invalid credentials should be rejected.
- Empty login fields should be validated.
- Successful login should provide access to authenticated features.
- Users should be able to log out.
- Session behaviour after logout should be verified.

### FR-03: Product Browsing

The application should allow users to explore available products.

Requirements:
- Display product listings.
- Display product names and prices.
- Allow users to view product details.
- Display product descriptions and images where available.
- Support navigation between product categories.

### FR-04: Product Search

The application should allow customers to search for products.

Requirements:
- Users should be able to search using product names.
- Relevant products should appear in search results.
- Search should handle unavailable products.
- Empty search input should be handled appropriately.

### FR-05: Shopping Cart Management

The application should allow users to manage selected products.

Requirements:
- Add products to the shopping cart.
- Remove products from the cart.
- Update product quantities.
- Display selected product details.
- Calculate subtotals correctly.
- Verify total price calculations.
- Validate cart behaviour during page navigation and session changes.

### FR-06: Checkout Process

The application should allow customers to proceed through the checkout workflow.

Requirements:
- Users should be able to access checkout.
- Customer and delivery information should be validated.
- Order summaries should display correct product information.
- Product quantities and totals should be accurate.
- Users should be able to complete the available order-placement workflow.
- Appropriate order confirmation should be displayed.

### FR-07: Contact and Feedback

The application should provide a contact form.

Requirements:
- Users should be able to submit contact information.
- Mandatory fields should be validated.
- Invalid email formats should be rejected.
- Appropriate confirmation should appear after successful submission.

## 6. Non-Functional Requirements

### NFR-01: Usability
- Navigation should be understandable.
- Forms should provide clear validation messages.
- Important actions should be easy to identify.

### NFR-02: Performance
- Pages should load within a reasonable time.
- Navigation should not produce unnecessary delays.
- Important shopping operations should respond consistently.

### NFR-03: Compatibility
- Test the application using Google Chrome.
- Test the application using Microsoft Edge.
- Verify the layout on different screen sizes.

### NFR-04: Reliability
- Repeated operations should produce consistent results.
- Cart totals should remain accurate.
- Application workflows should handle invalid inputs appropriately.

### NFR-05: Security
- Validate authentication behaviour.
- Verify session handling.
- Test input validation.
- Check that unauthenticated users cannot access protected functionality where applicable.

## 7. Testing Scope

### 7.1 In Scope

- Functional testing
- UI testing
- Positive testing
- Negative testing
- Boundary-value testing
- Manual testing
- Regression testing
- Cross-browser testing
- Responsive testing
- Automation testing
- API testing where applicable

### 7.2 Out of Scope

- Real financial transactions.
- Actual payment gateway integration.
- Physical shipping and delivery.
- Internal administrative infrastructure.
- Production penetration testing.
- Testing external systems not accessible through the application.

## 8. Test Scenarios

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TS-001 | Register with valid details | Account should be created |
| TS-002 | Register using an existing email | Duplicate registration should be rejected |
| TS-003 | Login with valid credentials | User should log in successfully |
| TS-004 | Login with incorrect password | Appropriate error should appear |
| TS-005 | Login with empty fields | Validation should appear |
| TS-006 | Search for an existing product | Relevant products should appear |
| TS-007 | Search for an unavailable product | No matching products should appear |
| TS-008 | View product details | Correct product information should appear |
| TS-009 | Add a product to cart | Product should appear in cart |
| TS-010 | Update product quantity | Quantity and subtotal should update |
| TS-011 | Remove a product from cart | Product should be removed |
| TS-012 | Verify cart total | Total should be calculated correctly |
| TS-013 | Proceed to checkout | Checkout page should open |
| TS-014 | Complete order placement | Order confirmation should appear |
| TS-015 | Submit incomplete contact form | Validation should appear |
| TS-016 | Logout from account | User session should end |

## 9. Testing Methodology

The project will follow a structured Software Testing Life Cycle (STLC).

### Phase 1: Requirement Analysis
- Explore the application.
- Identify functional modules.
- Understand expected application behaviour.
- Define testing requirements.

### Phase 2: Test Planning
- Define testing objectives.
- Identify testing scope.
- Determine test priorities.
- Select testing tools and technologies.

### Phase 3: Test Case Development
- Prepare detailed test cases.
- Include positive and negative scenarios.
- Define expected results.
- Identify test data requirements.

### Phase 4: Manual Test Execution
- Execute prepared test cases.
- Record actual results.
- Mark test cases as Pass or Fail.
- Capture screenshots for failures.

### Phase 5: Defect Reporting
- Document identified defects.
- Assign severity and priority.
- Include reproduction steps.
- Attach screenshots or other evidence.

### Phase 6: Automation Testing
- Configure Playwright.
- Create automated test scripts.
- Implement Page Object Model where appropriate.
- Automate critical user journeys.
- Generate execution reports.

### Phase 7: Regression Testing
- Re-execute relevant test cases.
- Verify previously reported defects.
- Identify newly introduced issues.

### Phase 8: Final QA Reporting
- Summarise executed test cases.
- Calculate pass and fail rates.
- Report identified defects.
- Document automation results.
- Prepare the final QA report.

## 10. Technology Stack and Tools

| Technology / Tool | Purpose |
|---|---|
| Playwright | Browser automation |
| JavaScript | Automation scripting |
| Visual Studio Code | Development environment |
| Google Chrome | Browser testing |
| Microsoft Edge | Cross-browser testing |
| Postman | API testing where applicable |
| Excel | Test case and defect management |
| Git | Version control |
| GitHub | Project hosting and documentation |
| Markdown | QA documentation |

## 11. Test Data Requirements

Test data should include:

- Valid customer registration details.
- Invalid email addresses.
- Duplicate email addresses.
- Valid login credentials.
- Invalid login credentials.
- Existing product names.
- Non-existing product names.
- Different product quantities.
- Valid and invalid contact form information.
- Valid checkout information.

Test data must be controlled and should not contain real customer personal or payment information.

## 12. Bug Reporting Requirements

Every identified defect should contain:

| Field | Description |
|---|---|
| Bug ID | Unique defect identifier |
| Bug Title | Short defect description |
| Module | Affected application module |
| Description | Explanation of the issue |
| Preconditions | Conditions before execution |
| Steps to Reproduce | Steps to recreate the defect |
| Expected Result | Expected application behaviour |
| Actual Result | Observed application behaviour |
| Severity | Critical, High, Medium, or Low |
| Priority | High, Medium, or Low |
| Status | Open, In Progress, Fixed, or Closed |
| Evidence | Screenshot or recording |

## 13. Automation Testing Strategy

Playwright with JavaScript will be used to automate important application workflows.

### Initial Automation Scenarios

1. Verify homepage loading.
2. Verify product listing.
3. Verify product search.
4. Verify product details.
5. Verify user login.
6. Verify user logout.
7. Add product to cart.
8. Update cart quantity.
9. Remove product from cart.
10. Complete checkout workflow where supported.

### Automation Requirements

- Use reusable test scripts.
- Apply meaningful test descriptions.
- Use reliable element locators.
- Avoid unnecessary fixed waits.
- Maintain separate test data.
- Capture screenshots for failed tests.
- Generate automated test reports.
- Execute regression tests repeatedly.

## 14. Project Deliverables

The following deliverables will be maintained:

1. Product Requirements Document (PRD).
2. Test Plan.
3. Test Scenarios.
4. Detailed Test Cases.
5. Test Data.
6. Manual Test Execution Report.
7. Bug Reports.
8. Playwright Automation Scripts.
9. Automation Execution Reports.
10. Screenshots and Test Evidence.
11. Final QA Summary Report.
12. GitHub README Documentation.

## 15. Suggested Project Folder Structure

```text
ShopSure/
│
├── README.md
├── PRD.md
│
├── Test-Plan/
│   └── Test_Plan.md
│
├── Test-Cases/
│   └── Test_Cases.xlsx
│
├── Test-Data/
│   └── Test_Data.xlsx
│
├── Bug-Reports/
│   └── Bug_Report.xlsx
│
├── Manual-Testing/
│   └── Execution_Report.xlsx
│
├── Automation/
│   ├── tests/
│   ├── pages/
│   ├── playwright.config.js
│   └── package.json
│
├── Screenshots/
│   ├── Passed/
│   └── Failed/
│
└── Final-Report/
    └── QA_Summary.md
```

## 16. Project Timeline

| Phase | Activity | Estimated Duration |
|---|---|---|
| 1 | Application exploration and requirement analysis | 1 day |
| 2 | Test planning and test case preparation | 2 days |
| 3 | Manual testing | 2 days |
| 4 | Bug identification and reporting | 1 day |
| 5 | Playwright automation | 3 days |
| 6 | Regression testing and final reporting | 1 day |
| | **Total** | **10 days** |

## 17. Project Success Criteria

The project will be considered successfully completed when:

- All defined test scenarios have been documented.
- Manual test cases have execution results.
- Important defects have been documented.
- Critical user journeys have automated test scripts.
- Automated tests produce execution reports.
- Regression testing has been performed.
- Screenshots and test evidence are maintained.
- A final QA summary report is available.

## 18. Expected Outcome

ShopSure will demonstrate practical knowledge of software quality assurance through real-world e-commerce testing.

The completed project will showcase the ability to analyse requirements, design test cases, perform manual testing, identify and report defects, automate browser workflows, and prepare professional QA documentation.

**End of Document**