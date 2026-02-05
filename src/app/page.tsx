import Link from 'next/link';

export default function Home() {
  return (
    <div className="relative">
      {/* Hero gradient */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-600/20 blur-[128px]" />
      </div>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-24 pb-20 sm:px-6 sm:pt-32">
        <div className="text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1.5 text-sm text-brand-300">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-400 animate-pulse" />
            Free to get started — no signup required
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
            Mock APIs in
            <br />
            <span className="bg-gradient-to-r from-brand-400 to-purple-400 bg-clip-text text-transparent">
              seconds, not hours
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400 sm:text-xl">
            Paste a JSON sample or define your schema — get an instant REST endpoint
            with realistic fake data. Perfect for frontend development and API testing.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Link href="/create" className="btn-primary text-base px-8 py-3">
              Create Mock Endpoint
            </Link>
            <Link
              href="/dashboard"
              className="btn-secondary text-base px-8 py-3"
            >
              View Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* Demo preview */}
      <section className="mx-auto max-w-4xl px-4 pb-20 sm:px-6">
        <div className="card overflow-hidden">
          <div className="flex items-center gap-2 border-b border-gray-800 pb-4 mb-4">
            <div className="h-3 w-3 rounded-full bg-red-500/60" />
            <div className="h-3 w-3 rounded-full bg-yellow-500/60" />
            <div className="h-3 w-3 rounded-full bg-green-500/60" />
            <span className="ml-4 text-sm text-gray-500 font-mono">
              GET /api/mock/abc123
            </span>
          </div>
          <pre className="text-green-400">
{`{
  "data": [
    {
      "id": 1,
      "name": "Sarah Johnson",
      "email": "sarah.johnson@example.com",
      "company": "TechVentures Inc.",
      "role": "Senior Developer",
      "avatar": "https://i.pravatar.cc/150?u=1"
    },
    {
      "id": 2,
      "name": "Marcus Chen",
      "email": "m.chen@company.org",
      "company": "DataFlow Systems",
      "role": "Product Designer",
      "avatar": "https://i.pravatar.cc/150?u=2"
    }
  ],
  "pagination": {
    "page": 1,
    "pageSize": 10,
    "total": 42
  }
}`}
          </pre>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <h2 className="mb-12 text-center text-3xl font-bold text-white">
          Everything you need for mock APIs
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="card group hover:border-brand-500/30 transition-colors">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-brand-600/20 text-brand-400">
                {feature.icon}
              </div>
              <h3 className="mb-2 font-semibold text-white">{feature.title}</h3>
              <p className="text-sm text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-gray-800 bg-gray-950">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
          <h2 className="text-3xl font-bold text-white">
            Ready to mock your APIs?
          </h2>
          <p className="mt-4 text-lg text-gray-400">
            Start free with 3 endpoints. Upgrade for unlimited endpoints, custom domains, and webhooks.
          </p>
          <Link href="/create" className="btn-primary mt-8 inline-block text-base px-8 py-3">
            Get Started — It&apos;s Free
          </Link>
        </div>
      </section>
    </div>
  );
}

const features = [
  {
    title: 'Instant Endpoints',
    description:
      'Paste a JSON sample and get a working REST API endpoint in seconds. No setup, no configuration needed.',
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" />
      </svg>
    ),
  },
  {
    title: 'Realistic Fake Data',
    description:
      'Powered by Faker.js — get realistic names, emails, addresses, dates, and 25+ data types automatically.',
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
      </svg>
    ),
  },
  {
    title: 'Full CRUD Simulation',
    description:
      'GET, POST, PUT, DELETE — all HTTP methods simulated with in-memory state. Test your frontend like a real API.',
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 0 0-3.7-3.7 48.678 48.678 0 0 0-7.324 0 4.006 4.006 0 0 0-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3-3-3m-12 3c0 1.232.046 2.453.138 3.662a4.006 4.006 0 0 0 3.7 3.7 48.656 48.656 0 0 0 7.324 0 4.006 4.006 0 0 0 3.7-3.7c.017-.22.032-.441.046-.662M4.5 12l3 3m-3-3-3 3" />
      </svg>
    ),
  },
  {
    title: 'Response Configuration',
    description:
      'Simulate latency with custom delays, set error rates, configure pagination, and customize status codes.',
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" />
      </svg>
    ),
  },
  {
    title: 'Schema Builder',
    description:
      'Visual field builder with 25+ data types. Define nested objects, arrays, and complex structures with ease.',
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.429 9.75 2.25 12l4.179 2.25m0-4.5 5.571 3 5.571-3m-11.142 0L2.25 7.5 12 2.25l9.75 5.25-4.179 2.25m0 0L21.75 12l-4.179 2.25m0 0 4.179 2.25L12 21.75 2.25 16.5l4.179-2.25m11.142 0-5.571 3-5.571-3" />
      </svg>
    ),
  },
  {
    title: 'Share & Collaborate',
    description:
      'Every endpoint gets a unique URL you can share with your team. No authentication required for public endpoints.',
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 1 0 0 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186 9.566-5.314m-9.566 7.5 9.566 5.314m0 0a2.25 2.25 0 1 0 3.935 2.186 2.25 2.25 0 0 0-3.935-2.186Zm0-12.814a2.25 2.25 0 1 0 3.933-2.185 2.25 2.25 0 0 0-3.933 2.185Z" />
      </svg>
    ),
  },
];
