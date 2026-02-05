'use client';

import { useState } from 'react';
import { SchemaField, FieldType, FIELD_TYPES } from '@/lib/types';

interface SchemaBuilderProps {
  fields: SchemaField[];
  onChange: (fields: SchemaField[]) => void;
}

export function SchemaBuilder({ fields, onChange }: SchemaBuilderProps) {
  const addField = () => {
    onChange([...fields, { name: '', type: 'string' }]);
  };

  const updateField = (index: number, updated: SchemaField) => {
    const newFields = [...fields];
    newFields[index] = updated;
    onChange(newFields);
  };

  const removeField = (index: number) => {
    onChange(fields.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-gray-300">Schema Fields</h3>
        <button onClick={addField} className="btn-secondary text-xs px-3 py-1.5">
          + Add Field
        </button>
      </div>

      {fields.length === 0 && (
        <div className="rounded-lg border border-dashed border-gray-700 p-8 text-center">
          <p className="text-sm text-gray-500">No fields yet. Add a field or paste JSON above.</p>
        </div>
      )}

      <div className="space-y-2">
        {fields.map((field, index) => (
          <FieldRow
            key={index}
            field={field}
            onChange={(updated) => updateField(index, updated)}
            onRemove={() => removeField(index)}
            depth={0}
          />
        ))}
      </div>
    </div>
  );
}

interface FieldRowProps {
  field: SchemaField;
  onChange: (field: SchemaField) => void;
  onRemove: () => void;
  depth: number;
}

function FieldRow({ field, onChange, onRemove, depth }: FieldRowProps) {
  const [expanded, setExpanded] = useState(true);
  const hasChildren = field.type === 'object' || field.type === 'array';

  const addChild = () => {
    if (field.type === 'object') {
      onChange({
        ...field,
        children: [...(field.children || []), { name: '', type: 'string' }],
      });
    } else if (field.type === 'array') {
      onChange({
        ...field,
        arrayItemChildren: [
          ...(field.arrayItemChildren || []),
          { name: '', type: 'string' },
        ],
      });
    }
  };

  const updateChild = (index: number, updated: SchemaField) => {
    if (field.type === 'object') {
      const newChildren = [...(field.children || [])];
      newChildren[index] = updated;
      onChange({ ...field, children: newChildren });
    } else if (field.type === 'array') {
      const newChildren = [...(field.arrayItemChildren || [])];
      newChildren[index] = updated;
      onChange({ ...field, arrayItemChildren: newChildren });
    }
  };

  const removeChild = (index: number) => {
    if (field.type === 'object') {
      onChange({
        ...field,
        children: (field.children || []).filter((_, i) => i !== index),
      });
    } else if (field.type === 'array') {
      onChange({
        ...field,
        arrayItemChildren: (field.arrayItemChildren || []).filter(
          (_, i) => i !== index
        ),
      });
    }
  };

  const children =
    field.type === 'object'
      ? field.children || []
      : field.arrayItemChildren || [];

  return (
    <div
      className="rounded-lg border border-gray-800 bg-gray-900/50"
      style={{ marginLeft: depth * 16 }}
    >
      <div className="flex items-center gap-2 p-3">
        {hasChildren && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-gray-500 hover:text-gray-300 transition-colors"
          >
            <svg
              className={`h-4 w-4 transition-transform ${expanded ? 'rotate-90' : ''}`}
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        )}
        <input
          type="text"
          value={field.name}
          onChange={(e) => onChange({ ...field, name: e.target.value })}
          placeholder="Field name"
          className="input flex-1 max-w-[200px]"
        />
        <select
          value={field.type}
          onChange={(e) => {
            const newType = e.target.value as FieldType;
            const updated: SchemaField = { ...field, type: newType };
            if (newType === 'object') {
              updated.children = updated.children || [];
            } else if (newType === 'array') {
              updated.arrayItemType = updated.arrayItemType || 'string';
              updated.arrayCount = updated.arrayCount || 3;
            }
            onChange(updated);
          }}
          className="input max-w-[160px]"
        >
          {Object.entries(
            FIELD_TYPES.reduce(
              (acc, ft) => {
                if (!acc[ft.category]) acc[ft.category] = [];
                acc[ft.category].push(ft);
                return acc;
              },
              {} as Record<string, typeof FIELD_TYPES>
            )
          ).map(([category, types]) => (
            <optgroup key={category} label={category}>
              {types.map((ft) => (
                <option key={ft.value} value={ft.value}>
                  {ft.label}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
        {field.type === 'array' && !field.arrayItemChildren?.length && (
          <>
            <select
              value={field.arrayItemType || 'string'}
              onChange={(e) =>
                onChange({ ...field, arrayItemType: e.target.value as FieldType })
              }
              className="input max-w-[130px]"
            >
              {FIELD_TYPES.filter((ft) => ft.value !== 'object' && ft.value !== 'array').map(
                (ft) => (
                  <option key={ft.value} value={ft.value}>
                    {ft.label}
                  </option>
                )
              )}
            </select>
            <input
              type="number"
              value={field.arrayCount || 3}
              onChange={(e) =>
                onChange({ ...field, arrayCount: parseInt(e.target.value) || 3 })
              }
              min={1}
              max={100}
              className="input w-16"
              title="Array length"
            />
          </>
        )}
        <button
          onClick={onRemove}
          className="text-gray-500 hover:text-red-400 transition-colors p-1"
          title="Remove field"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {hasChildren && expanded && (
        <div className="border-t border-gray-800 p-3 space-y-2">
          {children.map((child, index) => (
            <FieldRow
              key={index}
              field={child}
              onChange={(updated) => updateChild(index, updated)}
              onRemove={() => removeChild(index)}
              depth={depth + 1}
            />
          ))}
          <button
            onClick={addChild}
            className="text-xs text-brand-400 hover:text-brand-300 transition-colors"
          >
            + Add nested field
          </button>
        </div>
      )}
    </div>
  );
}
