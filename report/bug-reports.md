# QA Bug Reports

## Bug 1: API Accepts Invalid Booking Date Range

**Type:** API Validation  
**Severity:** High  
**Priority:** High

**Environment:** Restful Booker API, Postman

**Steps to Reproduce:**
1. Send POST request to `/booking`.
2. Provide check-in date as 2026-12-15.
3. Provide checkout date as 2026-12-10.
4. Send the request.

**Actual Result:** API returned HTTP 200 OK and accepted the booking.

**Expected Result:** API should reject checkout dates earlier than check-in.

**Evidence:** `API-DATA-01-Invalid-Booking-Dates.png`

---

## Bug 2: API Accepts Negative Booking Price

**Type:** API Validation  
**Severity:** High  
**Priority:** High

**Environment:** Restful Booker API, Postman

**Steps to Reproduce:**
1. Send POST request to `/booking`.
2. Set `totalprice` to -500.
3. Send the request.

**Actual Result:** API returned HTTP 200 OK and accepted the booking.

**Expected Result:** API should reject negative booking prices.

**Evidence:** `API-DATA-03-Negative-Booking-Price.png`

---

## Bug 3: Missing Required Field Causes Server Error

**Type:** API Error Handling  
**Severity:** Medium  
**Priority:** Medium

**Environment:** Restful Booker API, Postman

**Steps to Reproduce:**
1. Send POST request to `/booking`.
2. Omit the `totalprice` field.
3. Send the request.

**Actual Result:** API returned HTTP 505 with response body `Internal Server Error`.

**Expected Result:** API should return a clear 4xx validation response.

**Evidence:** `API-DATA-02-Missing-Required-Field.png`

---

## Bug 4: Overlapping Confirmed Bookings for the Same Room

**Type:** Database / Data Integrity  
**Severity:** High  
**Priority:** High

**Environment:** PostgreSQL, DB Fiddle

**Steps to Reproduce:**
1. Execute the overlapping-bookings audit query.
2. Observe confirmed bookings 1 and 2 for Room ID 1.
3. Compare their date ranges.

**Actual Result:** Two confirmed bookings overlap for Room 101.

**Expected Result:** A room should not have overlapping confirmed reservations.

**Evidence:** `SQL-AUDIT-06-Overlapping-Bookings.png`
## Bug 5: Guest Registration Data Contains Invalid Email

**Type:** Database / Data Validation  
**Severity:** Medium  
**Priority:** High

**Environment:** PostgreSQL, DB Fiddle

**Steps to Reproduce:**
1. Execute the guest data audit query.
2. Inspect Guest ID 5.
3. Check the email address format.

**Actual Result:** Guest ID 5 has the email `fatima.khanexample.com`, which is missing the `@` symbol.

**Expected Result:** The application should validate email format before saving guest details.

**Likely Cause:** Missing email-format validation during guest registration.

**Recommended Fix:** Implement email validation in the application and appropriate database-level validation.

**Evidence:** `SQL-AUDIT-02-Guest-Data-Problems.png`
## Bug 6: Duplicate Captured Payment Records

**Type:** Database / Payment Integrity  
**Severity:** High  
**Priority:** High

**Environment:** PostgreSQL, DB Fiddle

**Steps to Reproduce:**
1. Execute the payment data audit query.
2. Inspect Payment IDs 2 and 3.
3. Compare booking ID, amount, and payment status.

**Actual Result:** Two captured payment records exist for Booking ID 2, each with an amount of 7500.

**Expected Result:** The system should prevent duplicate payment processing for the same transaction.

**Likely Cause:** Missing duplicate-payment protection or idempotency handling.

**Recommended Fix:** Implement payment idempotency using a unique transaction reference and validate duplicate payment attempts.

**Evidence:** `SQL-AUDIT-03-Payment-Problems.png`
## Bug 7: Message References a Nonexistent Guest

**Type:** Database / Referential Integrity  
**Severity:** Medium  
**Priority:** High

**Environment:** PostgreSQL, DB Fiddle

**Steps to Reproduce:**
1. Execute the message data audit query.
2. Inspect Message ID 3.
3. Check whether Guest ID 99 exists in the guests table.

**Actual Result:** Message ID 3 references Guest ID 99, which does not exist.

**Expected Result:** Every message should reference a valid guest record.

**Likely Cause:** Missing guest-reference validation when creating messages.

**Recommended Fix:** Add a foreign key constraint from `messages.guest_id` to `guests.id` and validate the guest before creating a message.

**Evidence:** `SQL-AUDIT-04-Message-Problems.png`
## Bug 8: Payment References a Nonexistent Booking

**Type:** Database / Referential Integrity  
**Severity:** High  
**Priority:** High

**Environment:** PostgreSQL, DB Fiddle

**Steps to Reproduce:**
1. Execute the payment data audit query.
2. Inspect Payment ID 7.
3. Check whether Booking ID 15 exists in the bookings table.

**Actual Result:** Payment ID 7 references Booking ID 15, which does not exist.

**Expected Result:** Every payment should be associated with an existing booking.

**Likely Cause:** Missing booking-reference validation when creating payment records.

**Recommended Fix:** Add a foreign key constraint from `payments.booking_id` to `bookings.id` and validate the booking before recording a payment.

**Evidence:** `SQL-AUDIT-03-Payment-Problems.png`




## Bug 9: Newly Created Room Disappears After Admin Page Refresh

**Severity:** High  
**Priority:** High  
**Module:** Admin – Rooms  
**Category:** Functional / Data Persistence

**Description:**  
A newly created room appears in the Admin Rooms list immediately after clicking Create, but disappears after refreshing the page.

**Preconditions:**
- Admin is logged in.
- Admin Rooms page is open.

**Steps to Reproduce:**
1. Open Admin → Rooms.
2. Create a room with:
   - Room number: 104
   - Type: Single
   - Accessible: true
   - Price: 200
   - Features: WiFi, TV, Views
3. Click Create.
4. Observe that Room 104 appears in the list.
5. Refresh the page.
6. Observe that Room 104 is missing.

**Expected Result:**  
The newly created room should remain visible after refreshing the Admin Rooms page.

**Actual Result:**  
Room 104 appeared immediately after creation but disappeared after refreshing. Only rooms 101, 102 and 103 remained.

**Evidence:**
- WEB-ADMIN-01-Room-104-Created.png
- WEB-ADMIN-02-Room-104-Missing-After-Refresh.png

**Environment:** Chrome browser, Windows desktop, 6 December 2026.
