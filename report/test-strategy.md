
# QA Test Strategy – Restful Booker Platform Demo

## 1. Introduction

This document describes the testing approach for the Restful Booker Platform Demo. The objective is to evaluate the functionality, usability, reliability and data consistency of the application.

## 2. Testing Objectives

- Verify the public room booking workflow.
- Validate booking form inputs and error messages.
- Verify Admin room management functionality.
- Check booking reports and guest messages.
- Validate API requests, responses and error handling.
- Identify data integrity issues using SQL queries.
- Compare website UI information with API responses.

## 3. Scope of Testing

### In Scope
- Public website and room listings.
- Room details and booking functionality.
- Admin login and room management.
- Admin booking report.
- Branding settings.
- Admin messages.
- REST API testing.
- SQL data validation and auditing.
- UI and API consistency.

### Out of Scope
- Load and stress testing.
- Production security penetration testing.
- Real payment processing.
- Third-party systems not accessible in the assessment environment.

## 4. Testing Types

- Functional Testing
- UI Testing
- Usability Testing
- Negative Testing
- Boundary Value Testing
- API Testing
- Integration Testing
- Database Testing
- Exploratory Testing
- Regression Testing

## 5. Test Environment

| Component | Environment |
|---|---|
| Operating System | Windows 10/11 |
| Browser | Google Chrome |
| API Tool | Postman |
| Database Tool | DB Fiddle |
| Code Editor | Visual Studio Code |
| Website | https://automationintesting.online/ |
| API | https://restful-booker.herokuapp.com/ |

## 6. Test Data

Only sample test data was used for booking creation, updates and validation.

Test data includes:
- Valid and invalid guest details.
- Valid and invalid booking dates.
- Positive and negative booking prices.
- Existing and non-existing booking IDs.
- Admin room information.

## 7. Entry Criteria

- Application is accessible.
- Testing environment is available.
- API endpoints are accessible.
- Test data is prepared.

## 8. Exit Criteria

- Planned test cases are executed.
- Critical and high-priority defects are documented.
- API assertions are completed.
- SQL data audits are performed.
- Evidence is collected.
- Test reports are prepared.

## 9. Defect Management

Defects are documented with:
- Bug ID
- Title
- Module
- Severity
- Priority
- Preconditions
- Steps to reproduce
- Expected result
- Actual result
- Evidence

## 10. Risks and Limitations

- Demo application data may change during testing.
- API responses may be inconsistent.
- Some operations may not persist after refresh.
- DB Fiddle uses a sample database and does not represent the live application's actual database.
- External environment availability may affect testing.

## 11. Deliverables

- Test cases
- API collection
- SQL queries
- Data audit findings
- Bug reports
- Exploratory testing session reports
- Test strategy
- Screenshots and evidence
- Automation scripts, where feasible

## 12. Conclusion

The testing approach combines manual, API, database and exploratory testing to identify functional issues and data inconsistencies. Findings are documented with reproducible steps and supporting evidence.

