import React from 'react';
import { InvoiceData, CURRENCIES } from '@/types';
import { formatCurrency } from '@/lib/pdf';

interface Props {
  invoice: InvoiceData;
  subtotal: number;
  taxAmount: number;
  total: number;
}

export function ProfessionalTemplate({ invoice, subtotal, taxAmount, total }: Props) {
  const { from, to, items, currency, taxRate } = invoice;
  const currencyInfo = CURRENCIES[currency];

  return (
    <div className="bg-white p-12 min-h-[297mm] text-black" style={{ fontFamily: 'Georgia, serif' }}>
      {/* Header */}
      <div className="flex justify-between items-start mb-12">
        <div>
          <h1 className="text-4xl font-bold text-[#1a365d] mb-2">INVOICE</h1>
          <p className="text-gray-500 text-sm">Invoice # {invoice.invoiceNumber}</p>
        </div>
        <div className="text-right">
          <div className="mb-4">
            <p className="text-2xl font-bold text-[#1a365d]">{currencyInfo.symbol} {total.toFixed(2)}</p>
            <p className="text-sm text-gray-500 uppercase">{currency}</p>
          </div>
          <div className="text-sm text-gray-600">
            <p><span className="font-semibold">Date:</span> {invoice.date}</p>
            <p><span className="font-semibold">Due:</span> {invoice.dueDate}</p>
          </div>
        </div>
      </div>

      {/* Addresses */}
      <div className="grid grid-cols-2 gap-8 mb-12">
        <div>
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">From</h3>
          <p className="font-semibold text-lg">{from.name || 'Your Name'}</p>
          {from.company && <p className="text-gray-700">{from.company}</p>}
          {from.address && <p className="text-gray-600 whitespace-pre-line">{from.address}</p>}
          {from.email && <p className="text-gray-600">{from.email}</p>}
        </div>
        <div>
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Bill To</h3>
          <p className="font-semibold text-lg">{to.name || 'Client Name'}</p>
          {to.company && <p className="text-gray-700">{to.company}</p>}
          {to.address && <p className="text-gray-600 whitespace-pre-line">{to.address}</p>}
          {to.email && <p className="text-gray-600">{to.email}</p>}
        </div>
      </div>

      {/* Items Table */}
      <div className="mb-8">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-[#1a365d]">
              <th className="text-left py-3 text-xs font-bold text-gray-400 uppercase tracking-wider">Description</th>
              <th className="text-center py-3 text-xs font-bold text-gray-400 uppercase tracking-wider w-20">Qty</th>
              <th className="text-right py-3 text-xs font-bold text-gray-400 uppercase tracking-wider w-28">Unit Price</th>
              <th className="text-right py-3 text-xs font-bold text-gray-400 uppercase tracking-wider w-28">Amount</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-b border-gray-200">
                <td className="py-4 text-gray-800">{item.description || 'Item'}</td>
                <td className="py-4 text-center text-gray-600">{item.quantity}</td>
                <td className="py-4 text-right text-gray-600">{formatCurrency(item.unitPrice, currency)}</td>
                <td className="py-4 text-right text-gray-800 font-medium">{formatCurrency(item.total, currency)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Totals */}
      <div className="flex justify-end mb-8">
        <div className="w-64">
          <div className="flex justify-between py-2 text-gray-600">
            <span>Subtotal</span>
            <span>{formatCurrency(subtotal, currency)}</span>
          </div>
          {taxRate > 0 && (
            <div className="flex justify-between py-2 text-gray-600">
              <span>Tax ({taxRate}%)</span>
              <span>{formatCurrency(taxAmount, currency)}</span>
            </div>
          )}
          <div className="flex justify-between py-3 border-t-2 border-[#1a365d] text-lg font-bold text-[#1a365d]">
            <span>Total</span>
            <span>{formatCurrency(total, currency)}</span>
          </div>
        </div>
      </div>

      {/* Notes */}
      {invoice.notes && (
        <div className="mt-8 pt-8 border-t border-gray-200">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Notes</h3>
          <p className="text-gray-600 whitespace-pre-line text-sm">{invoice.notes}</p>
        </div>
      )}
    </div>
  );
}
