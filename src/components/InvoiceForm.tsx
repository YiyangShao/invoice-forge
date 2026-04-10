'use client';

import React from 'react';
import { InvoiceData, CurrencyCode, CURRENCIES } from '@/types';
import { TemplateSelector } from './TemplateSelector';

interface Props {
  invoice: InvoiceData;
  subtotal: number;
  taxAmount: number;
  total: number;
  onUpdateField: <K extends keyof InvoiceData>(field: K, value: InvoiceData[K]) => void;
  onUpdateFrom: <K extends keyof InvoiceData['from']>(field: K, value: string) => void;
  onUpdateTo: <K extends keyof InvoiceData['to']>(field: K, value: string) => void;
  onUpdateItem: (id: string, field: 'description' | 'quantity' | 'unitPrice', value: string | number) => void;
  onAddItem: () => void;
  onRemoveItem: (id: string) => void;
}

export function InvoiceForm({
  invoice,
  subtotal,
  taxAmount,
  total,
  onUpdateField,
  onUpdateFrom,
  onUpdateTo,
  onUpdateItem,
  onAddItem,
  onRemoveItem,
}: Props) {
  const currencies: CurrencyCode[] = ['USD', 'EUR', 'GBP', 'CAD', 'AUD'];

  return (
    <div className="bg-white border-r border-gray-200 h-full overflow-auto">
      <div className="p-6 space-y-6">
        {/* Invoice Details */}
        <section>
          <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Invoice Details</h2>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Invoice #</label>
              <input
                type="text"
                value={invoice.invoiceNumber}
                onChange={(e) => onUpdateField('invoiceNumber', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1a365d]/20 focus:border-[#1a365d]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Currency</label>
              <select
                value={invoice.currency}
                onChange={(e) => onUpdateField('currency', e.target.value as CurrencyCode)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1a365d]/20 focus:border-[#1a365d]"
              >
                {currencies.map((c) => (
                  <option key={c} value={c}>{CURRENCIES[c].symbol} {c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Date</label>
              <input
                type="date"
                value={invoice.date}
                onChange={(e) => onUpdateField('date', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1a365d]/20 focus:border-[#1a365d]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Due Date</label>
              <input
                type="date"
                value={invoice.dueDate}
                onChange={(e) => onUpdateField('dueDate', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1a365d]/20 focus:border-[#1a365d]"
              />
            </div>
          </div>
        </section>

        {/* Template */}
        <section>
          <TemplateSelector
            value={invoice.template}
            onChange={(template) => onUpdateField('template', template)}
          />
        </section>

        {/* From Address */}
        <section>
          <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">From</h2>
          <div className="space-y-2">
            <input
              type="text"
              placeholder="Your Name"
              value={invoice.from.name}
              onChange={(e) => onUpdateFrom('name', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1a365d]/20 focus:border-[#1a365d]"
            />
            <input
              type="text"
              placeholder="Company (optional)"
              value={invoice.from.company}
              onChange={(e) => onUpdateFrom('company', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1a365d]/20 focus:border-[#1a365d]"
            />
            <textarea
              placeholder="Address"
              value={invoice.from.address}
              onChange={(e) => onUpdateFrom('address', e.target.value)}
              rows={2}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1a365d]/20 focus:border-[#1a365d] resize-none"
            />
            <input
              type="email"
              placeholder="Email"
              value={invoice.from.email}
              onChange={(e) => onUpdateFrom('email', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1a365d]/20 focus:border-[#1a365d]"
            />
          </div>
        </section>

        {/* To Address */}
        <section>
          <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Bill To</h2>
          <div className="space-y-2">
            <input
              type="text"
              placeholder="Client Name"
              value={invoice.to.name}
              onChange={(e) => onUpdateTo('name', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1a365d]/20 focus:border-[#1a365d]"
            />
            <input
              type="text"
              placeholder="Company (optional)"
              value={invoice.to.company}
              onChange={(e) => onUpdateTo('company', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1a365d]/20 focus:border-[#1a365d]"
            />
            <textarea
              placeholder="Address"
              value={invoice.to.address}
              onChange={(e) => onUpdateTo('address', e.target.value)}
              rows={2}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1a365d]/20 focus:border-[#1a365d] resize-none"
            />
            <input
              type="email"
              placeholder="Email"
              value={invoice.to.email}
              onChange={(e) => onUpdateTo('email', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1a365d]/20 focus:border-[#1a365d]"
            />
          </div>
        </section>

        {/* Line Items */}
        <section>
          <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Items</h2>
          <div className="space-y-2">
            {invoice.items.map((item) => (
              <div key={item.id} className="bg-gray-50 rounded-lg p-3 space-y-2">
                <input
                  type="text"
                  placeholder="Description"
                  value={item.description}
                  onChange={(e) => onUpdateItem(item.id, 'description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#1a365d]/20 focus:border-[#1a365d]"
                />
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Qty</label>
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => onUpdateItem(item.id, 'quantity', parseInt(e.target.value) || 0)}
                      className="w-full px-3 py-2 border border-gray-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#1a365d]/20 focus:border-[#1a365d]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Unit Price</label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={item.unitPrice}
                      onChange={(e) => onUpdateItem(item.id, 'unitPrice', parseFloat(e.target.value) || 0)}
                      className="w-full px-3 py-2 border border-gray-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#1a365d]/20 focus:border-[#1a365d]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Total</label>
                    <div className="w-full px-3 py-2 bg-white border border-gray-200 rounded text-sm text-gray-600">
                      {CURRENCIES[invoice.currency].symbol}{item.total.toFixed(2)}
                    </div>
                  </div>
                </div>
                {invoice.items.length > 1 && (
                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="text-xs text-red-500 hover:text-red-700"
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
          </div>
          <button
            onClick={onAddItem}
            className="mt-2 w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-sm text-gray-500 hover:border-gray-400 hover:text-gray-700 transition-colors"
          >
            + Add Item
          </button>
        </section>

        {/* Tax */}
        <section>
          <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Tax</h2>
          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-600">Tax Rate (%)</label>
            <input
              type="number"
              min="0"
              max="100"
              step="0.5"
              value={invoice.taxRate}
              onChange={(e) => onUpdateField('taxRate', parseFloat(e.target.value) || 0)}
              className="w-24 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1a365d]/20 focus:border-[#1a365d]"
            />
            <span className="text-sm text-gray-500">
              = {CURRENCIES[invoice.currency].symbol}{taxAmount.toFixed(2)}
            </span>
          </div>
        </section>

        {/* Notes */}
        <section>
          <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Notes (optional)</h2>
          <textarea
            placeholder="Additional notes for the client..."
            value={invoice.notes}
            onChange={(e) => onUpdateField('notes', e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1a365d]/20 focus:border-[#1a365d] resize-none"
          />
        </section>

        {/* Totals Summary */}
        <section className="bg-gray-50 rounded-lg p-4">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Subtotal</span>
            <span>{CURRENCIES[invoice.currency].symbol}{subtotal.toFixed(2)}</span>
          </div>
          {invoice.taxRate > 0 && (
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Tax ({invoice.taxRate}%)</span>
              <span>{CURRENCIES[invoice.currency].symbol}{taxAmount.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between text-xl font-bold text-[#1a365d] pt-2 border-t border-gray-200">
            <span>Total</span>
            <span>{CURRENCIES[invoice.currency].symbol}{total.toFixed(2)}</span>
          </div>
        </section>
      </div>
    </div>
  );
}
