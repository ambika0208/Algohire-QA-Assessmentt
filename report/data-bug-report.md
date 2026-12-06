# Data Bug Report – Overlapping Room Bookings

## Bug Title
System allows overlapping confirmed bookings for the same room.

## Environment
- Database: PostgreSQL
- Tool: DB Fiddle
- Dataset: Assessment sample booking database
- Reference date: 2026-03-01

## Severity
High

## Priority
High – This issue can result in multiple customers being assigned the same room for overlapping dates.

## Description
The database contains two confirmed bookings for Room 101 with overlapping booking dates.

## Evidence from Database

- Booking ID 1: Check-in 2026-03-10, Check-out 2026-03-14.
- Booking ID 2: Check-in 2026-03-12, Check-out 2026-03-15.
- Both bookings have confirmed status.
- Both bookings belong to Room ID 1.

## Steps to Reproduce

1. Open the PostgreSQL assessment database.
2. Execute the overlapping bookings audit query.
3. Filter for confirmed bookings.
4. Observe the two bookings associated with Room ID 1.
5. Compare their check-in and checkout dates.

## Actual Result
The database contains two confirmed bookings for the same room with overlapping dates.

## Expected Result
The system should prevent a room from having overlapping confirmed bookings.

## Likely Cause
The booking application may not check room availability correctly before confirming a booking. The database also lacks a constraint or equivalent protection against overlapping reservations.

## Recommended Fix
Implement transactional room-availability validation and a database-level constraint to prevent overlapping confirmed bookings for the same room.

## Evidence Screenshot
SQL-AUDIT-06-Overlapping-Bookings.png
