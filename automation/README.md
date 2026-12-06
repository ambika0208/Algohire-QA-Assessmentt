# Playwright Automation

## 1. Tools Used
- Playwright
- TypeScript
- Chromium
- Visual Studio Code

## 2. Automated Test Cases

| Test ID | Test Scenario |
|---|---|
| WEB-001 | Verify homepage loads successfully |
| WEB-002 | Verify room images are displayed |
| WEB-003 | Verify room prices are displayed |
| WEB-004 | Verify navigation links |
| WEB-005 | Verify booking form is displayed |
| WEB-006 | Verify validation when dates are not selected |

## 3. Execution Command

```bash
npx playwright test tests/assessment.spec.ts --project=chromium --workers=1
```

## 4. Latest Execution Result

- Total tests: 6
- Passed: 4
- Failed: 2
- Browser: Chromium
- Workers: 1
## 5. Execution Observations

During the latest automation execution, the homepage navigation, room images, room prices, and booking form elements were not consistently detected by Playwright.

These elements were visible during earlier manual browser inspection. This suggests a possible intermittent page-rendering or content-loading issue.

Possible contributing factors include:
- Delayed loading of dynamically rendered page elements.
- Intermittent network connectivity or demo-server response issues.
- Page content not being fully available when Playwright performs locator checks.

The exact root cause has not yet been confirmed.

## 6. Next Steps

- Investigate page-loading behavior and network responses.
- Review locator stability.
- Re-run failed tests after confirming the page is fully loaded.
- Update test results after successful verification.

**Note:** Failed tests are reported honestly and have not been counted as passed.
