'use client';

import { EndpointConfig } from '@/lib/types';

interface ResponseConfigProps {
  config: EndpointConfig;
  onChange: (config: EndpointConfig) => void;
}

export function ResponseConfig({ config, onChange }: ResponseConfigProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-medium text-gray-300">Response Configuration</h3>

      <div className="grid gap-4 sm:grid-cols-2">
        {/* Delay */}
        <div>
          <label className="label">
            Response Delay
            <span className="ml-1 text-gray-500">({config.delay}ms)</span>
          </label>
          <input
            type="range"
            min={0}
            max={5000}
            step={100}
            value={config.delay}
            onChange={(e) =>
              onChange({ ...config, delay: parseInt(e.target.value) })
            }
            className="w-full accent-brand-500"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>0ms</span>
            <span>5000ms</span>
          </div>
        </div>

        {/* Error Rate */}
        <div>
          <label className="label">
            Error Rate
            <span className="ml-1 text-gray-500">({config.errorRate}%)</span>
          </label>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={config.errorRate}
            onChange={(e) =>
              onChange({ ...config, errorRate: parseInt(e.target.value) })
            }
            className="w-full accent-brand-500"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>0%</span>
            <span>100%</span>
          </div>
        </div>

        {/* Page Size */}
        <div>
          <label className="label">Page Size</label>
          <input
            type="number"
            min={1}
            max={100}
            value={config.pageSize}
            onChange={(e) =>
              onChange({ ...config, pageSize: parseInt(e.target.value) || 10 })
            }
            className="input"
          />
        </div>

        {/* Pagination Toggle */}
        <div>
          <label className="label">Pagination</label>
          <button
            onClick={() => onChange({ ...config, pagination: !config.pagination })}
            className={`relative inline-flex h-10 w-20 items-center rounded-lg transition-colors ${
              config.pagination
                ? 'bg-brand-600'
                : 'bg-gray-700'
            }`}
          >
            <span
              className={`inline-block h-7 w-7 transform rounded-md bg-white transition-transform ${
                config.pagination ? 'translate-x-11' : 'translate-x-1.5'
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
}
