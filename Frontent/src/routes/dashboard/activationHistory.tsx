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
}

const TradePurchaseHistory: React.FC = () => {
  // Mock Data mimicking the image content
  const [data] = useState<TradeEntry[]>([
    { id: 1, userId: 'ST508778', name: 'Vinod Parmar', packageAmount: 10.00, dateOfActivation: '25-04-2026 21:05:59', purchaseBy: 'Sun Trade Global (User ID:ST292528)' },
    { id: 2, userId: 'ST132902', name: 'Bhupendra shekhawat', packageAmount: 1052.00, dateOfActivation: '25-04-2026 11:10:03', purchaseBy: 'Sun Trade Global (User ID:ST292528)' },
    { id: 3, userId: 'ST139148', name: 'Arvind kumar Namdev', packageAmount: 40.00, dateOfActivation: '24-04-2026 21:57:52', purchaseBy: 'Sun Trade Global (User ID:ST292528)' },
    { id: 4, userId: 'ST355942', name: 'Pikkili suresh kumar', packageAmount: 20.00, dateOfActivation: '24-04-2026 13:53:29', purchaseBy: 'Sun Trade Global (User ID:ST292528)' },
    { id: 5, userId: 'ST583818', name: 'Vinayaka G', packageAmount: 10.00, dateOfActivation: '24-04-2026 12:57:01', purchaseBy: 'Sun Trade Global (User ID:ST292528)' },
    // Adding extra mock items to demonstrate 78 total entries as seen in image
    ...Array.from({ length: 73 }, (_, i) => ({
      id: i + 6,
      userId: `ST${Math.floor(100000 + Math.random() * 900000)}`,
      name: 'Sample User',
      packageAmount: 50.00,
      dateOfActivation: '23-04-2026 10:00:00',
      purchaseBy: 'Sun Trade Global (User ID:ST292528)'
    }))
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

  // Generate Page Numbers (showing 1, 2, 3, 4, 5... 16 style)
  const renderPaginationButtons = () => {
  const pages: (number | string)[] = [];

  // If pages are small
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
  } else {
    // First page always
    pages.push(1);

    // Left dots
    if (currentPage > 3) {
      pages.push("...");
    }

    // Middle pages
    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    // Right dots
    if (currentPage < totalPages - 2) {
      pages.push("...");
    }

    // Last page always
    pages.push(totalPages);
  }

  return pages.map((page, index) => {
    const isActive = currentPage === page;

    return (
      <button
        key={index}
        disabled={page === "..."}
        onClick={() =>
          typeof page === "number" && setCurrentPage(page)
        }
        className={`
          min-w-[38px] h-[38px] px-3 text-sm border transition-all
          ${
            isActive
              ? "bg-[#F4F7FB] text-slate-700 border-slate-300 font-semibold shadow-sm"
              : page === "..."
              ? "border-transparent bg-transparent cursor-default text-slate-400"
              : "bg-white text-slate-600 border-transparent hover:bg-slate-50"
          }
        `}
      >
        {page}
      </button>
    );
  });
};

  return (
    <div className="p-4 md:p-8 bg-[#] min-h-auto font-sans text-slate-600">
      {/* Breadcrumb */}
      <nav className="mb-6 text-[13px]">
        <span className="text-slate-400">Trade Purchase / </span>
        <span className="text-[#4285F4] font-medium cursor-pointer">Trade Purchase History</span>
      </nav>

      {/* Main Container */}
      <div className="bg-white rounded-xl shadow-sm border border-blue-100 overflow-hidden">
        
        {/* Top Controls */}
        <div className="p-4 flex flex-col md:flex-row justify-between items-center gap-4 border-b border-blue-50">
          <div className="flex items-center gap-2 text-sm">
            <span>Show</span>
            <select 
              value={entriesPerPage}
              onChange={(e) => {
                setEntriesPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="border border-slate-300 rounded px-2 py-1 outline-none bg-white focus:ring-1 focus:ring-blue-200"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
            <span>entries</span>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <span className="font-medium">Search:</span>
            <input 
              type="text" 
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="border border-slate-300 rounded px-2 py-1.5 w-full md:w-64 outline-none focus:ring-1 focus:ring-blue-200" 
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1000px]">
            <thead>
              <tr className="bg-[#EBF3FE] text-[#4285F4] text-[13px] font-bold">
                <SortableHeader label="Sr No." />
                <SortableHeader label="User Id" />
                <SortableHeader label="Name" />
                <SortableHeader label="Package Amount" />
                <SortableHeader label="Date of Activation" />
                <SortableHeader label="Purchase By" border={false} />
              </tr>
            </thead>
            <tbody className="text-[13px]">
              {currentItems.map((item, index) => (
                <tr key={item.id} className="border-b border-blue-50 hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3 border-r border-blue-50 text-center">{startIndex + index + 1}</td>
                  <td className="px-4 py-3 border-r border-blue-50">{item.userId}</td>
                  <td className="px-4 py-3 border-r border-blue-50">{item.name}</td>
                  <td className="px-4 py-3 border-r border-blue-50 text-center">{item.packageAmount.toFixed(2)}</td>
                  <td className="px-4 py-3 border-r border-blue-50">{item.dateOfActivation}</td>
                  <td className="px-4 py-3">{item.purchaseBy}</td>
                </tr>
              ))}
              {currentItems.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center py-10 text-slate-400 italic">No matching records found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer Info & Pagination */}
        <div className="p-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm">
            Showing {totalEntries > 0 ? startIndex + 1 : 0} to {endIndex} of {totalEntries} entries
          </p>

          <div className="flex items-center">
            <button 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => prev - 1)}
              className="px-3 py-1 text-sm text-slate-600 hover:text-[#4285F4] disabled:opacity-30 disabled:cursor-not-allowed font-medium"
            >
              Previous
            </button>
            <div className="flex border rounded overflow-hidden mx-1 border-slate-200">
              {renderPaginationButtons()}
            </div>
            <button 
              disabled={currentPage === totalPages || totalEntries === 0}
              onClick={() => setCurrentPage(prev => prev + 1)}
              className="px-3 py-1 text-sm text-slate-600 hover:text-[#4285F4] disabled:opacity-30 disabled:cursor-not-allowed font-medium"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Sub-component for Sortable Table Headers
const SortableHeader: React.FC<{ label: string; border?: boolean }> = ({ label, border = true }) => (
  <th className={`px-4 py-3 cursor-pointer select-none group ${border ? 'border-r border-blue-200/50' : ''}`}>
    <div className="flex items-center justify-center gap-2">
      {label}
      <div className="flex flex-col text-[8px] opacity-30 group-hover:opacity-100 transition-opacity">
        <ChevronUp size={10} strokeWidth={4} />
        <ChevronDown size={10} strokeWidth={4} />
      </div>
    </div>
  </th>
);

export const Route = createFileRoute('/dashboard/activationHistory')({
  component: TradePurchaseHistory,
})