'use client';

import { useState } from 'react';
import { MockEndpoint } from '@/lib/types';
import { copyToClipboard, formatDate, getBaseUrl } from '@/lib/utils';

interface EndpointCardProps {
  endpoint: MockEndpoint;
  onToggle: (id: string, active: boolean) => void;
  onDelete: (id: string) => void;
}

export function EndpointCard({ endpoint, onToggle, onDelete }: EndpointCardProps) {
  const [copied, setCopied] = useState(false);
  const mockUrl = `${getBaseUrl()}/api/mock/${endpoint.slug}`;

  const handleCopy = async () => {
    await copyToClipboard(mockUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="card group hover:border-gray-700 transition-colors">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-white truncate">
              {endpoint.title || endpoint.slug}
            </h3>
            <span
              className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                endpoint.is_active
                  ? 'bg-green-500/10 text-green-400'
                  : 'bg-gray-500/10 text-gray-500'
              }`}
            >
              {endpoint.is_active ? 'Active' : 'Inactive'}
            </span>
          </div>
          <div className="flex items-center gap-2 mb-3">
            <code className="text-xs text-gray-400 bg-gray-800 px-2 py-1 rounded font-mono truncate">
              {mockUrl}
            </code>
            <button
              onClick={handleCopy}
              className="shrink-0 text-gray-500 hover:text-brand-400 transition-colors"
              title="Copy URL"
            >
              {copied ? (
                <svg className="h-4 w-4 text-green-400" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                </svg>
              ) : (
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0 0 13.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 0 1-.75.75H9.75a.75.75 0 0 1-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 0 1-2.25 2.25H6.75A2.25 2.25 0 0 1 4.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 0 1 1.927-.184" />
                </svg>
              )}
            </button>
          </div>
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <span>{endpoint.schema.length} fields</span>
            <span>{endpoint.request_count} requests</span>
            <span>Created {formatDate(endpoint.created_at)}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => onToggle(endpoint.id, !endpoint.is_active)}
            className="btn-secondary text-xs px-3 py-1.5"
          >
            {endpoint.is_active ? 'Deactivate' : 'Activate'}
          </button>
          <button
            onClick={() => onDelete(endpoint.id)}
            className="text-gray-500 hover:text-red-400 transition-colors p-1.5"
            title="Delete"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
