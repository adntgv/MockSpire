'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { SchemaField, EndpointConfig } from '@/lib/types';
import { SchemaBuilder } from '@/components/SchemaBuilder';
import { JsonInput } from '@/components/JsonInput';
import { ResponseConfig } from '@/components/ResponseConfig';
import { getAnonymousToken, getBaseUrl } from '@/lib/utils';
import { generateFromSchema } from '@/lib/faker-gen';

export default function CreatePage() {
  const router = useRouter();
  const [tab, setTab] = useState<'json' | 'builder'>('json');
  const [title, setTitle] = useState('');
  const [fields, setFields] = useState<SchemaField[]>([]);
  const [config, setConfig] = useState<EndpointConfig>({
    delay: 0,
    pagination: true,
    pageSize: 10,
    errorRate: 0,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [createdSlug, setCreatedSlug] = useState('');

  const preview = fields.length > 0 ? generateFromSchema(fields) : null;

  const handleCreate = async () => {
    if (fields.length === 0) {
      setError('Please add at least one field to your schema.');
      return;
    }

    // Validate field names
    const emptyNames = fields.some((f) => !f.name.trim());
    if (emptyNames) {
      setError('All fields must have a name.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/endpoints', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title || undefined,
          schema: fields,
          config,
          anonymous_token: getAnonymousToken(),
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to create endpoint');
      }

      const data = await res.json();
      setCreatedSlug(data.slug);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (createdSlug) {
    const mockUrl = `${getBaseUrl()}/api/mock/${createdSlug}`;
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <div className="card text-center">
          <div className="mb-4 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10">
              <svg
                className="h-8 w-8 text-green-400"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m4.5 12.75 6 6 9-13.5"
                />
              </svg>
            </div>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">
            Endpoint Created! 🎉
          </h2>
          <p className="text-gray-400 mb-6">
            Your mock API is live and ready to use.
          </p>

          <div className="rounded-lg bg-gray-800 p-4 mb-6">
            <p className="text-xs text-gray-500 mb-2">Your endpoint URL</p>
            <code className="text-sm text-brand-300 break-all">{mockUrl}</code>
          </div>

          <div className="space-y-3 text-left mb-6">
            <p className="text-sm text-gray-300 font-medium">Quick test:</p>
            <div className="rounded-lg bg-gray-900 p-3 font-mono text-xs text-gray-400">
              <span className="text-green-400">GET</span> {mockUrl}
              <br />
              <span className="text-yellow-400">GET</span> {mockUrl}/1
              <br />
              <span className="text-blue-400">POST</span> {mockUrl}
              <br />
              <span className="text-orange-400">PUT</span> {mockUrl}/1
              <br />
              <span className="text-red-400">DELETE</span> {mockUrl}/1
            </div>
          </div>

          <div className="flex gap-3 justify-center">
            <button
              onClick={() => {
                setCreatedSlug('');
                setFields([]);
                setTitle('');
              }}
              className="btn-secondary"
            >
              Create Another
            </button>
            <button
              onClick={() => router.push('/dashboard')}
              className="btn-primary"
            >
              Go to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">Create Mock Endpoint</h1>
        <p className="mt-2 text-gray-400">
          Define your schema and get an instant REST API endpoint.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-5">
        {/* Left: Builder */}
        <div className="lg:col-span-3 space-y-6">
          {/* Title */}
          <div>
            <label className="label">Endpoint Title (optional)</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Users API, Product List"
              className="input"
            />
          </div>

          {/* Tabs */}
          <div className="flex gap-1 rounded-lg bg-gray-800/50 p-1">
            <button
              onClick={() => setTab('json')}
              className={`flex-1 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                tab === 'json'
                  ? 'bg-gray-700 text-white'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              Paste JSON
            </button>
            <button
              onClick={() => setTab('builder')}
              className={`flex-1 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                tab === 'builder'
                  ? 'bg-gray-700 text-white'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              Visual Builder
            </button>
          </div>

          {/* Tab content */}
          <div className="card">
            {tab === 'json' ? (
              <JsonInput onSchemaInferred={setFields} />
            ) : (
              <SchemaBuilder fields={fields} onChange={setFields} />
            )}
          </div>

          {/* Schema display if loaded from JSON */}
          {fields.length > 0 && tab === 'json' && (
            <div className="card">
              <SchemaBuilder fields={fields} onChange={setFields} />
            </div>
          )}

          {/* Response Config */}
          <div className="card">
            <ResponseConfig config={config} onChange={setConfig} />
          </div>

          {/* Error */}
          {error && (
            <div className="rounded-lg bg-red-500/10 border border-red-500/20 p-3 text-sm text-red-400">
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            onClick={handleCreate}
            disabled={loading || fields.length === 0}
            className="btn-primary w-full py-3 text-base"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Creating...
              </span>
            ) : (
              'Create Endpoint'
            )}
          </button>
        </div>

        {/* Right: Preview */}
        <div className="lg:col-span-2">
          <div className="sticky top-24 space-y-4">
            <h3 className="text-sm font-medium text-gray-300">Preview</h3>
            <div className="card overflow-hidden">
              <div className="flex items-center gap-2 border-b border-gray-800 pb-3 mb-3">
                <div className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
                <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
                <div className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
              </div>
              <pre className="text-xs text-green-400 overflow-x-auto max-h-[500px] overflow-y-auto">
                {preview
                  ? JSON.stringify(
                      {
                        data: [{ id: 1, ...preview }],
                        ...(config.pagination
                          ? {
                              pagination: {
                                page: 1,
                                pageSize: config.pageSize,
                                total: 42,
                              },
                            }
                          : {}),
                      },
                      null,
                      2
                    )
                  : '// Define schema to see preview'}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
