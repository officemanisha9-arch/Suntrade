import { createFileRoute } from '@tanstack/react-router'
import React, { useState, useMemo } from 'react';
import { ChevronUp, ChevronDown, Clock } from 'lucide-react';

interface AmbassadorEntry {
  id: number;
  userId: string;
  name: string;
  directIncome: number;
  referralPercent: number;
  investAmount: number;
  date: string;
  incomeFrom: string;
}

const AmbassadorCreditReport: React.FC = () => {
  // Initial data based on image_0f8ca3.png
  const [data] = useState<AmbassadorEntry[]>([
    { id: 1, userId: 'ST292528', name: 'Sun Trade Global', directIncome: 28.850, referralPercent: 5.00, investAmount: 577.00, date: '21-04-2026 13:40:42', incomeFrom: 'ST818962' },
    { id: 2, userId: 'ST292528', name: 'Sun Trade Global', directIncome: 500.000, referralPercent: 5.00, investAmount: 10000.00, date: '20-04-2026 09:36:54', incomeFrom: 'ST721329' },
    { id: 3, userId: 'ST292528', name: 'Sun Trade Global', directIncome: 100.000, referralPercent: 5.00, investAmount: 2000.00, date: '18-04-2026 22:16:53', incomeFrom: 'ST395378' },
    { id: 4, userId: 'ST292528', name: 'Sun Trade Global', directIncome: 50.000, referralPercent: 5.00, investAmount: 1000.00, date: '15-04-2026 19:25:57', incomeFrom: 'ST818962' },
    { id: 5, userId: 'ST292528', name: 'Sun Trade Global', directIncome: 50.000, referralPercent: 5.00, investAmount: 1000.00, date: '15-04-2026 19:25:29', incomeFrom: 'ST721329' },
    { id: 6, userId: 'ST292528', name: 'Sun Trade Global', directIncome: 10.000, referralPercent: 5.00, investAmount: 200.00, date: '14-04-2026 10:15:00', incomeFrom: 'ST112233' },
  ]);

  // States
  const [searchTerm, setSearchTerm] = useState('');
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  // Search/Filter Logic
  const filteredData = useMemo(() => {
    return data.filter(item => 
      item.userId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.incomeFrom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.date.includes(searchTerm)
    );
  }, [data, searchTerm]);

  // Pagination Logic
  const totalEntries = filteredData.length;
  const totalPages = Math.ceil(totalEntries / entriesPerPage);
  const startIndex = (currentPage - 1) * entriesPerPage;
  const endIndex = Math.min(startIndex + entriesPerPage, totalEntries);
  const currentItems = filteredData.slice(startIndex, endIndex);

  return (
    <div className="p-4 md:p-8 bg-[#F0F2F5] min-h-screen font-sans text-slate-600">
      {/* Breadcrumb Header */}
      <nav className="mb-6 text-[12px] uppercase tracking-wide">
        <span className="text-slate-400 font-bold">Financial Report / </span>
        <span className="text-[#4285F4] font-extrabold cursor-pointer">Ambassador Credit</span>
      </nav>

      {/* Outer Blue Decorative Box */}
      <div className="bg-[#EBF5FF] rounded-2xl border border-blue-200 p-1 md:p-4 shadow-sm">
        <div className="bg-white rounded-xl overflow-hidden border border-blue-100">
          
          {/* Controls: Search and Entries */}
          <div className="p-4 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-[15px]">
              <span>Show</span>
              <select 
                value={entriesPerPage}
                onChange={(e) => {
                  setEntriesPerPage(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="border border-slate-300 rounded px-1 py-1 outline-none bg-white min-w-[65px] h-9"
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={25}>25</option>
              </select>
              <span>entries</span>
            </div>

            <div className="flex items-center gap-2 text-[15px] w-full md:w-auto justify-end">
              <span className="font-medium">Search:</span>
              <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="border border-slate-400 rounded px-2 py-1 w-full md:w-64 h-9 outline-none focus:border-blue-400" 
              />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[1100px]">
              <thead>
                <tr className="bg-[#EBF3FE] text-[#4285F4] text-[13px] font-bold">
                  <TableHeader label="#" />
                  <TableHeader label="UserId" />
                  <TableHeader label="Name" />
                  <TableHeader label="Direct Income" />
                  <TableHeader label="Referral Percent" />
                  <TableHeader label="Invest Amount" />
                  <TableHeader label="Date" />
                  <TableHeader label="Income From" border={false} />
                </tr>
              </thead>
              <tbody className="text-[13px] text-slate-700">
                {currentItems.map((item, index) => (
                  <tr key={item.id} className="border-b border-blue-50 hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3 border-r border-blue-50 text-center">{startIndex + index + 1}</td>
                    <td className="px-4 py-3 border-r border-blue-50 text-center">{item.userId}</td>
                    <td className="px-4 py-3 border-r border-blue-50 text-center">{item.name}</td>
                    
                    {/* Green Badge for Income */}
                    <td className="px-4 py-3 border-r border-blue-50 text-center">
                      <span className="bg-[#28A745] text-white px-4 py-1 rounded-full font-bold text-[11px] inline-flex items-center gap-1 shadow-sm">
                        $ {item.directIncome.toFixed(3)}
                      </span>
                    </td>
                    
                    <td className="px-4 py-3 border-r border-blue-50 text-center font-medium">
                      {item.referralPercent.toFixed(2)} %
                    </td>
                    
                    {/* Red Badge for Invest Amount */}
                    <td className="px-4 py-3 border-r border-blue-50 text-center">
                      <span className="bg-[#DC3545] text-white px-4 py-1 rounded-full font-bold text-[11px] inline-block shadow-sm">
                        $ {item.investAmount.toFixed(2)}
                      </span>
                    </td>
                    
                    <td className="px-4 py-3 border-r border-blue-50 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <Clock size={12} className="text-slate-500" />
                        {item.date}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center font-medium">{item.incomeFrom}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer: Pagination */}
          <div className="p-4 flex flex-col md:flex-row justify-between items-center gap-4 border-t border-blue-50">
            <p className="text-[14px]">
              Showing {totalEntries > 0 ? startIndex + 1 : 0} to {endIndex} of {totalEntries} entries
            </p>

            <div className="flex items-center gap-1">
              <button 
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(prev => prev - 1)}
                className="px-3 py-1.5 text-sm text-slate-500 hover:text-[#4285F4] disabled:opacity-30 disabled:cursor-not-allowed font-medium"
              >
                Previous
              </button>
              
              <div className="flex border rounded overflow-hidden border-slate-300">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(pageNum => (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`min-w-[34px] h-[34px] text-sm font-semibold border-r last:border-r-0 border-slate-300 transition-colors ${
                      currentPage === pageNum 
                      ? 'bg-[#F4F7FB] text-slate-700' 
                      : 'bg-white text-slate-500 hover:bg-slate-50'
                    }`}
                  >
                    {pageNum}
                  </button>
                ))}
              </div>

              <button 
                disabled={currentPage === totalPages || totalEntries === 0}
                onClick={() => setCurrentPage(prev => prev + 1)}
                className="px-3 py-1.5 text-sm text-slate-500 hover:text-[#4285F4] disabled:opacity-30 disabled:cursor-not-allowed font-medium"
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

// Sub-component for Sortable Table Headers
const TableHeader: React.FC<{ label: string; border?: boolean }> = ({ label, border = true }) => (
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

export const Route = createFileRoute('/dashboard/directIncome')({
  component: AmbassadorCreditReport,
})