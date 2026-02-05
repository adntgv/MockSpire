'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { MockEndpoint } from '@/lib/types';
import { EndpointCard } from '@/components/EndpointCard';
import { getAnonymousToken } from '@/lib/utils';

export default function DashboardPage() {
  const [endpoints, setEndpoints] = useState<MockEndpoint[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchEndpoints = async () => {
    try {
      const token = getAnonymousToken();
      const res = await fetch(`/api/endpoints?anonymous_token=${encodeURIComponent(token)}`);
      if (res.ok) {
        const data = await res.json();
        setEndpoints(data);
      }
    } catch (err) {
      console.error('Failed to fetch endpoints:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEndpoints();
  }, []);

  const handleToggle = async (id: string, active: boolean) => {
    try {
      await fetch(`/api/endpoints/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ is_active: active }),
      });
      setEndpoints((prev) =>
        prev.map((ep) => (ep.id === id ? { ...ep, is_active: active } : ep))
      );
    } catch (err) {
      console.error('Failed to toggle endpoint:', err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this endpoint?')) return;
    try {
      await fetch(`/api/endpoints/${id}`, { method: 'DELETE' });
      setEndpoints((prev) => prev.filter((ep) => ep.id !== id));
    } catch (err) {
      console.error('Failed to delete endpoint:', err);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Your Endpoints</h1>
          <p className="mt-2 text-gray-400">
            Manage and monitor your mock API endpoints.
          </p>
        </div>
        <Link href="/create" className="btn-primary">
          + Create New
        </Link>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="card animate-pulse">
              <div className="h-4 w-48 rounded bg-gray-800 mb-3" />
              <div className="h-3 w-96 rounded bg-gray-800 mb-3" />
              <div className="h-3 w-32 rounded bg-gray-800" />
            </div>
          ))}
        </div>
      ) : endpoints.length === 0 ? (
        <div className="card text-center py-16">
          <div className="mb-4 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-800">
              <svg
                className="h-8 w-8 text-gray-600"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125"
                />
              </svg>
            </div>
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">
            No endpoints yet
          </h3>
          <p className="text-gray-400 mb-6">
            Create your first mock API endpoint to get started.
          </p>
          <Link href="/create" className="btn-primary">
            Create Your First Endpoint
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm text-gray-500">
            <span>{endpoints.length} endpoint{endpoints.length !== 1 ? 's' : ''}</span>
            <span>
              {endpoints.reduce((sum, ep) => sum + ep.request_count, 0)} total requests
            </span>
          </div>
          {endpoints.map((endpoint) => (
            <EndpointCard
              key={endpoint.id}
              endpoint={endpoint}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
