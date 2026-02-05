# MockSpire — Product Specification

## Overview
MockSpire is an instant mock API generator that creates REST endpoints from JSON schemas. Define a JSON sample or build a schema visually → get a live endpoint returning realistic fake data powered by Faker.js.

## Target Users
- **Frontend developers** needing API mocks during development
- **QA engineers** testing integrations with predictable data
- **API designers** prototyping endpoints before implementation
- **Hackathon teams** needing quick backend mocks

## Core Features (MVP)

### 1. Schema Input
- **JSON Paste**: Paste a sample JSON → auto-infer field types
- **Visual Builder**: Add fields with types (25+ types: name, email, address, phone, etc.)
- **Nested Support**: Objects and arrays with nested fields

### 2. Instant Endpoint
- Unique URL generated per endpoint (`/api/mock/{slug}`)
- Immediately accessible, no deployment needed
- Full CORS support for frontend consumption

### 3. Realistic Data Generation
- Powered by `@faker-js/faker`
- Smart type inference from field names (email → email, city → city name)
- 25+ data types: string, number, boolean, date, email, name, phone, address, etc.

### 4. CRUD Simulation
- **GET** `/api/mock/{slug}` — List all items (with pagination)
- **GET** `/api/mock/{slug}?id=1` — Single item
- **POST** `/api/mock/{slug}` — Create (echo back with ID)
- **PUT** `/api/mock/{slug}?id=1` — Update
- **DELETE** `/api/mock/{slug}?id=1` — Delete
- In-memory state per endpoint

### 5. Response Configuration
- **Delay**: Simulate network latency (0-5000ms)
- **Error Rate**: Percentage chance of returning 500 error
- **Pagination**: Toggle on/off, configure page size
- All configurable at creation time

### 6. Endpoint Dashboard
- List all created endpoints
- View request counts
- Toggle active/inactive
- Delete endpoints

### 7. Sharing
- Every endpoint gets a shareable URL
- No authentication required for public mock endpoints
- CORS enabled for cross-origin access

## Tech Stack
- **Framework**: Next.js 14 (App Router) + TypeScript
- **Styling**: Tailwind CSS (dark theme)
- **Data**: @faker-js/faker for realistic generation
- **Database**: Supabase (PostgreSQL) for endpoint configs
- **Auth**: Supabase Auth (magic link, optional)
- **Deployment**: Docker (standalone output)

## Monetization (Planned)
- **Free**: 3 endpoints, standard features
- **Pro ($9/mo)**: Unlimited endpoints, custom domains, webhooks, priority support

## Database Schema
See `supabase/migrations/001_endpoints.sql`

## API Routes
| Route | Method | Description |
|-------|--------|-------------|
| `/api/endpoints` | GET | List user's endpoints |
| `/api/endpoints` | POST | Create endpoint |
| `/api/endpoints/[id]` | GET | Get endpoint config |
| `/api/endpoints/[id]` | PATCH | Update endpoint |
| `/api/endpoints/[id]` | DELETE | Delete endpoint |
| `/api/mock/[slug]` | GET | Mock API - list/single |
| `/api/mock/[slug]` | POST | Mock API - create |
| `/api/mock/[slug]` | PUT | Mock API - update |
| `/api/mock/[slug]` | DELETE | Mock API - delete |
