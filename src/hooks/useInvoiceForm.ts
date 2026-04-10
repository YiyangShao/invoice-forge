'use client';

import { useState, useEffect, useCallback } from 'react';
import { InvoiceData, LineItem, Address, CurrencyCode } from '@/types';

const STORAGE_KEY = 'invoiceforge_data';

const generateInvoiceNumber = () => {
  const num = Math.floor(Math.random() * 900) + 100;
  return `INV-${num}`;
};

const generateId = () => Math.random().toString(36).substring(2, 9);

const emptyAddress: Address = {
  name: '',
  company: '',
  address: '',
  email: '',
};

const createEmptyItem = (): LineItem => ({
  id: generateId(),
  description: '',
  quantity: 1,
  unitPrice: 0,
  total: 0,
});

const today = new Date().toISOString().split('T')[0];
const dueDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

const defaultInvoice: InvoiceData = {
  invoiceNumber: generateInvoiceNumber(),
  date: today,
  dueDate: dueDate,
  from: emptyAddress,
  to: emptyAddress,
  items: [createEmptyItem()],
  currency: 'USD',
  taxRate: 0,
  notes: '',
  template: 'professional',
};

export function useInvoiceForm() {
  const [invoice, setInvoice] = useState<InvoiceData>(defaultInvoice);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        // Restore saved data, but regenerate invoice number for new invoice
        setInvoice({
          ...parsed,
          invoiceNumber: generateInvoiceNumber(),
          items: parsed.items?.length > 0 ? parsed.items : [createEmptyItem()],
        });
      }
    } catch (e) {
      // Ignore parse errors
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage on change (debounced)
  useEffect(() => {
    if (!isLoaded) return;
    const timeout = setTimeout(() => {
      try {
        const { invoiceNumber, ...rest } = invoice; // Don't persist invoice number
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...rest }));
      } catch (e) {
        // Ignore storage errors
      }
    }, 500);
    return () => clearTimeout(timeout);
  }, [invoice, isLoaded]);

  const updateField = useCallback(<K extends keyof InvoiceData>(
    field: K,
    value: InvoiceData[K]
  ) => {
    setInvoice(prev => ({ ...prev, [field]: value }));
  }, []);

  const updateFrom = useCallback(<K extends keyof Address>(
    field: K,
    value: Address[K]
  ) => {
    setInvoice(prev => ({
      ...prev,
      from: { ...prev.from, [field]: value },
    }));
  }, []);

  const updateTo = useCallback(<K extends keyof Address>(
    field: K,
    value: Address[K]
  ) => {
    setInvoice(prev => ({
      ...prev,
      to: { ...prev.to, [field]: value },
    }));
  }, []);

  const updateItem = useCallback((id: string, field: keyof LineItem, value: string | number) => {
    setInvoice(prev => ({
      ...prev,
      items: prev.items.map(item => {
        if (item.id !== id) return item;
        const updated = { ...item, [field]: value };
        if (field === 'quantity' || field === 'unitPrice') {
          updated.total = Number(updated.quantity) * Number(updated.unitPrice);
        }
        return updated;
      }),
    }));
  }, []);

  const addItem = useCallback(() => {
    setInvoice(prev => ({
      ...prev,
      items: [...prev.items, createEmptyItem()],
    }));
  }, []);

  const removeItem = useCallback((id: string) => {
    setInvoice(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== id),
    }));
  }, []);

  const subtotal = invoice.items.reduce((sum, item) => sum + item.total, 0);
  const taxAmount = subtotal * (invoice.taxRate / 100);
  const total = subtotal + taxAmount;

  return {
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
  };
}
