import { NextRequest, NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabase-server';
import { generateSlug } from '@/lib/utils';

// GET /api/endpoints - List endpoints for user/anon
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const anonymousToken = searchParams.get('anonymous_token');

  if (!anonymousToken) {
    return NextResponse.json({ error: 'anonymous_token required' }, { status: 400 });
  }

  const { data, error } = await supabaseServer
    .from('mock_endpoints')
    .select('*')
    .eq('anonymous_token', anonymousToken)
    .order('created_at', { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

// POST /api/endpoints - Create new endpoint
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, schema, config, anonymous_token } = body;

    if (!schema || !Array.isArray(schema) || schema.length === 0) {
      return NextResponse.json(
        { error: 'Schema must be a non-empty array of fields' },
        { status: 400 }
      );
    }

    const slug = generateSlug();

    const { data, error } = await supabaseServer.from('mock_endpoints').insert({
      slug,
      title: title || null,
      schema,
      config: config || { delay: 0, pagination: true, pageSize: 10, errorRate: 0 },
      anonymous_token: anonymous_token || null,
      user_id: null,
      is_active: true,
    } as unknown as never).select().single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(data, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}
