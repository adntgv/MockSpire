# MockSpire ⚡

**Instant Mock API Generator** — Define a JSON schema or paste a sample response → get an instant REST endpoint with realistic fake data.

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-38bdf8?logo=tailwindcss)
![Faker.js](https://img.shields.io/badge/Faker.js-9.x-green)

## What is MockSpire?

MockSpire lets you create mock REST APIs in seconds. Perfect for:

- 🖥️ **Frontend developers** — Build UIs without waiting for backend APIs
- 🧪 **QA engineers** — Test integrations with realistic fake data
- 📐 **API designers** — Prototype endpoints before implementation
- 🏗️ **Hackathon teams** — Get mock backends running instantly

## Features

- **Paste JSON → Get API**: Paste a sample JSON and we auto-detect field types
- **Visual Schema Builder**: 25+ data types (name, email, address, phone, dates...)
- **Full CRUD**: GET, POST, PUT, DELETE — all simulated with in-memory state
- **Realistic Data**: Powered by Faker.js for real-looking names, emails, addresses
- **Response Config**: Simulate latency, error rates, and pagination
- **CORS Ready**: Use directly from your frontend
- **No Signup Required**: Create up to 3 endpoints anonymously

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### 1. Create an Endpoint

Go to `/create` and either:
- **Paste a JSON sample** — MockSpire will infer the schema
- **Use the visual builder** — Add fields with specific data types

### 2. Configure Response

- Set response delay (simulate slow APIs)
- Set error rate (test error handling)
- Toggle pagination on/off

### 3. Use Your Mock API

```bash
# List items
curl https://your-domain.com/api/mock/abc123

# Get single item
curl https://your-domain.com/api/mock/abc123?id=1

# Create item
curl -X POST https://your-domain.com/api/mock/abc123 \
  -H "Content-Type: application/json" \
  -d '{"name": "John"}'

# Update item
curl -X PUT https://your-domain.com/api/mock/abc123?id=1 \
  -H "Content-Type: application/json" \
  -d '{"name": "Jane"}'

# Delete item
curl -X DELETE https://your-domain.com/api/mock/abc123?id=1
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | — |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key | — |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key | — |
| `NEXT_PUBLIC_BASE_URL` | Base URL for endpoint display | `http://localhost:3000` |

## Docker

```bash
# Build
docker build \
  --build-arg NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co \
  --build-arg NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key \
  --build-arg NEXT_PUBLIC_BASE_URL=https://mockspire.com \
  -t mockspire .

# Run
docker run -p 3000:3000 mockspire
```

## Tech Stack

- **Next.js 14** (App Router) — React framework with API routes
- **TypeScript** — Type-safe development
- **Tailwind CSS** — Utility-first styling (dark theme)
- **@faker-js/faker** — Realistic fake data generation
- **Supabase** — PostgreSQL database + authentication
- **nanoid** — Short unique slug generation

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Landing page
│   ├── layout.tsx            # Root layout
│   ├── create/page.tsx       # Schema builder + create
│   ├── dashboard/page.tsx    # Endpoint management
│   ├── auth/page.tsx         # Authentication
│   └── api/
│       ├── endpoints/        # Endpoint CRUD API
│       └── mock/[slug]/      # Mock API handler (core)
├── components/
│   ├── SchemaBuilder.tsx     # Visual field builder
│   ├── JsonInput.tsx         # JSON paste + parse
│   ├── EndpointCard.tsx      # Dashboard endpoint card
│   ├── ResponseConfig.tsx    # Delay, errors, pagination
│   ├── Header.tsx            # Navigation header
│   └── Footer.tsx            # Site footer
└── lib/
    ├── faker-gen.ts          # Schema → fake data engine
    ├── supabase.ts           # Client-side Supabase
    ├── supabase-server.ts    # Server-side Supabase
    ├── types.ts              # TypeScript types
    └── utils.ts              # Helpers
```

## License

MIT
