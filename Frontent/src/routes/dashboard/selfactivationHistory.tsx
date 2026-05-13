import React, { useState, useMemo } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { createFileRoute } from '@tanstack/react-router';

interface TradeEntry {
  id: number;
  userId: string;
  name: string;
  packageAmount: number;
  dateOfActivation: string;
  purchaseBy: string;
  status: 'RELEASED' | 'PENDING';
}

const TradePurchaseHistory: React.FC = () => {
  const [data] = useState<TradeEntry[]>([
    {
      id: 1,
      userId: 'ST292528',
      name: 'Sun Trade Global',
      packageAmount: 1000.00,
      dateOfActivation: '30-04-2026 11:48:49',
      purchaseBy: 'Sun Trade Global (User ID:ST292528)',
      status: 'RELEASED',
    },
    // Adding sample data to demonstrate pagination
    ...Array.from({ length: 15 }, (_, i) => ({
      id: i + 2,
      userId: `ST${Math.floor(100000 + Math.random() * 900000)}`,
      name: 'Sample User Name',
      packageAmount: 500.00,
      dateOfActivation: '30-04-2026 12:00:00',
      purchaseBy: 'Sun Trade Global (User ID:ST292528)',
      status: 'RELEASED' as const,
    })),
  ]);

  // States
  const [searchTerm, setSearchTerm] = useState('');
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  // Filter Logic
  const filteredData = useMemo(() => {
    return data.filter(item => 
      item.userId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.purchaseBy.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [data, searchTerm]);

  // Pagination Logic
  const totalEntries = filteredData.length;
  const totalPages = Math.ceil(totalEntries / entriesPerPage);
  const startIndex = (currentPage - 1) * entriesPerPage;
  const endIndex = Math.min(startIndex + entriesPerPage, totalEntries);
  const currentItems = filteredData.slice(startIndex, endIndex);

  // Pagination Renderer
  const renderPaginationButtons = () => {
    const pages: (number | string)[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push("...");
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      for (let i = start; i <= end; i++) pages.push(i);
      if (currentPage < totalPages - 2) pages.push("...");
      pages.push(totalPages);
    }

    return pages.map((page, index) => (
      <button
        key={index}
        disabled={page === "..."}
        onClick={() => typeof page === "number" && setCurrentPage(page)}
        className={`min-w-[34px] h-[34px] px-2 text-sm border transition-all ${
          currentPage === page
            ? "bg-[#F4F7FB] text-slate-700 border-slate-300 font-semibold"
            : page === "..."
            ? "border-transparent text-slate-400 cursor-default"
            : "bg-white text-slate-600 border-transparent hover:bg-slate-50"
        }`}
      >
        {page}
      </button>
    ));
  };

  return (
    <div className="p-4 md:p-8 bg-transparent min-h-screen font-sans text-slate-600">
      {/* Breadcrumb - Matches image */}
      <nav className="mb-6 text-[14px]">
        <span className="text-slate-400">Activation / </span>
        <span className="text-[#4285F4] font-medium cursor-pointer">Self Activation History</span>
      </nav>

      {/* Main Container */}
      <div className="bg-[#EBF5FF] rounded-2xl border border-blue-200 p-1 md:p-4 shadow-sm">
        <div className="bg-white rounded-xl overflow-hidden border border-blue-100">
          
          {/* Top Controls */}
          <div className="p-4 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-[15px]">
              <span>Show</span>
              <select 
                value={entriesPerPage}
                onChange={(e) => {
                  setEntriesPerPage(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="border border-slate-300 rounded px-1 py-1 outline-none bg-white min-w-[60px]"
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
              <span>entries</span>
            </div>

            <div className="flex items-center gap-2 text-[15px] w-full md:w-auto">
              <span className="font-medium">Search:</span>
              <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="border border-slate-400 rounded px-2 py-1 w-full md:w-64 outline-none focus:border-[#4285F4]" 
              />
            </div>
          </div>

          {/* Table Container */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[1050px]">
              <thead>
                <tr className="bg-[#EBF5FF] text-[#4285F4] text-[13px] font-bold">
                  <SortableHeader label="Sr No." />
                  <SortableHeader label="User Id" />
                  <SortableHeader label="Name" />
                  <SortableHeader label="Package Amount" />
                  <SortableHeader label="Date of Activation" />
                  <SortableHeader label="Purchase By" />
                  <SortableHeader label="Status" border={false} />
                </tr>
              </thead>
              <tbody className="text-[13px] font-medium text-slate-700">
                {currentItems.map((item, index) => (
                  <tr key={item.id} className="border-b border-blue-50 hover:bg-slate-50">
                    <td className="px-4 py-3 border-r border-blue-100 text-center">{startIndex + index + 1}</td>
                    <td className="px-4 py-3 border-r border-blue-100 text-center">{item.userId}</td>
                    <td className="px-4 py-3 border-r border-blue-100 text-center">{item.name}</td>
                    <td className="px-4 py-3 border-r border-blue-100 text-center">
                      {item.packageAmount.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 border-r border-blue-100 text-center">{item.dateOfActivation}</td>
                    <td className="px-4 py-3 border-r border-blue-100 text-center">{item.purchaseBy}</td>
                    <td className="px-4 py-3 text-center">
                      <span className="bg-[#28A745] text-white px-3 py-1 rounded-full text-[11px] font-bold">
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer Info & Pagination */}
          <div className="p-4 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[14px]">
              Showing {totalEntries > 0 ? startIndex + 1 : 0} to {endIndex} of {totalEntries} entries
            </p>

            <div className="flex items-center">
              <button 
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(prev => prev - 1)}
                className="px-3 py-1 text-sm text-slate-500 hover:text-[#4285F4] disabled:opacity-30 disabled:cursor-not-allowed font-medium"
              >
                Previous
              </button>
              <div className="flex border rounded overflow-hidden mx-1 border-slate-200">
                {renderPaginationButtons()}
              </div>
              <button 
                disabled={currentPage === totalPages || totalEntries === 0}
                onClick={() => setCurrentPage(prev => prev + 1)}
                className="px-3 py-1 text-sm text-slate-500 hover:text-[#4285F4] disabled:opacity-30 disabled:cursor-not-allowed font-medium"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const SortableHeader: React.FC<{ label: string; border?: boolean }> = ({ label, border = true }) => (
  <th className={`px-4 py-3 cursor-pointer select-none group text-center ${border ? 'border-r border-blue-200' : ''}`}>
    <div className="flex items-center justify-center gap-2">
      {label}
      <div className="flex flex-col text-[8px] opacity-30 group-hover:opacity-100">
        <ChevronUp size={10} strokeWidth={4} />
        <ChevronDown size={10} strokeWidth={4} />
      </div>
    </div>
  </th>
);

export const Route = createFileRoute('/dashboard/selfactivationHistory')({
  component: TradePurchaseHistory,
})