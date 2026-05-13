import React, { useMemo, useState } from 'react';
import { Send, Lock } from 'lucide-react';
import { createFileRoute } from '@tanstack/react-router';

interface Transaction {
  id: string;
  receiverName: string;
  receiverId: string;
  amount: number;
  dateTime: string;
}

const FundTransfer: React.FC = () => {
  // Mock Data
  const [transactions] = useState<Transaction[]>([
    {
      id: '1',
      receiverName: 'Raghav sharma',
      receiverId: 'ST886354',
      amount: 500.00,
      dateTime: '15 Apr, 2026 19:34'
    }
  ]);

  const [formData, setFormData] = useState({
    amount: '',
    receiverId: '',
    transactionPassword: ''
  });

    const itemsPerPage = 2;
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(
    transactions.length / itemsPerPage
  );

  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    return transactions.slice(start, end);
  }, [transactions, currentPage]);

  return (
    <div className="min-h-auto bg-[#] p-6 lg:p-10 font-sans">
      {/* Page Header */}
      <header className="mb-8">
        <h1 className="text-3xl font-extrabold text-[#FF8A00] tracking-tight">Fund Transfer</h1>
        <p className="text-gray-500 font-medium">Manage and move your capital instantly</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-7xl mx-auto">
        
        {/* Left Column: Send Funds Form */}
        <section className="lg:col-span-4 bg-white rounded-2xl border border-blue-200 shadow-sm p-6">
          <div className="flex items-center gap-2 mb-6 text-[#5D5FEF]">
            <Send size={20} className="rotate-[320deg]" />
            <h2 className="text-lg font-bold text-[#1E293B]">Send Funds</h2>
          </div>

          {/* Current Balance Card */}
          <div className="bg-gradient-to-r from-[#818CF8] to-[#5D5FEF] rounded-xl p-6 text-white mb-8 shadow-md">
            <p className="text-xs font-semibold opacity-80 mb-1">Current Balance</p>
            <p className="text-3xl font-bold">$3,237.50</p>
          </div>

          {/* Form Fields */}
          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-2">Your ID</label>
                <input 
                  disabled 
                  value="ST292528" 
                  className="w-full bg-[#F1F5F9] border-2 border-dotted border-blue-300 rounded-lg px-3 py-2.5 text-sm font-semibold text-gray-600 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-2">Your Name</label>
                <input 
                  disabled 
                  value="Sun Trade Global" 
                  className="w-full bg-[#F1F5F9] border-2 border-dotted border-blue-300 rounded-lg px-3 py-2.5 text-sm font-semibold text-gray-600 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 mb-2">Amount to Transfer ($)</label>
              <input 
                type="number"
                placeholder="0.00"
                className="w-full bg-[#F1F5F9] border border-blue-200 rounded-lg px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                value={formData.amount}
                onChange={(e) => setFormData({...formData, amount: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 mb-2">Receiver UserID *</label>
              <input 
                type="text"
                placeholder="Enter Receiver ID"
                className="w-full bg-[#F1F5F9] border border-blue-200 rounded-lg px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                value={formData.receiverId}
                onChange={(e) => setFormData({...formData, receiverId: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 mb-2">Receiver Name</label>
              <input 
                disabled
                placeholder=""
                className="w-full bg-[#F1F5F9] border-2 border-dotted border-blue-300 rounded-lg px-4 py-3 text-sm outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 mb-2">Transaction Password</label>
              <input 
                type="password"
                placeholder="........"
                className="w-full bg-[#F1F5F9] border border-blue-200 rounded-lg px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                value={formData.transactionPassword}
                onChange={(e) => setFormData({...formData, transactionPassword: e.target.value})}
              />
            </div>

            <button className="w-full bg-[#0052CC] hover:bg-[#0747A6] text-white font-bold py-4 rounded-lg transition-colors shadow-lg active:scale-[0.99] mt-4">
              Execute Transfer
            </button>
          </form>
        </section>

        {/* Right Column: Recent Transactions */}
        <section className="lg:col-span-8 bg-white rounded-2xl border border-blue-200 shadow-sm overflow-hidden min-h-[600px] flex flex-col">
          <div className="p-6">
            <h2 className="text-lg font-bold text-[#1E293B]">Recent Transactions</h2>
          </div>

      <div className="w-full overflow-hidden">

  {/* Responsive Table */}
  
    <div className="overflow-x-auto rounded-2xl border border-blue-100">
        <table className="min-w-[600px] w-full text-left">

          <thead>
            <tr className="bg-[#EBF5FF] text-[#475569] text-[10px] sm:text-[11px] font-bold uppercase">
              <th className="px-4 sm:px-6 py-4 border-r border-blue-100">
                Receiver
              </th>

              <th className="px-4 sm:px-6 py-4 border-r border-blue-100">
                Amount
              </th>

              <th className="px-4 sm:px-6 py-4">
                Date & Time
              </th>
            </tr>
          </thead>

          <tbody>
            {paginatedData.map((tx) => (
              <tr
                key={tx.id}
                className="border-b border-gray-50 text-xs sm:text-sm hover:bg-blue-50/30"
              >
                <td className="px-4 sm:px-6 py-4 border-r border-gray-50">
                  <div className="font-bold text-gray-800">
                    {tx.receiverName}
                  </div>

                  <div className="text-[10px] sm:text-xs text-gray-400 uppercase">
                    ID: {tx.receiverId}
                  </div>
                </td>

                <td className="px-4 sm:px-6 py-4 border-r border-gray-50">
                  <span className="bg-[#FFECEC] text-[#FF4D4D] px-3 py-1.5 rounded-full font-bold text-xs">
                    -${tx.amount.toFixed(2)}
                  </span>
                </td>

                <td className="px-4 sm:px-6 py-4 text-gray-500">
                  {tx.dateTime}
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

      {/* Functional Pagination */}
      <div className="mt-5 sm:mt-6 flex justify-center items-center gap-2 flex-wrap">

        {/* Prev */}
        <button
          onClick={() =>
            setCurrentPage((prev) =>
              Math.max(prev - 1, 1)
            )
          }
          disabled={currentPage === 1}
          className="px-3 h-9 rounded-md border text-sm disabled:opacity-40"
        >
          Prev
        </button>

        {/* Page Numbers */}
        {[...Array(totalPages)].map((_, index) => {
          const page = index + 1;

          return (
            <button
              key={page}
              onClick={() =>
                setCurrentPage(page)
              }
              className={`w-9 h-9 rounded-md font-bold text-sm transition-all ${
                currentPage === page
                  ? 'bg-[#2490EB] text-white shadow-md'
                  : 'border text-gray-600 hover:bg-blue-50'
              }`}
            >
              {page}
            </button>
          );
        })}

        {/* Next */}
        <button
          onClick={() =>
            setCurrentPage((prev) =>
              Math.min(prev + 1, totalPages)
            )
          }
          disabled={currentPage === totalPages}
          className="px-3 h-9 rounded-md border text-sm disabled:opacity-40"
        >
          Next
        </button>

      </div>
    </div>
    
        </section>

      </div>
    </div>
  );
};
export const Route = createFileRoute("/dashboard/FundTransfer")({
  component: FundTransfer,
});
export default FundTransfer;