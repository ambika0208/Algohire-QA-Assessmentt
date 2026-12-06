# SQL Data Verification and Audit Report

## Database
- Database: PostgreSQL
- Tool: DB Fiddle
- Reference date/time: 2026-03-01 00:00

## SQL Verification Queries

1. Room-wise confirmed bookings and total booking value.
2. Guests with more than one booking using GROUP BY and HAVING.
3. Rooms available from 2026-03-12 to 2026-03-14.
4. Nights booked per room during March 2026.

## Data Audit Findings

| Area | Data issue identified |
|---|---|
| Bookings | Checkout date earlier than check-in date |
| Bookings | Booking references a nonexistent room |
| Bookings | Booking references a nonexistent guest |
| Guests | Invalid email format |
| Guests | Missing phone number |
| Guests | Duplicate guest details/email |
| Payments | Duplicate payment records |
| Payments | Payment linked to nonexistent booking |
| Payments | Failed payment |
| Messages | Message linked to nonexistent guest |
| Rooms | Missing or zero room price |
| Rooms | Duplicate room number |
| Bookings | Overlapping confirmed bookings for the same room |

## Likely Application Bugs

- Booking validation does not check whether checkout is after check-in.
- Booking creation does not validate room and guest references.
- Guest registration does not validate email format or duplicate records.
- Payment processing may create duplicate payment records.
- Message creation does not validate guest existence.
- Room creation does not enforce unique room numbers or valid prices.
- Booking availability validation does not prevent overlapping confirmed bookings.

## Recommended Database Constraints

- CHECK (checkout > checkin)
- FOREIGN KEY (room_id) REFERENCES rooms(id)
- FOREIGN KEY (guest_id) REFERENCES guests(id)
- CHECK (price_per_night > 0)
- CHECK (beds > 0)
- UNIQUE (room_number), if room numbers must be unique
- Appropriate email validation and uniqueness rules
- FOREIGN KEY (booking_id) REFERENCES bookings(id)
- UNIQUE payment transaction reference
- FOREIGN KEY (guest_id) REFERENCES guests(id) for messages
- Transactional validation or exclusion constraints to prevent overlapping confirmed bookings for the same room

## Evidence

SQL query screenshots are saved in the evidence folder.


## From Data Findings to API Tests

### Test 1: Invalid Booking Date Range

- Request: POST `/booking`
- Input: Check-in `2026-12-15`, checkout `2026-12-10`
- Actual result: HTTP 200 OK. The API accepted the booking.
- Expected result: The API should reject a checkout date earlier than check-in.
- Potential application bug: Missing date-range validation.
- Evidence: `API-DATA-01-Invalid-Booking-Dates.png`

### Test 2: Negative Booking Price

- Request: POST `/booking`
- Input: `totalprice = -500`
- Actual result: HTTP 200 OK. The API accepted the booking.
- Expected result: The API should reject a negative booking price.
- Potential application bug: Missing booking price validation.
- Evidence: `API-DATA-03-Negative-Booking-Price.png`

### Additional API Validation Observation

- Request: POST `/booking` without the `totalprice` field.
- Actual result: HTTP 505 with response body `Internal Server Error`.
- Expected result: A clear 4xx validation response.
- Evidence: `API-DATA-02-Missing-Required-Field.png`

**Note:** These results describe the observed Restful Booker API behaviour during testing. They do not establish that the sample SQL database and API share the same underlying database.
