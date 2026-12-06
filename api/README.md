
# API Testing – Restful Booker

## 1. API Overview

**Base URL:** https://restful-booker.herokuapp.com

API testing was performed using Postman to validate booking operations, authentication, response status codes and error handling.

## 2. Tools Used

- Postman
- REST API
- JSON
- JavaScript test scripts

## 3. API Scenarios Covered

1. Get all booking IDs.
2. Get booking details using a valid ID.
3. Get booking details using an invalid ID.
4. Generate authentication token.
5. Create a new booking.
6. Update booking details.
7. Partially update booking details.
8. Delete a booking.
9. Verify deleted booking.
10. Validate invalid booking dates.
11. Validate missing required fields.
12. Validate negative booking price.

## 4. API Validation

Postman tests included:
- HTTP status code validation.
- Response body validation.
- Response time validation.
- Successful and unsuccessful response checks.

## 5. Important Findings

| Test Scenario | Observed Result |
|---|---|
| Invalid booking ID | 404 Not Found |
| Invalid booking date range | 200 OK |
| Missing totalprice | 505 Internal Server Error |
| Negative booking price | 200 OK |

The API accepted invalid booking dates and negative booking prices. Missing required data resulted in an unexpected server error.

## 6. Authentication

The API uses a token-based authentication mechanism for protected booking operations.

A token was generated through the authentication endpoint and used in subsequent requests.

## 7. Collection

Postman collection:

`Algohire-API-Collection.json`

## 8. Evidence

API request and response screenshots are available in:

`evidence/API/`

## 9. Conclusion

API testing covered booking retrieval, creation, modification, deletion and authentication. Negative testing identified validation and error-handling issues.
