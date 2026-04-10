import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { InvoiceData, CURRENCIES } from '@/types';

export async function generatePDF(element: HTMLElement, filename: string): Promise<void> {
  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    logging: false,
    backgroundColor: '#ffffff',
  });

  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();

  const imgWidth = pageWidth;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;

  let heightLeft = imgHeight;
  let position = 0;

  pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
  heightLeft -= pageHeight;

  while (heightLeft > 0) {
    position = heightLeft - imgHeight;
    pdf.addPage();
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;
  }

  pdf.save(filename);
}

export function formatCurrency(amount: number, currency: InvoiceData['currency']): string {
  const info = CURRENCIES[currency];
  return `${info.symbol}${amount.toFixed(2)}`;
}

export function generateFilename(invoice: InvoiceData): string {
  const clientName = invoice.to.name || invoice.to.company || 'Client';
  const safeName = clientName.replace(/[^a-zA-Z0-9]/g, '');
  return `Invoice-${invoice.invoiceNumber}-${safeName}.pdf`;
}
