'use client';

import React, { useRef, useCallback } from 'react';
import { useInvoiceForm } from '@/hooks/useInvoiceForm';
import { InvoiceForm } from '@/components/InvoiceForm';
import { InvoicePreview } from '@/components/InvoicePreview';
import { generatePDF, generateFilename } from '@/lib/pdf';

export default function Home() {
  const {
    invoice,
    isLoaded,
    updateField,
    updateFrom,
    updateTo,
    updateItem,
    addItem,
    removeItem,
    subtotal,
    taxAmount,
    total,
  } = useInvoiceForm();

  const previewRef = useRef<HTMLDivElement>(null);

  const handleDownload = useCallback(async () => {
    if (!previewRef.current) return;
    const filename = generateFilename(invoice);
    await generatePDF(previewRef.current, filename);
  }, [invoice]);

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between max-w-screen-2xl mx-auto">
          <div>
            <h1 className="text-xl font-bold text-gray-900">InvoiceForge</h1>
            <p className="text-xs text-gray-500">Invoices without the subscription</p>
          </div>
          <div className="text-sm text-gray-500">
            <span className="inline-flex items-center px-2 py-1 rounded-full bg-green-100 text-green-700 text-xs font-medium">
              Lifetime License
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex h-[calc(100vh-57px)]">
        {/* Left: Form */}
        <div className="w-1/2 border-r border-gray-200 overflow-auto">
          <InvoiceForm
            invoice={invoice}
            subtotal={subtotal}
            taxAmount={taxAmount}
            total={total}
            onUpdateField={updateField}
            onUpdateFrom={updateFrom}
            onUpdateTo={updateTo}
            onUpdateItem={updateItem}
            onAddItem={addItem}
            onRemoveItem={removeItem}
          />
        </div>

        {/* Right: Preview */}
        <div className="w-1/2 overflow-hidden" ref={previewRef}>
          <InvoicePreview
            invoice={invoice}
            subtotal={subtotal}
            taxAmount={taxAmount}
            total={total}
            onDownload={handleDownload}
          />
        </div>
      </main>
    </div>
  );
}
