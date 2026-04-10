'use client';

import React from 'react';

type Template = 'professional' | 'modern' | 'minimal';

interface Props {
  value: Template;
  onChange: (template: Template) => void;
}

const templates = [
  { id: 'professional' as const, name: 'Professional', description: 'Classic corporate style' },
  { id: 'modern' as const, name: 'Modern', description: 'Bold gradient accent' },
  { id: 'minimal' as const, name: 'Minimal', description: 'Clean and spacious' },
];

export function TemplateSelector({ value, onChange }: Props) {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-2">Template</label>
      <div className="grid grid-cols-3 gap-2">
        {templates.map((t) => (
          <button
            key={t.id}
            onClick={() => onChange(t.id)}
            className={`p-3 rounded-lg border-2 text-left transition-all ${
              value === t.id
                ? 'border-[#1a365d] bg-[#1a365d]/5'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <p className="font-medium text-gray-900 text-sm">{t.name}</p>
            <p className="text-xs text-gray-500 mt-0.5">{t.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
