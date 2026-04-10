import React from 'react';
import { InvoiceData, CURRENCIES } from '@/types';
import { formatCurrency } from '@/lib/pdf';

interface Props {
  invoice: InvoiceData;
  subtotal: number;
  taxAmount: number;
  total: number;
}

export function MinimalTemplate({ invoice, subtotal, taxAmount, total }: Props) {
  const { from, to, items, currency, taxRate } = invoice;
  const currencyInfo = CURRENCIES[currency];

  return (
    <div className="bg-white min-h-[297mm] text-black" style={{ fontFamily: 'Helvetica Neue, Arial, sans-serif' }}>
      <div className="p-16">
        {/* Header */}
        <div className="flex justify-between items-baseline mb-16">
          <h1 className="text-6xl font-light tracking-tight text-gray-900">Invoice</h1>
          <div className="text-right">
            <p className="text-gray-400 text-sm mb-1">#{invoice.invoiceNumber}</p>
            <p className="text-4xl font-light text-gray-900">{currencyInfo.symbol} {total.toFixed(2)}</p>
            <p className="text-gray-400 text-sm uppercase mt-1">{currency}</p>
          </div>
        </div>

        {/* Meta */}
        <div className="flex gap-16 mb-16 text-sm text-gray-500">
          <div>
            <p className="text-gray-300 uppercase tracking-widest text-xs mb-1">Date</p>
            <p>{invoice.date}</p>
          </div>
          <div>
            <p className="text-gray-300 uppercase tracking-widest text-xs mb-1">Due</p>
            <p>{invoice.dueDate}</p>
          </div>
        </div>

        {/* Addresses */}
        <div className="flex gap-16 mb-16">
          <div className="flex-1">
            <p className="text-gray-300 uppercase tracking-widest text-xs mb-3">From</p>
            <p className="text-gray-900 font-medium">{from.name || 'Your Name'}</p>
            {from.company && <p className="text-gray-500">{from.company}</p>}
            {from.address && <p className="text-gray-400 whitespace-pre-line mt-1">{from.address}</p>}
            {from.email && <p className="text-gray-400 mt-1">{from.email}</p>}
          </div>
          <div className="flex-1">
            <p className="text-gray-300 uppercase tracking-widest text-xs mb-3">To</p>
            <p className="text-gray-900 font-medium">{to.name || 'Client Name'}</p>
            {to.company && <p className="text-gray-500">{to.company}</p>}
            {to.address && <p className="text-gray-400 whitespace-pre-line mt-1">{to.address}</p>}
            {to.email && <p className="text-gray-400 mt-1">{to.email}</p>}
          </div>
        </div>

        {/* Items */}
        <div className="mb-16">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 text-gray-300 uppercase tracking-widest text-xs font-medium">Description</th>
                <th className="text-center py-3 text-gray-300 uppercase tracking-widest text-xs font-medium w-16">Qty</th>
                <th className="text-right py-3 text-gray-300 uppercase tracking-widest text-xs font-medium w-28">Amount</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-b border-gray-100">
                  <td className="py-4 text-gray-700">{item.description || 'Item'}</td>
                  <td className="py-4 text-center text-gray-500">{item.quantity}</td>
                  <td className="py-4 text-right text-gray-700">{formatCurrency(item.total, currency)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="flex justify-end">
          <div className="w-56">
            <div className="flex justify-between py-2 text-gray-400 text-sm">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal, currency)}</span>
            </div>
            {taxRate > 0 && (
              <div className="flex justify-between py-2 text-gray-400 text-sm">
                <span>Tax ({taxRate}%)</span>
                <span>{formatCurrency(taxAmount, currency)}</span>
              </div>
            )}
            <div className="flex justify-between py-4 border-t border-gray-200 text-xl font-medium">
              <span className="text-gray-900">Total</span>
              <span className="text-gray-900">{formatCurrency(total, currency)}</span>
            </div>
          </div>
        </div>

        {/* Notes */}
        {invoice.notes && (
          <div className="mt-16 pt-8 border-t border-gray-100">
            <p className="text-gray-300 uppercase tracking-widest text-xs mb-2">Notes</p>
            <p className="text-gray-400 whitespace-pre-line text-sm">{invoice.notes}</p>
          </div>
        )}
      </div>
    </div>
  );
}
