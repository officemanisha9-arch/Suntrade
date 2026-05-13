import React, { useState, useMemo } from 'react';
import { ChevronUp, ChevronDown, Clock } from 'lucide-react';
import { createFileRoute } from '@tanstack/react-router';

interface EGIEntry {
  id: number;
  userId: string;
  name: string;
  level: string;
  levelIncome: number;
  date: string;
  incomeFrom: string;
}

const EcosystemGrowthIncentives: React.FC = () => {
  // Mock data mimicking the image content
  const [data] = useState<EGIEntry[]>(() => {
    const baseData = [
      { id: 1, userId: 'ST292528', name: 'Sun Trade Global', level: 'Level 2', levelIncome: 0.8620, date: '29-04-2026 11:53:03', incomeFrom: 'ST479189' },
      { id: 2, userId: 'ST292528', name: 'Sun Trade Global', level: 'Level 2', levelIncome: 0.7600, date: '29-04-2026 11:49:03', incomeFrom: 'ST354640' },
      { id: 3, userId: 'ST292528', name: 'Sun Trade Global', level: 'Level 2', levelIncome: 0.0250, date: '29-04-2026 11:44:03', incomeFrom: 'ST460671' },
      { id: 4, userId: 'ST292528', name: 'Sun Trade Global', level: 'Level 2', levelIncome: 0.5800, date: '29-04-2026 11:43:03', incomeFrom: 'ST879570' },
      { id: 5, userId: 'ST292528', name: 'Sun Trade Global', level: 'Level 2', levelIncome: 1.5200, date: '29-04-2026 11:39:04', incomeFrom: 'ST242682' },
    ];

    // Generate up to 455 entries as seen in the image footer
    const extraData = Array.from({ length: 450 }, (_, i) => ({
      id: i + 6,
      userId: 'ST292528',
      name: 'Sun Trade Global',
      level: 'Level 2',
      levelIncome: Math.random() * 2,
      date: '28-04-2026 10:00:00',
      incomeFrom: `ST${Math.floor(100000 + Math.random() * 900000)}`,
    }));

    return [...baseData, ...extraData];
  });

  // State Management
  const [searchTerm, setSearchTerm] = useState('');
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  // Search/Filter Logic
  const filteredData = useMemo(() => {
    return data.filter(item => 
      item.userId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.incomeFrom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [data, searchTerm]);

  // Pagination Calculations
  const totalEntries = filteredData.length;
  const totalPages = Math.ceil(totalEntries / entriesPerPage);
  const startIndex = (currentPage - 1) * entriesPerPage;
  const endIndex = Math.min(startIndex + entriesPerPage, totalEntries);
  const currentItems = filteredData.slice(startIndex, endIndex);

  // Render Pagination Buttons (with ellipses logic)
  const renderPagination = () => {
    const pages = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 4) {
        pages.push(1, 2, 3, 4, 5, '...', totalPages);
      } else if (currentPage >= totalPages - 3) {
        pages.push(1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
      }
    }

    return pages.map((p, i) => (
      <button
        key={i}
        disabled={p === '...'}
        onClick={() => typeof p === 'number' && setCurrentPage(p)}
        className={`px-3 py-1.5 border text-sm transition-colors ${
          currentPage === p 
          ? 'bg-[#EBF3FE] text-slate-700 border-slate-300 font-semibold' 
          : 'bg-white text-slate-600 border-transparent hover:bg-slate-50'
        } ${p === '...' ? 'cursor-default' : ''}`}
      >
        {p}
      </button>
    ));
  };

  return (
    <div className="p-4 md:p-8 bg-transparent min-h-screen font-sans text-slate-600">
      {/* Breadcrumb Header */}
      <nav className="mb-6 text-[12px] uppercase tracking-wide">
        <span className="text-slate-400 font-bold">Financial Report / </span>
        <span className="text-[#4285F4] font-extrabold cursor-pointer">Ecosystem Growth Incentives ( EGI )</span>
      </nav>

      {/* Outer Blue Decorative Container */}
      <div className="bg-[#EBF5FF] rounded-2xl border border-blue-200 p-1 md:p-4 shadow-sm">
        <div className="bg-white rounded-xl overflow-hidden border border-blue-100">
          
          {/* Controls Bar */}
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
                <option value={50}>50</option>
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

          {/* Responsive Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[1000px]">
              <thead>
                <tr className="bg-[#EBF3FE] text-[#4285F4] text-[13px] font-bold">
                  <SortableHeader label="#" />
                  <SortableHeader label="UserId" />
                  <SortableHeader label="Name" />
                  <SortableHeader label="Level" />
                  <SortableHeader label="Level Income" />
                  <SortableHeader label="Date" />
                  <SortableHeader label="Income From" border={false} />
                </tr>
              </thead>
              <tbody className="text-[13px] text-slate-700">
                {currentItems.map((item, index) => (
                  <tr key={item.id} className="border-b border-blue-50 hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3 border-r border-blue-50 text-center">{startIndex + index + 1}</td>
                    <td className="px-4 py-3 border-r border-blue-50 text-center">{item.userId}</td>
                    <td className="px-4 py-3 border-r border-blue-50 text-center">{item.name}</td>
                    <td className="px-4 py-3 border-r border-blue-50 text-center">{item.level}</td>
                    <td className="px-4 py-3 border-r border-blue-50 text-center">
                      <span className="bg-[#28A745] text-white px-4 py-1 rounded-full font-bold text-[11px] inline-flex items-center gap-1 shadow-sm">
                        $ {item.levelIncome.toFixed(4)}
                      </span>
                    </td>
                    <td className="px-4 py-3 border-r border-blue-50 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <Clock size={12} className="text-slate-500" />
                        {item.date}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center">{item.incomeFrom}</td>
                  </tr>
                ))}
                {currentItems.length === 0 && (
                  <tr>
                    <td colSpan={7} className="text-center py-10 text-slate-400 italic">No matching records found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Footer Navigation */}
          <div className="p-4 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[14px]">
              Showing {totalEntries > 0 ? startIndex + 1 : 0} to {endIndex} of {totalEntries} entries
            </p>

            <div className="flex items-center">
              <button 
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(prev => prev - 1)}
                className="px-3 py-1.5 text-sm text-slate-500 hover:text-[#4285F4] disabled:opacity-30 disabled:cursor-not-allowed font-medium"
              >
                Previous
              </button>
              <div className="flex border rounded overflow-hidden mx-1 border-slate-200">
                {renderPagination()}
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

// Sub-component for Table Headers with Sort Icons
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

export const Route = createFileRoute('/dashboard/levelOnPRofit')({
  component: EcosystemGrowthIncentives,
})