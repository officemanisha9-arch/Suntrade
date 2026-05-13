import React, { useState, useMemo } from 'react';
import { createFileRoute } from '@tanstack/react-router';
import { ChevronUp, ChevronDown } from 'lucide-react';

interface TeamMember {
  id: number;
  userId: string;
  name: string;
  dateOfJoining: string;
  accountStatus: 'Active' | 'Inactive';
  dateOfActivation: string;
  totalInvestment: number;
}

const LevelTeamDetails: React.FC = () => {
  // Mock Data based on image_1aea62.png
  const [allMembers] = useState<TeamMember[]>([
    { id: 1, userId: 'ST825926', name: 'Rajeev Sharma', dateOfJoining: '15-04-2026', accountStatus: 'Active', dateOfActivation: '2026-04-15', totalInvestment: 1000.00 },
    { id: 2, userId: 'ST721329', name: 'Aryan Joshi', dateOfJoining: '15-04-2026', accountStatus: 'Active', dateOfActivation: '2026-04-15', totalInvestment: 11000.00 },
    { id: 3, userId: 'ST818962', name: 'Sun Trade', dateOfJoining: '15-04-2026', accountStatus: 'Active', dateOfActivation: '2026-04-15', totalInvestment: 1577.00 },
    { id: 4, userId: 'ST395378', name: 'Ajay', dateOfJoining: '18-04-2026', accountStatus: 'Active', dateOfActivation: '2026-04-18', totalInvestment: 2000.00 },
    // Add more mock items here to test pagination...
  ]);

  // States for filters and pagination
  const [searchTerm, setSearchTerm] = useState('');
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  // Filter Logic
  const filteredData = useMemo(() => {
    return allMembers.filter((item) =>
      item.userId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.dateOfJoining.includes(searchTerm)
    );
  }, [allMembers, searchTerm]);

  // Pagination Logic
  const totalPages = Math.ceil(filteredData.length / entriesPerPage);
  const startIndex = (currentPage - 1) * entriesPerPage;
  const currentEntries = filteredData.slice(startIndex, startIndex + entriesPerPage);

  return (
    <div className="min-h-screen bg-[#F0F4F8] p-4 lg:p-8 font-sans text-slate-700">
      {/* Breadcrumb Header */}
      <nav className="mb-6 text-sm font-medium">
        <span className="text-slate-400">Team Network / </span>
        <span className="text-[#4285F4]">Level Team Details</span>
      </nav>

      <div className="bg-white rounded-2xl border border-blue-100 shadow-sm p-6 overflow-hidden">
        
        {/* Table Controls */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
          <div className="flex items-center gap-2 text-sm font-medium">
            <span>Show</span>
            <select 
              className="border border-slate-300 rounded px-2 py-1 outline-none focus:border-[#4285F4]"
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

          <div className="flex items-center gap-2">
            <span className="text-sm font-bold">Search:</span>
            <input 
              type="text"
              className="border border-slate-300 rounded px-3 py-1.5 outline-none focus:border-[#4285F4] w-full md:w-64"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>
        </div>

        {/* Table Container */}
        <div className="overflow-x-auto border rounded-lg border-blue-50">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead>
              <tr className="bg-[#EBF5FF] text-[#4285F4] text-[12px] font-bold">
                <SortableHeader label="#" width="w-12 text-center" />
                <SortableHeader label="User Id" />
                <SortableHeader label="Name" />
                <SortableHeader label="Date of Joining" />
                <SortableHeader label="Account Status" />
                <SortableHeader label="Date of Activation" />
                <SortableHeader label="Total Investment" />
              </tr>
            </thead>
            <tbody className="text-[13px] font-medium text-slate-600">
              {currentEntries.map((member, index) => (
                <tr key={member.userId} className="border-b border-blue-50 hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3 text-center border-r border-blue-50">{startIndex + index + 1}</td>
                  <td className="px-4 py-3 border-r border-blue-50">{member.userId}</td>
                  <td className="px-4 py-3 border-r border-blue-50">{member.name}</td>
                  <td className="px-4 py-3 border-r border-blue-50">{member.dateOfJoining}</td>
                  <td className="px-4 py-3 border-r border-blue-50 text-center">
                    <span className="bg-[#28A745] text-white px-3 py-1 rounded-full text-[11px] font-bold">
                      {member.accountStatus}
                    </span>
                  </td>
                  <td className="px-4 py-3 border-r border-blue-50">{member.dateOfActivation}</td>
                  <td className="px-4 py-3 text-center">
                    <span className="bg-[#28A745] text-white px-4 py-1 rounded-full text-[12px] font-bold inline-block min-w-[90px]">
                      $ {member.totalInvestment.toFixed(2)}
                    </span>
                  </td>
                </tr>
              ))}
              {currentEntries.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-10 text-slate-400 italic">No matching records found</td>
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
              className="px-3 py-1.5 hover:text-[#4285F4] disabled:opacity-30 disabled:cursor-not-allowed transition-colors font-semibold"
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
              className="px-3 py-1.5 hover:text-[#4285F4] disabled:opacity-30 disabled:cursor-not-allowed transition-colors font-semibold"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Sortable Header Helper Component
const SortableHeader: React.FC<{ label: string, width?: string }> = ({ label, width = "" }) => (
  <th className={`px-4 py-4 border-r border-blue-200/50 cursor-pointer hover:bg-blue-100/30 transition-colors ${width}`}>
    <div className="flex items-center justify-between gap-1">
      <span>{label}</span>
      <div className="flex flex-col text-[8px] opacity-30">
        <ChevronUp size={10} strokeWidth={4} />
        <ChevronDown size={10} strokeWidth={4} />
      </div>
    </div>
  </th>
);

export const Route = createFileRoute('/dashboard/LevelTeamDetails')({
  component: LevelTeamDetails,
});