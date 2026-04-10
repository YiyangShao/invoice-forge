import React from 'react';
import { InvoiceData, CURRENCIES } from '@/types';
import { formatCurrency } from '@/lib/pdf';

interface Props {
  invoice: InvoiceData;
  subtotal: number;
  taxAmount: number;
  total: number;
}

export function ModernTemplate({ invoice, subtotal, taxAmount, total }: Props) {
  const { from, to, items, currency, taxRate } = invoice;
  const currencyInfo = CURRENCIES[currency];

  return (
    <div className="bg-white min-h-[297mm] text-black" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* Accent Header */}
      <div className="bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] text-white p-10">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-5xl font-bold mb-2">Invoice</h1>
            <p className="text-white/80 text-sm">#{invoice.invoiceNumber}</p>
          </div>
          <div className="text-right">
            <p className="text-4xl font-bold">{currencyInfo.symbol} {total.toFixed(2)}</p>
            <p className="text-white/80 text-sm uppercase mt-1">{currency}</p>
          </div>
        </div>
      </div>

      {/* Info Bar */}
      <div className="bg-gray-50 px-10 py-6 flex justify-between border-b border-gray-200">
        <div>
          <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Date</p>
          <p className="font-medium">{invoice.date}</p>
        </div>
        <div>
          <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Due Date</p>
          <p className="font-medium">{invoice.dueDate}</p>
        </div>
        <div>
          <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Status</p>
          <p className="font-medium text-[#6366f1]">Unpaid</p>
        </div>
      </div>

      {/* Addresses */}
      <div className="grid grid-cols-2 gap-0">
        <div className="p-10 bg-gray-50/50">
          <h3 className="text-xs text-gray-400 uppercase tracking-wider mb-3">From</h3>
          <p className="font-bold text-lg text-gray-900">{from.name || 'Your Name'}</p>
          {from.company && <p className="text-gray-600">{from.company}</p>}
          {from.address && <p className="text-gray-500 whitespace-pre-line mt-1">{from.address}</p>}
          {from.email && <p className="text-gray-500 mt-1">{from.email}</p>}
        </div>
        <div className="p-10 bg-white border-l border-gray-200">
          <h3 className="text-xs text-gray-400 uppercase tracking-wider mb-3">Bill To</h3>
          <p className="font-bold text-lg text-gray-900">{to.name || 'Client Name'}</p>
          {to.company && <p className="text-gray-600">{to.company}</p>}
          {to.address && <p className="text-gray-500 whitespace-pre-line mt-1">{to.address}</p>}
          {to.email && <p className="text-gray-500 mt-1">{to.email}</p>}
        </div>
      </div>

      {/* Items */}
      <div className="px-10 py-6">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-gray-900">
              <th className="text-left py-3 text-xs font-bold text-gray-400 uppercase tracking-wider">Description</th>
              <th className="text-center py-3 text-xs font-bold text-gray-400 uppercase tracking-wider w-16">Qty</th>
              <th className="text-right py-3 text-xs font-bold text-gray-400 uppercase tracking-wider w-28">Price</th>
              <th className="text-right py-3 text-xs font-bold text-gray-400 uppercase tracking-wider w-28">Total</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-b border-gray-100">
                <td className="py-5 text-gray-800">{item.description || 'Item'}</td>
                <td className="py-5 text-center text-gray-600">{item.quantity}</td>
                <td className="py-5 text-right text-gray-600">{formatCurrency(item.unitPrice, currency)}</td>
                <td className="py-5 text-right text-gray-800 font-medium">{formatCurrency(item.total, currency)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Totals */}
      <div className="px-10 py-6">
        <div className="flex justify-end">
          <div className="w-64">
            <div className="flex justify-between py-2 text-gray-500">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal, currency)}</span>
            </div>
            {taxRate > 0 && (
              <div className="flex justify-between py-2 text-gray-500">
                <span>Tax ({taxRate}%)</span>
                <span>{formatCurrency(taxAmount, currency)}</span>
              </div>
            )}
            <div className="flex justify-between py-4 bg-gray-900 text-white text-xl font-bold rounded-lg px-4 mt-2">
              <span>Total</span>
              <span>{formatCurrency(total, currency)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Notes */}
      {invoice.notes && (
        <div className="px-10 py-6 border-t border-gray-200">
          <h3 className="text-xs text-gray-400 uppercase tracking-wider mb-2">Notes</h3>
          <p className="text-gray-500 whitespace-pre-line text-sm">{invoice.notes}</p>
        </div>
      )}
    </div>
  );
}
