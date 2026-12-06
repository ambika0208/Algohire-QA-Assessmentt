
# Exploratory Testing Session 1 – Admin Area

**Date:** 6 December 2026  
**Application:** Restful Booker Platform Demo  
**URL:** https://automationintesting.online/admin  
**Browser:** Google Chrome  
**Operating System:** Windows desktop

## Objective
Explore the Admin area and verify room management, booking reports, branding settings and guest messages.

## Areas Tested

### 1. Rooms
- Verified existing rooms 101, 102 and 103.
- Created Room 104 (Single, accessible, price 200).
- Room 104 appeared immediately after creation.
- Refreshed the Admin Rooms page.
- Room 104 disappeared; only rooms 101, 102 and 103 remained.

**Finding:** Newly created room did not persist after refresh.

### 2. Report
- Opened the booking calendar.
- Observed booking entries for different rooms.
- Reviewed December 2026 calendar.

### 3. Branding
- Reviewed B&B details, map details, contact details and address details.
- No settings were modified.

### 4. Messages
- Reviewed booking enquiries and booking notifications.
- Opened James Dean and other booking messages.
- Observed sender information and booking dates.

## Defect Identified
**BUG-09:** Newly Created Room Disappears After Admin Page Refresh.

**Severity:** High  
**Category:** Functional / Data Persistence

## Evidence
- WEB-ADMIN-01-Room-104-Created.png
- WEB-ADMIN-02-Room-104-Missing-After-Refresh.png
- WEB-ADMIN-03-Booking-Report-Calendar.png
- WEB-ADMIN-04-Branding-Settings.png
- WEB-ADMIN-05-Messages-List.png
- WEB-ADMIN-06-Messages-After-Refresh.png
- WEB-ADMIN-07-Messages-List-After-Refresh.png

## Conclusion
The Admin Rooms, Report, Branding and Messages sections were explored. A room persistence issue was identified and documented with screenshots.

