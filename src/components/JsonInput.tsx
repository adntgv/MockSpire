'use client';

import { useState } from 'react';
import { SchemaField } from '@/lib/types';
import { inferSchemaFromJSON } from '@/lib/faker-gen';

interface JsonInputProps {
  onSchemaInferred: (fields: SchemaField[]) => void;
}

export function JsonInput({ onSchemaInferred }: JsonInputProps) {
  const [json, setJson] = useState('');
  const [error, setError] = useState('');

  const handleParse = () => {
    try {
      setError('');
      const parsed = JSON.parse(json);
      let sample = parsed;

      // If it's an array, use the first item
      if (Array.isArray(parsed)) {
        if (parsed.length === 0) {
          setError('Array is empty. Please provide at least one sample object.');
          return;
        }
        sample = parsed[0];
      }

      if (typeof sample !== 'object' || sample === null) {
        setError('Please provide a JSON object or array of objects.');
        return;
      }

      const schema = inferSchemaFromJSON(sample);
      onSchemaInferred(schema);
      setJson('');
    } catch {
      setError('Invalid JSON. Please check your syntax.');
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="label mb-0">Paste JSON Sample</label>
        <button
          onClick={() => {
            setJson(EXAMPLE_JSON);
          }}
          className="text-xs text-brand-400 hover:text-brand-300"
        >
          Load example
        </button>
      </div>
      <textarea
        value={json}
        onChange={(e) => setJson(e.target.value)}
        placeholder={`{\n  "name": "John Doe",\n  "email": "john@example.com",\n  "age": 28,\n  "active": true\n}`}
        className="input h-40 font-mono text-xs resize-y"
        spellCheck={false}
      />
      {error && <p className="text-sm text-red-400">{error}</p>}
      <button
        onClick={handleParse}
        disabled={!json.trim()}
        className="btn-primary w-full"
      >
        Parse JSON → Build Schema
      </button>
    </div>
  );
}

const EXAMPLE_JSON = JSON.stringify(
  {
    name: 'John Doe',
    email: 'john@example.com',
    age: 28,
    company: 'Acme Corp',
    city: 'San Francisco',
    active: true,
    avatar: 'https://i.pravatar.cc/150',
    bio: 'Lorem ipsum dolor sit amet consectetur adipiscing elit.',
    created_at: '2024-01-15T10:30:00Z',
  },
  null,
  2
);
