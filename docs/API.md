# API Reference

Base URL: `http://localhost:4000/api`

List endpoints accept `?search=&page=&limit=` (limit 1-100, default 10) and return:
```json
{ "data": [], "page": 1, "limit": 10, "total": 0, "totalPages": 0 }
```
Errors return `{ "message": "...", "errors": [{ "field": "...", "message": "..." }] }` (`errors` only for validation). Status codes: 400 validation / rule broken, 404 not found, 500 server error.

## Residents `/residents`
| Method | Path | Notes |
|---|---|---|
| GET | `/residents` | list, search by name/address/contact |
| GET | `/residents/:id` | |
| POST | `/residents` | 201 |
| PUT | `/residents/:id` | |
| DELETE | `/residents/:id` | 400 if resident has requests |

Body: `{ firstName, lastName, birthDate (not future), address, contactNumber (7-20 digits) }`

## Document types `/document-types`
Same CRUD as above. Body: `{ name (unique), description, fee (>= 0) }`. Delete returns 400 if requests exist.

## Requests `/requests`
| Method | Path | Notes |
|---|---|---|
| GET | `/requests` | extra filter `?status=PENDING` ; search reference/name/purpose |
| GET | `/requests/:id` | includes resident and documentType |
| POST | `/requests` | creates as PENDING with reference `BRGY-YYYY-xxxxx` |
| PUT | `/requests/:id` | only while PENDING, else 400 |
| PATCH | `/requests/:id/status` | follows status flow, else 400 |
| DELETE | `/requests/:id` | only PENDING or REJECTED, else 400 |
| GET | `/requests/track/:referenceNumber` | public-safe fields only |

Create/update body: `{ residentId, documentTypeId, purpose (max 255) }`

Status body: `{ "status": "REJECTED", "rejectionReason": "Incomplete requirements" }` - reason required when rejecting. Moving to RELEASED saves `releasedAt`.

Allowed changes: PENDING -> PROCESSING/REJECTED, PROCESSING -> READY_FOR_PICKUP, READY_FOR_PICKUP -> RELEASED.

Track response: `{ referenceNumber, documentType, status, rejectionReason, createdAt, updatedAt, releasedAt }`

## Dashboard
`GET /dashboard` -> `{ "total": 6, "PENDING": 1, "PROCESSING": 1, "READY_FOR_PICKUP": 1, "RELEASED": 2, "REJECTED": 1 }`
