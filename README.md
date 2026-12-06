https://github.com/ambika0208/Algohire-QA-Assessmentt

# QA Engineer Take-Home Assessment

## 1. Project Overview
This repository contains QA testing deliverables for the Restful Booker Platform Demo.

The assessment covers manual testing, exploratory testing, API testing, SQL data validation and defect reporting.

## 2. Application Details
- Website: https://automationintesting.online/
- API: https://restful-booker.herokuapp.com/
- Browser: Google Chrome
- Operating System: Windows desktop

## 3. Tools Used
- Postman – API testing
- Chrome DevTools – Network inspection
- DB Fiddle – SQL queries and data auditing
- Visual Studio Code – Documentation and project files
- GitHub – Version control and assessment submission

## 4. Repository Structure

- `report/` – Test strategy, exploratory testing reports and bug reports
- `test-cases/` – 35 website test cases
- `api/` – Postman API collection and documentation
- `sql/` – SQL queries and data audit documentation
- `evidence/` – API, website and SQL screenshots
- `automation/` – Automation documentation

## 5. Testing Summary

### Manual and Exploratory Testing
- Explored the Admin area.
- Inspected website network activity using Chrome DevTools.
- Compared room information between API responses and website UI.
- Tested the public room booking flow and form validations.

### API Testing
- Created a Postman collection containing 22 requests.
- Tested booking retrieval, creation, updating, partial updating and deletion.
- Tested authentication and negative scenarios.
- Validated response status codes, response bodies and response times.

### SQL Testing
- Executed room and booking summary queries.
- Identified guests with multiple bookings.
- Checked room availability.
- Audited booking, guest, payment, message and room data.

## 6. Key Defects Identified
- API accepted an invalid booking date range.
- API accepted a negative booking price.
- Missing required booking data produced an unexpected HTTP 505 response.
- Newly created Admin room disappeared after page refresh.
- SQL sample data contained data integrity issues.

Refer to `report/bug-reports.md` and `report/data-bug-report.md` for details.

## 7. Evidence
Screenshots supporting the testing activities are available in the `evidence/` folder.

## 8. Notes
SQL audits were performed against a sample database using DB Fiddle. The sample database is not the live application's production database.

All testing used sample assessment data. No load or penetration testing was performed.

