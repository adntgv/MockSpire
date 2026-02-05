import { NextRequest, NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabase-server';
import { generateDataset, generateFromSchema } from '@/lib/faker-gen';
import { EndpointConfig, SchemaField } from '@/lib/types';

// In-memory store for CRUD simulation per slug
const memoryStore = new Map<string, Map<number, Record<string, any>>>();

function getStore(slug: string, schema: SchemaField[], pageSize: number): Map<number, Record<string, any>> {
  if (!memoryStore.has(slug)) {
    const store = new Map<number, Record<string, any>>();
    // Pre-populate with some data
    const initialData = generateDataset(schema, pageSize * 3);
    initialData.forEach((item) => store.set(item.id, item));
    memoryStore.set(slug, store);
  }
  return memoryStore.get(slug)!;
}

function getNextId(store: Map<number, Record<string, any>>): number {
  let maxId = 0;
  const keys = Array.from(store.keys());
  for (const key of keys) {
    if (key > maxId) maxId = key;
  }
  return maxId + 1;
}

async function getEndpoint(slug: string) {
  const { data, error } = await supabaseServer
    .from('mock_endpoints')
    .select('*')
    .eq('slug', slug)
    .eq('is_active', true)
    .single() as { data: any; error: any };

  if (error || !data) return null;

  // Increment request count (fire-and-forget)
  supabaseServer
    .from('mock_endpoints')
    .update({ request_count: (data.request_count || 0) + 1 } as unknown as never)
    .eq('id', data.id)
    .then(() => {});

  return data;
}

function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'X-Powered-By': 'MockSpire',
  };
}

function shouldError(errorRate: number): boolean {
  if (errorRate <= 0) return false;
  return Math.random() * 100 < errorRate;
}

async function delay(ms: number): Promise<void> {
  if (ms > 0) {
    await new Promise((resolve) => setTimeout(resolve, Math.min(ms, 5000)));
  }
}

// OPTIONS - CORS preflight
export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsHeaders() });
}

// GET /api/mock/[slug] or /api/mock/[slug]?id=1
export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  const endpoint = await getEndpoint(params.slug);
  if (!endpoint) {
    return NextResponse.json(
      { error: 'Endpoint not found or inactive' },
      { status: 404, headers: corsHeaders() }
    );
  }

  const config = endpoint.config as EndpointConfig;
  const schema = endpoint.schema as SchemaField[];

  await delay(config.delay);

  if (shouldError(config.errorRate)) {
    return NextResponse.json(
      { error: 'Simulated server error', status: 500 },
      { status: 500, headers: corsHeaders() }
    );
  }

  const { searchParams } = new URL(request.url);
  const itemId = searchParams.get('id');
  const store = getStore(params.slug, schema, config.pageSize);

  // Single item
  if (itemId) {
    const id = parseInt(itemId);
    const item = store.get(id);
    if (!item) {
      return NextResponse.json(
        { error: 'Item not found', id },
        { status: 404, headers: corsHeaders() }
      );
    }
    return NextResponse.json(item, { headers: corsHeaders() });
  }

  // List with pagination
  const allItems = Array.from(store.values());
  const page = parseInt(searchParams.get('page') || '1');
  const pageSize = parseInt(searchParams.get('pageSize') || String(config.pageSize));

  if (config.pagination) {
    const start = (page - 1) * pageSize;
    const paginatedItems = allItems.slice(start, start + pageSize);
    return NextResponse.json(
      {
        data: paginatedItems,
        pagination: {
          page,
          pageSize,
          total: allItems.length,
          totalPages: Math.ceil(allItems.length / pageSize),
        },
      },
      { headers: corsHeaders() }
    );
  }

  return NextResponse.json({ data: allItems }, { headers: corsHeaders() });
}

// POST /api/mock/[slug] - Create item
export async function POST(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  const endpoint = await getEndpoint(params.slug);
  if (!endpoint) {
    return NextResponse.json(
      { error: 'Endpoint not found or inactive' },
      { status: 404, headers: corsHeaders() }
    );
  }

  const config = endpoint.config as EndpointConfig;
  const schema = endpoint.schema as SchemaField[];

  await delay(config.delay);

  if (shouldError(config.errorRate)) {
    return NextResponse.json(
      { error: 'Simulated server error', status: 500 },
      { status: 500, headers: corsHeaders() }
    );
  }

  const store = getStore(params.slug, schema, config.pageSize);
  let body: Record<string, any> = {};

  try {
    body = await request.json();
  } catch {
    // If no body, generate from schema
  }

  const newId = getNextId(store);
  const generated = generateFromSchema(schema);
  const newItem = { id: newId, ...generated, ...body };
  store.set(newId, newItem);

  return NextResponse.json(newItem, { status: 201, headers: corsHeaders() });
}

// PUT/PATCH /api/mock/[slug]?id=1 - Update item
export async function PUT(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  const endpoint = await getEndpoint(params.slug);
  if (!endpoint) {
    return NextResponse.json(
      { error: 'Endpoint not found or inactive' },
      { status: 404, headers: corsHeaders() }
    );
  }

  const config = endpoint.config as EndpointConfig;
  const schema = endpoint.schema as SchemaField[];

  await delay(config.delay);

  if (shouldError(config.errorRate)) {
    return NextResponse.json(
      { error: 'Simulated server error', status: 500 },
      { status: 500, headers: corsHeaders() }
    );
  }

  const { searchParams } = new URL(request.url);
  const itemId = parseInt(searchParams.get('id') || '0');
  const store = getStore(params.slug, schema, config.pageSize);
  const existing = store.get(itemId);

  if (!existing) {
    return NextResponse.json(
      { error: 'Item not found', id: itemId },
      { status: 404, headers: corsHeaders() }
    );
  }

  let body: Record<string, any> = {};
  try {
    body = await request.json();
  } catch {
    // no body
  }

  const updated = { ...existing, ...body, id: itemId };
  store.set(itemId, updated);

  return NextResponse.json(updated, { headers: corsHeaders() });
}

export async function PATCH(
  request: NextRequest,
  context: { params: { slug: string } }
) {
  return PUT(request, context);
}

// DELETE /api/mock/[slug]?id=1
export async function DELETE(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  const endpoint = await getEndpoint(params.slug);
  if (!endpoint) {
    return NextResponse.json(
      { error: 'Endpoint not found or inactive' },
      { status: 404, headers: corsHeaders() }
    );
  }

  const config = endpoint.config as EndpointConfig;
  const schema = endpoint.schema as SchemaField[];

  await delay(config.delay);

  const { searchParams } = new URL(request.url);
  const itemId = parseInt(searchParams.get('id') || '0');
  const store = getStore(params.slug, schema, config.pageSize);

  if (!store.has(itemId)) {
    return NextResponse.json(
      { error: 'Item not found', id: itemId },
      { status: 404, headers: corsHeaders() }
    );
  }

  store.delete(itemId);

  return NextResponse.json(
    { success: true, deleted: itemId },
    { headers: corsHeaders() }
  );
}
