import React, { useState, useMemo } from 'react';
import { ChevronUp, ChevronDown, Eye } from 'lucide-react';
import { createFileRoute, useNavigate } from '@tanstack/react-router';

interface ProfitEntry {
  id: number;
  userId: string;
  name: string;
  investAmount: number;
  cashbackPercent: number;
  cashbackReceived: number;
  investDate: string;
  status: 'RUNNING' | 'COMPLETED';
}

const SunTradeProfitTable: React.FC = () => {
  // Initial data based on the provided image
  const [data] = useState<ProfitEntry[]>([
    {
      id: 1,
      userId: 'ST292528',
      name: 'Sun Trade Global',
      investAmount: 5000.00,
      cashbackPercent: 1.00,
      cashbackReceived: 450.00,
      investDate: '15-04-2026 19:23:07',
      status: 'RUNNING',
    },
    // Mock data for pagination testing
    
  ]);

  // State Management
  const [searchTerm, setSearchTerm] = useState('');
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  // Filter & Search Logic
  const filteredData = useMemo(() => {
    return data.filter(item => 
      item.userId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.status.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [data, searchTerm]);

  // Pagination Calculations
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
   const navigate = useNavigate();

  return (
    <div className="p-4 md:p-6 bg-transparent min-h-screen font-sans text-[#444]">
      {/* Breadcrumb */}
      <nav className="mb-4 text-[12px] uppercase tracking-wide">
        <span className="text-slate-400 font-semibold">Financial Report / </span>
        <span className="text-[#3B82F6] font-bold cursor-pointer">SunTrade Profit</span>
      </nav>

      {/* Table Container with Outer Blue Border Styling */}
      <div className="bg-[#EBF5FF] rounded-2xl border border-blue-200 p-1 md:p-4 shadow-sm">
        <div className="bg-white rounded-xl overflow-hidden border border-blue-100">
          
          {/* Header Controls */}
          <div className="p-4 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-[14px]">
              <span>Show</span>
              <select 
                value={entriesPerPage}
                onChange={(e) => {
                  setEntriesPerPage(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="border border-slate-300 rounded px-1 py-1 outline-none bg-white min-w-[65px] h-8"
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
              <span>entries</span>
            </div>

            <div className="flex items-center gap-2 text-[14px] w-full md:w-auto justify-end">
              <span className="font-medium">Search:</span>
              <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="border border-slate-400 rounded px-2 py-1 w-full md:w-56 h-8 outline-none focus:ring-1 focus:ring-blue-400" 
              />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[1150px]">
              <thead>
                <tr className="bg-[#EBF3FE] text-[#4285F4] text-[13px] font-bold">
                  <SortableHeader label="#" />
                  <SortableHeader label="UserId" />
                  <SortableHeader label="Name" />
                  <SortableHeader label="Invest Amount" />
                  <SortableHeader label="Cashback Percent" />
                  <SortableHeader label="Cashback Received" />
                  <SortableHeader label="Invest Date" />
                  <SortableHeader label="Status" />
                  <SortableHeader label="Action" border={false} />
                </tr>
              </thead>
              <tbody className="text-[13px] text-slate-700">
                {currentItems.map((item, index) => (
                  <tr key={item.id} className="border-b border-blue-50 hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3 border-r border-blue-50 text-center">{startIndex + index + 1}</td>
                    <td className="px-4 py-3 border-r border-blue-50 text-center">{item.userId}</td>
                    <td className="px-4 py-3 border-r border-blue-50 text-center text-[#4285F4] font-medium">{item.name}</td>
                    <td className="px-4 py-3 border-r border-blue-50 text-center">
                      <span className="bg-[#28A745] text-white px-4 py-1 rounded-full font-bold text-[11px] inline-block shadow-sm">
                        $ {item.investAmount.toFixed(2)}
                      </span>
                    </td>
                    <td className="px-4 py-3 border-r border-blue-50 text-center">{item.cashbackPercent.toFixed(2)} %</td>
                    <td className="px-4 py-3 border-r border-blue-50 text-center">
                       <span className="bg-[#28A745] text-white px-4 py-1 rounded-full font-bold text-[11px] inline-block shadow-sm">
                        $ {item.cashbackReceived.toFixed(2)}
                      </span>
                    </td>
                    <td className="px-4 py-3 border-r border-blue-50 text-center">{item.investDate}</td>
                    <td className="px-4 py-3 border-r border-blue-50 text-center font-bold text-[11px]">{item.status}</td>
                    <td className="px-4 py-3 text-center">
                      <button 
                       onClick={() =>
      navigate({
        to: "/dashboard/roiIncomeDetails",
        params: {
          summaryId: item.id.toString(),
        },
      })
    }
                      className="bg-[#4285F4] hover:bg-blue-600 text-white px-4 py-1.5 rounded-lg text-[12px] font-bold flex items-center gap-1 mx-auto transition-all shadow-md">
                        <Eye size={14} fill="currentColor" />
                        More
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer Pagination */}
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


// Sub-component for Headers with sorting arrows
const SortableHeader: React.FC<{ label: string; border?: boolean }> = ({ label, border = true }) => (
  <th className={`px-4 py-3 cursor-pointer select-none group text-center whitespace-nowrap ${border ? 'border-r border-blue-200' : ''}`}>
    <div className="flex items-center justify-center gap-2">
      {label}
      <div className="flex flex-col text-[8px] opacity-30 group-hover:opacity-100 transition-opacity">
        <ChevronUp size={10} strokeWidth={4} />
        <ChevronDown size={10} strokeWidth={4} />
      </div>
    </div>
  </th>
);

export const Route = createFileRoute('/dashboard/profitIncome')({
  component: SunTradeProfitTable,
})