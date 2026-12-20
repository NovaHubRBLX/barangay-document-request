# Barangay Document Request System

ITPE 130 final project. Staff at the barangay front desk use this to record and process document requests (clearance, certificate of residency, etc.). Residents can check their request status with a reference number.

**Stack:** Express 5 + TypeScript + Prisma + MySQL + Zod (server), React + TSX + Vite + React Router + Fetch API + Tailwind (client).

## Folders
- `server/` - REST API (routes -> controllers -> services)
- `client/` - React app
- `docs/` - API docs, ERD, Postman collection

## Setup

You need Node 20+ and MySQL (XAMPP works).

```bash
# server
cd server
npm install
cp .env.example .env        # then edit DATABASE_URL if needed
npx prisma migrate deploy   # creates the tables
npm run seed                # sample data
npm run dev                 # http://localhost:4000

# client (new terminal)
cd client
npm install
npm run dev                 # http://localhost:5173
```

`.env` (server): `PORT`, `DATABASE_URL`, `CLIENT_URL`. It is not committed, use `.env.example` as a guide.
`.env` (client, optional): `VITE_API_URL` (default `http://localhost:4000/api`).

## Scripts
Server: `npm run dev`, `npm run build`, `npm start`, `npm run typecheck`, `npm run seed`.
Client: `npm run dev`, `npm run build`.

## Status flow
```
PENDING -> PROCESSING -> READY_FOR_PICKUP -> RELEASED
PENDING -> REJECTED (reason required)
```
`RELEASED` and `REJECTED` are final. Requests can be edited only while PENDING and deleted only while PENDING or REJECTED. A resident or document type that still has requests cannot be deleted.

## Docs
- [API reference](docs/API.md)
- [ERD](docs/ERD.md)
- [Postman collection](docs/postman_collection.json)

## Work split
- **Member A (Ejay):** server setup, schema, seed, residents and document types API, client layout, API service, shared components, resident and document type pages, README, ERD.
- **Member B (Nash):** requests API, status flow, tracking, dashboard, request/tracking/dashboard/not-found pages, API docs, Postman.

## Future work
- Staff login and roles
- Online payment of fees
- SMS notification when a request is ready
