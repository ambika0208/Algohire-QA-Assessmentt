
# Exploratory Testing Session 2 – DevTools and API vs UI Comparison

**Date:** 6 December 2026  
**Application:** Restful Booker Platform Demo  
**Website:** https://automationintesting.online/  
**API:** https://restful-booker.herokuapp.com/  
**Browser:** Google Chrome  
**Operating System:** Windows 10/11

## 1. Objective

To inspect website network activity using Chrome DevTools and compare room information displayed in the UI with the API response.

## 2. DevTools Network Inspection

1. Opened the public website.
2. Opened Chrome Developer Tools.
3. Navigated to the Network tab.
4. Observed Fetch and XHR requests.
5. Identified the following requests:

| Request | Status | Type |
|---|---|---|
| branding | 200 | Fetch |
| rum | 204 | XHR |
| room | 200 | Fetch |

## 3. API Response Inspection

Inspected the `room` request response.

Observed three room records:

| Room | Type | Accessible | Price | Features |
|---|---|---|---|---|
| 101 | Single | true | 100 | TV, WiFi, Safe |
| 102 | Double | true | 150 | TV, Radio, Safe |
| 103 | Suite | true | 225 | Radio, WiFi, Safe |

## 4. UI vs API Comparison

Compared the room details displayed on the public website with the room API response.

| Field | API | Website UI | Result |
|---|---|---|---|
| Single room price | £100 | £100 | Match |
| Double room price | £150 | £150 | Match |
| Suite room price | £225 | £225 | Match |
| Room types | Single, Double, Suite | Single, Double, Suite | Match |

The three main room prices matched between the API response and the website UI.

## 5. Additional Observation

During exploration, a Family room was also temporarily visible on the website. It showed a placeholder description. After refreshing, the room was no longer visible.

This observation was not confirmed as a reproducible defect.

## 6. Conclusion

Chrome DevTools was used to inspect website network requests and room data. The main room prices and types matched between the API response and public website UI. A temporary room-listing observation was recorded for further investigation.
