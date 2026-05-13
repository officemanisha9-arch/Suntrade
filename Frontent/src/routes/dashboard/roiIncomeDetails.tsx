import { ChevronUp, ChevronDown } from 'lucide-react';
import { createFileRoute, useParams } from '@tanstack/react-router';
import { useMemo, useState } from 'react';

interface ProfitDetail {
  srNo: number;
  userId: string;
  name: string;
  amount: number;
  releaseDate: string;
  summaryId: string;
}

const SunTradeProfitDetails: React.FC = () => {
  useParams({
        from: '/dashboard/roiIncomeDetails',
    });

  const [allData] = useState<ProfitDetail[]>([
    {
      srNo: 1,
      userId: 'ST292528',
      name: 'Sun Trade Global',
      amount: 50,
      releaseDate: '16-04-2026 19:24:03',
      summaryId: '1',
    },
    {
      srNo: 2,
      userId: 'ST292528',
      name: 'Sun Trade Global',
      amount: 50,
      releaseDate: '17-04-2026 19:24:03',
      summaryId: '1',
    },
    {
      srNo: 3,
      userId: 'ST555222',
      name: 'Another User',
      amount: 50,
      releaseDate: '18-04-2026 19:24:03',
      summaryId: '2',
    },
     {
      srNo: 4,
      userId: 'ST292528',
      name: 'Sun Trade Global',
      amount: 50,
      releaseDate: '16-04-2026 19:24:03',
      summaryId: '1',
    },
    {
      srNo: 5,
      userId: 'ST292528',
      name: 'Sun Trade Global',
      amount: 50,
      releaseDate: '17-04-2026 19:24:03',
      summaryId: '1',
    },
    {
      srNo: 6,
      userId: 'ST555222',
      name: 'Another User',
      amount: 50,
      releaseDate: '18-04-2026 19:24:03',
      summaryId: '2',
    }, {
      srNo: 7,
      userId: 'ST292528',
      name: 'Sun Trade Global',
      amount: 50,
      releaseDate: '16-04-2026 19:24:03',
      summaryId: '1',
    },
    {
      srNo: 7,
      userId: 'ST292528',
      name: 'Sun Trade Global',
      amount: 50,
      releaseDate: '17-04-2026 19:24:03',
      summaryId: '1',
    },
    {
      srNo: 8,
      userId: 'ST555222',
      name: 'Another User',
      amount: 50,
      releaseDate: '18-04-2026 19:24:03',
      summaryId: '2',
    },
  ]);

  // States for filters and pagination
  const [searchTerm, setSearchTerm] = useState('');
  const [entriesPerPage, setEntriesPerPage] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);

  // Logic: Search Filter
  const filteredData = useMemo(() => {
    return allData.filter(item => 
      item.userId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.releaseDate.includes(searchTerm)
    );
  }, [allData, searchTerm]);

  // Logic: Pagination Calculations
  const totalEntries = filteredData.length;
  const totalPages = Math.ceil(totalEntries / entriesPerPage);
  const startIndex = (currentPage - 1) * entriesPerPage;
  const endIndex = Math.min(startIndex + entriesPerPage, totalEntries);
  const currentItems = filteredData.slice(startIndex, endIndex);

  return (
    <div className="p-4 md:p-8 bg-[#F0F2F5] min-h-screen font-sans text-slate-600">
      {/* Breadcrumb */}
      <nav className="mb-6 text-[13px] uppercase tracking-wide">
        <span className="text-slate-400 font-semibold">Financial Report / </span>
        <span className="text-[#4285F4] font-bold cursor-pointer">SunTrade Profit Details</span>
      </nav>

      {/* Main Card Container */}
      <div className="bg-[#EBF5FF] rounded-2xl border border-blue-200 p-1 md:p-4 shadow-sm">
        <div className="bg-white rounded-xl overflow-hidden border border-blue-100">
          
          {/* Controls: Entries per page and Search */}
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
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={25}>25</option>
              </select>
              <span>entries</span>
            </div>

            <div className="flex flex-col items-end gap-1 w-full md:w-auto">
              <div className="flex items-center gap-2 text-[14px]">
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
          </div>

          {/* Table Implementation */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="bg-[#EBF3FE] text-[#4285F4] text-[13px] font-bold">
                  <TableHeader label="Sr No." />
                  <TableHeader label="User Id" />
                  <TableHeader label="Name" />
                  <TableHeader label="Amount" />
                  <TableHeader label="Release Date" border={false} />
                </tr>
              </thead>
              <tbody className="text-[13px] text-slate-700">
                {currentItems.map((item, index) => (
                  <tr key={item.srNo} className="border-b border-blue-50 hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3 border-r border-blue-50 text-center">{item.srNo}</td>
                    <td className="px-4 py-3 border-r border-blue-50 text-center">{item.userId}</td>
                    <td className="px-4 py-3 border-r border-blue-50 text-center">{item.name}</td>
                    <td className="px-4 py-3 border-r border-blue-50 text-center">
                      <span className="bg-[#28A745] text-white px-4 py-1 rounded-full font-bold text-[11px] inline-block shadow-sm">
                        $ {item.amount.toFixed(2)}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">{item.releaseDate}</td>
                  </tr>
                ))}
                {currentItems.length === 0 && (
                  <tr>
                    <td colSpan={5} className="text-center py-10 text-slate-400 italic">No records found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Footer: Page Info and Navigation */}
          <div className="p-4 flex flex-col md:flex-row justify-between items-center gap-4 border-t border-blue-50">
            <p className="text-[14px]">
              Showing {totalEntries > 0 ? startIndex + 1 : 0} to {endIndex} of {totalEntries} entries
            </p>

            <div className="flex items-center gap-2">
              <button 
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(prev => prev - 1)}
                className="px-3 py-1 text-sm text-slate-600 hover:text-[#4285F4] disabled:opacity-30 disabled:cursor-not-allowed font-medium"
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
                className="px-3 py-1 text-sm text-slate-600 hover:text-[#4285F4] disabled:opacity-30 disabled:cursor-not-allowed font-medium"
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

// Reusable Header Component with sorting visual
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

export const Route = createFileRoute('/dashboard/roiIncomeDetails')({
  component: SunTradeProfitDetails,
})
