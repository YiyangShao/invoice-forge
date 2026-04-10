'use client';

import React, { useRef } from 'react';
import { InvoiceData } from '@/types';
import { ProfessionalTemplate } from './templates/Professional';
import { ModernTemplate } from './templates/Modern';
import { MinimalTemplate } from './templates/Minimal';

interface Props {
  invoice: InvoiceData;
  subtotal: number;
  taxAmount: number;
  total: number;
  onDownload: () => void;
}

export function InvoicePreview({ invoice, subtotal, taxAmount, total, onDownload }: Props) {
  const previewRef = useRef<HTMLDivElement>(null);

  const templates = {
    professional: ProfessionalTemplate,
    modern: ModernTemplate,
    minimal: MinimalTemplate,
  };

  const TemplateComponent = templates[invoice.template];

  return (
    <div className="flex flex-col h-full bg-gray-100">
      {/* Toolbar */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <h2 className="text-sm font-medium text-gray-700">Preview</h2>
        <button
          onClick={onDownload}
          className="bg-[#1a365d] hover:bg-[#2d4a7c] text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
        >
          Download PDF
        </button>
      </div>

      {/* Preview Area */}
      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-[210mm] mx-auto shadow-xl rounded-lg overflow-hidden">
          <div ref={previewRef} className="bg-white">
            <TemplateComponent
              invoice={invoice}
              subtotal={subtotal}
              taxAmount={taxAmount}
              total={total}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
