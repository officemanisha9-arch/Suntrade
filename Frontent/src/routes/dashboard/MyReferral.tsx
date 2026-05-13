import React, { useState, useMemo } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { createFileRoute } from '@tanstack/react-router';

interface ReferralMember {
  id: number;
  userId: string;
  name: string;
  email: string;
  phone: string;
  registerDate: string;
  status: 'Active' | 'Inactive';
  activeDate: string;
}

const MyReferral: React.FC = () => {
  // Mock Data
  const initialData: ReferralMember[] = [
    { id: 1, userId: 'ST395378', name: 'Ajay', email: 'ajayjat8011@gmail.com', phone: '8003489753', registerDate: '18-04-2026 22:16:20', status: 'Active', activeDate: '2026-04-18 22:16:53' },
    { id: 2, userId: 'ST818962', name: 'Sun Trade', email: 'suntradeglobal5@gmail.com', phone: '', registerDate: '15-04-2026 18:54:31', status: 'Active', activeDate: '2026-04-15 19:25:57' },
    { id: 3, userId: 'ST721329', name: 'Aryan Joshi', email: 'suntradeglobal5@gmail.com', phone: '9999999999', registerDate: '15-04-2026 18:52:58', status: 'Active', activeDate: '2026-04-15 19:25:29' },
    { id: 4, userId: 'ST825926', name: 'Rajeev Sharma', email: 'suntradeglobal5@gmail.com', phone: '9999999999', registerDate: '15-04-2026 18:51:24', status: 'Active', activeDate: '2026-04-15 19:24:35' },
    // Adding extra items to demonstrate pagination
    { id: 5, userId: 'ST112233', name: 'John Doe', email: 'john@example.com', phone: '1234567890', registerDate: '14-04-2026 10:00:00', status: 'Active', activeDate: '2026-04-14 10:05:00' },
  ];

  // State
  const [searchTerm, setSearchTerm] = useState('');
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  // Filter Logic
  const filteredData = useMemo(() => {
    return initialData.filter((item) =>
      Object.values(item).some((val) =>
        val.toString().toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  }, [searchTerm]);

  // Pagination Logic
  const totalPages = Math.ceil(filteredData.length / entriesPerPage);
  const startIndex = (currentPage - 1) * entriesPerPage;
  const currentEntries = filteredData.slice(startIndex, startIndex + entriesPerPage);

  return (
    <div className="min-h-screen bg-[#F0F4F8] p-4 lg:p-8 font-sans text-slate-700">
      {/* Breadcrumb */}
      <nav className="mb-4 text-sm font-medium">
        <span className="text-slate-400">Team Network / </span>
        <span className="text-[#4285F4]">My Referral</span>
      </nav>

      <div className="bg-white rounded-2xl border border-blue-100 shadow-sm overflow-hidden p-6">
        
        {/* Controls: Show Entries & Search */}
       <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4 mb-6">

  {/* Show Entries */}
  <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium">
    <span>Show</span>

    <select
      className="border border-slate-300 rounded-lg px-2 sm:px-3 py-2 outline-none focus:border-blue-400 bg-white min-w-[80px]"
      value={entriesPerPage}
      onChange={(e) => {
        setEntriesPerPage(Number(e.target.value));
        setCurrentPage(1);
      }}
    >
      <option value={10}>10</option>
      <option value={25}>25</option>
      <option value={50}>50</option>
    </select>

    <span>entries</span>
  </div>

  {/* Search */}
  <div className="flex flex-col sm:flex-row sm:items-center gap-2 w-full lg:w-auto">
    <span className="text-xs sm:text-sm font-bold whitespace-nowrap">
      Search:
    </span>

    <input
      type="text"
      placeholder="Search here..."
      className="border border-slate-300 rounded-lg px-3 py-2 outline-none focus:border-blue-400 w-full sm:w-72 lg:w-64 text-sm"
      value={searchTerm}
      onChange={(e) => {
        setSearchTerm(e.target.value);
        setCurrentPage(1);
      }}
    />
  </div>

</div>

        {/* Responsive Table */}
        <div className="overflow-x-auto border rounded-lg border-blue-50">
          <table className="w-full text-left border-collapse min-w-[1000px]">
            <thead>
              <tr className="bg-[#EBF5FF] text-[#4285F4] text-[12px] font-bold">
                <SortableHeader label="#" width="w-12 text-center" />
                <SortableHeader label="UserId" />
                <SortableHeader label="Name" />
                <SortableHeader label="EmailId" />
                <SortableHeader label="Phone" />
                <SortableHeader label="Register Date" />
                <SortableHeader label="Active Status" />
                <SortableHeader label="Active Date" />
              </tr>
            </thead>
            <tbody className="text-[13px] font-medium text-slate-600">
              {currentEntries.map((member, index) => (
                <tr key={member.id} className="border-b border-blue-50 hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3 text-center border-r border-blue-50">{startIndex + index + 1}</td>
                  <td className="px-4 py-3 border-r border-blue-50">{member.userId}</td>
                  <td className="px-4 py-3 border-r border-blue-50">{member.name}</td>
                  <td className="px-4 py-3 border-r border-blue-50">{member.email}</td>
                  <td className="px-4 py-3 border-r border-blue-50">{member.phone}</td>
                  <td className="px-4 py-3 border-r border-blue-50">{member.registerDate}</td>
                  <td className="px-4 py-3 border-r border-blue-50 text-center">
                    <span className="bg-[#28A745] text-white px-3 py-1 rounded-full text-[11px] font-bold">
                      {member.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">{member.activeDate}</td>
                </tr>
              ))}
              {currentEntries.length === 0 && (
                <tr>
                  <td colSpan={8} className="text-center py-10 text-slate-400 italic">No matching records found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer: Info & Pagination */}
        <div className="mt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500 font-medium">
          <p>
            Showing {filteredData.length > 0 ? startIndex + 1 : 0} to {Math.min(startIndex + entriesPerPage, filteredData.length)} of {filteredData.length} entries
          </p>

          <div className="flex items-center gap-1">
            <button 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => prev - 1)}
              className="px-3 py-1.5 hover:text-blue-500 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              Previous
            </button>
            
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`w-8 h-10 flex items-center justify-center rounded border transition-all ${
                  currentPage === i + 1 
                  ? 'bg-[#4285F4] text-white border-[#4285F4] shadow-sm font-bold' 
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button 
              disabled={currentPage === totalPages || totalPages === 0}
              onClick={() => setCurrentPage(prev => prev + 1)}
              className="px-3 py-1.5 hover:text-blue-500 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper component for sortable look headers
const SortableHeader: React.FC<{ label: string, width?: string }> = ({ label, width = "" }) => (
  <th className={`px-4 py-4 border-r border-blue-200 cursor-pointer hover:bg-blue-100/50 transition-colors ${width}`}>
    <div className="flex items-center justify-between gap-1">
      <span>{label}</span>
      <div className="flex flex-col text-[8px] opacity-30">
        <ChevronUp size={10} strokeWidth={4} />
        <ChevronDown size={10} strokeWidth={4} />
      </div>
    </div>
  </th>
);

export const Route = createFileRoute("/dashboard/MyReferral")({
  component: MyReferral,
});