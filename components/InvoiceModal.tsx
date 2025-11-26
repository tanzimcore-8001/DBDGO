import React from 'react';
import { motion } from 'framer-motion';
import { X, Printer, Download as DownloadIcon, Truck } from 'lucide-react';
import { User } from '../types';

interface Invoice {
  id: string;
  bookingId: string;
  date: string;
  amount: number;
  status: string;
}

interface InvoiceModalProps {
  invoice: Invoice;
  user: User;
  onClose: () => void;
}

const InvoiceModal: React.FC<InvoiceModalProps> = ({ invoice, user, onClose }) => {
  const tax = invoice.amount * 0.08;
  const subtotal = invoice.amount - tax;

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    // In a real app, this would trigger a PDF generation API
    alert(`Simulating download for invoice ${invoice.id}...`);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl max-h-[90vh] flex flex-col print:shadow-none print:border-none"
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute -top-4 -right-4 z-20 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-600 hover:text-red-600 transition-colors print:hidden"
        >
          <X size={20} />
        </button>

        <div className="flex-1 overflow-y-auto p-8 md:p-12">
          {/* Header */}
          <div className="flex justify-between items-start pb-8 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="bg-orange-600 text-white p-3 rounded-xl">
                <Truck size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-black text-slate-900">DBD<span className="text-orange-600">GO</span></h1>
                <p className="text-xs text-slate-500">Logistics Reimagined</p>
              </div>
            </div>
            <div className="text-right">
              <h2 className="text-3xl font-bold text-slate-400 uppercase tracking-widest">Invoice</h2>
              <p className="font-mono text-sm text-slate-500">{invoice.id}</p>
            </div>
          </div>

          {/* Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase mb-2">Bill To</p>
              <p className="font-bold text-slate-800 text-lg">{user.company}</p>
              <p className="text-slate-600">{user.name}</p>
              <p className="text-slate-600">{user.addressLine1 || '123 Logistics Way'}</p>
              <p className="text-slate-600">{user.email}</p>
            </div>
            <div className="text-left md:text-right">
              <p className="text-xs font-bold text-slate-400 uppercase mb-2">Invoice Date</p>
              <p className="font-bold text-slate-800">{invoice.date}</p>
              <p className="text-xs font-bold text-slate-400 uppercase mt-4 mb-2">Booking ID</p>
              <p className="font-bold text-slate-800">{invoice.bookingId}</p>
            </div>
          </div>

          {/* Line Items Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-500 uppercase text-xs">
                <tr>
                  <th className="px-6 py-3 font-bold rounded-l-lg">Description</th>
                  <th className="px-6 py-3 font-bold text-center">Qty</th>
                  <th className="px-6 py-3 font-bold text-right">Unit Price</th>
                  <th className="px-6 py-3 font-bold text-right rounded-r-lg">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr className="text-slate-700">
                  <td className="px-6 py-4 font-bold">Freight Service ({invoice.bookingId})</td>
                  <td className="px-6 py-4 text-center font-medium">1</td>
                  <td className="px-6 py-4 text-right font-mono">${subtotal.toFixed(2)}</td>
                  <td className="px-6 py-4 text-right font-mono">${subtotal.toFixed(2)}</td>
                </tr>
                 <tr className="text-slate-700">
                  <td className="px-6 py-4 font-bold">State Tax & Fees (8%)</td>
                  <td className="px-6 py-4 text-center font-medium">1</td>
                  <td className="px-6 py-4 text-right font-mono">${tax.toFixed(2)}</td>
                  <td className="px-6 py-4 text-right font-mono">${tax.toFixed(2)}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Totals */}
          <div className="flex justify-end mt-8">
            <div className="w-full max-w-xs space-y-4">
              <div className="flex justify-between font-medium text-slate-600">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-medium text-slate-600">
                <span>Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-black text-2xl text-slate-900 pt-4 border-t border-slate-200">
                <span>Total Due</span>
                <span>${invoice.amount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-green-600 bg-green-50 p-3 rounded-lg">
                <span className="font-bold text-lg">Paid in Full</span>
                <span className="font-mono text-lg">${invoice.amount.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end gap-4 rounded-b-3xl print:hidden">
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 px-5 py-2 bg-slate-100 text-slate-700 font-bold text-sm rounded-xl hover:bg-slate-200 transition-colors"
          >
            <Printer size={16} /> Print
          </button>
          <button 
            onClick={handleDownload}
            className="flex items-center gap-2 px-5 py-2 bg-slate-900 text-white font-bold text-sm rounded-xl hover:bg-slate-800 transition-colors"
          >
            <DownloadIcon size={16} /> Download PDF
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default InvoiceModal;
