export interface Address {
  name: string;
  company: string;
  address: string;
  email: string;
}

export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface InvoiceData {
  invoiceNumber: string;
  date: string;
  dueDate: string;
  from: Address;
  to: Address;
  items: LineItem[];
  currency: 'USD' | 'EUR' | 'GBP' | 'CAD' | 'AUD';
  taxRate: number;
  notes: string;
  template: 'professional' | 'modern' | 'minimal';
}

export const CURRENCIES = {
  USD: { symbol: '$', code: 'USD' },
  EUR: { symbol: '€', code: 'EUR' },
  GBP: { symbol: '£', code: 'GBP' },
  CAD: { symbol: 'C$', code: 'CAD' },
  AUD: { symbol: 'A$', code: 'AUD' },
} as const;

export type CurrencyCode = keyof typeof CURRENCIES;
