import React, { useState } from 'react';
import { User } from 'lucide-react';
import { createFileRoute, Link } from '@tanstack/react-router';

interface LevelTeam {
  id: number;
  levelName: string;
  totalMembers: number;
}

const MyLevelTeam: React.FC = () => {
  // Full dataset of 20 levels as seen in image_1b47e0.png
  const levelData: LevelTeam[] = [
    { id: 1, levelName: 'Level 1', totalMembers: 4 },
    { id: 2, levelName: 'Level 2', totalMembers: 57 },
    { id: 3, levelName: 'Level 3', totalMembers: 9 },
    { id: 4, levelName: 'Level 4', totalMembers: 6 },
    { id: 5, levelName: 'Level 5', totalMembers: 16 },
    { id: 6, levelName: 'Level 6', totalMembers: 108 },
    { id: 7, levelName: 'Level 7', totalMembers: 45 },
    { id: 8, levelName: 'Level 8', totalMembers: 14 },
    { id: 9, levelName: 'Level 9', totalMembers: 5 },
    { id: 10, levelName: 'Level 10', totalMembers: 4 },
    { id: 11, levelName: 'Level 11', totalMembers: 1 },
    { id: 12, levelName: 'Level 12', totalMembers: 0 },
    { id: 13, levelName: 'Level 13', totalMembers: 0 },
    { id: 14, levelName: 'Level 14', totalMembers: 0 },
    { id: 15, levelName: 'Level 15', totalMembers: 0 },
    { id: 16, levelName: 'Level 16', totalMembers: 0 },
    { id: 17, levelName: 'Level 17', totalMembers: 0 },
    { id: 18, levelName: 'Level 18', totalMembers: 0 },
    { id: 19, levelName: 'Level 19', totalMembers: 0 },
    { id: 20, levelName: 'Level 20', totalMembers: 0 },
  ];

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10; // Adjustable entries per page

  // Logic to calculate displayed items
  const totalPages = Math.ceil(levelData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = levelData.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="min-h-screen bg-[#F0F4F8] p-4 lg:p-8 font-sans">
      {/* Breadcrumb Header */}
      <nav className="mb-6 text-sm font-medium">
        <span className="text-slate-400">Team Network / </span>
        <span className="text-[#4285F4]">My Level Team</span>
      </nav>

      <div className="bg-white rounded-2xl border border-blue-100 shadow-sm overflow-hidden">
        {/* Table Container */}
      <div className="w-full overflow-x-auto rounded-xl">
  <table className="w-full min-w-[520px] sm:min-w-full text-left border-collapse">

    {/* Header */}
    <thead>
      <tr className="bg-[#EBF5FF] text-[#4285F4] text-[10px] sm:text-[12px] font-bold uppercase tracking-wider">

        <th className="px-3 sm:px-6 py-3 sm:py-5 border-r border-blue-200/50 w-14 sm:w-16 text-center">
          #
        </th>

        <th className="px-3 sm:px-6 py-3 sm:py-5 border-r border-blue-200/50">
          Level Number
        </th>

        <th className="px-3 sm:px-6 py-3 sm:py-5 border-r border-blue-200/50 text-center sm:text-left">
          Total Member
        </th>

        <th className="px-3 sm:px-6 py-3 sm:py-5 text-center sm:text-left">
          Action
        </th>

      </tr>
    </thead>

    {/* Body */}
    <tbody className="text-[11px] sm:text-[13px] font-medium text-slate-600">

      {currentItems.map((item) => (
        <tr
          key={item.id}
          className="border-b border-blue-50 hover:bg-slate-50/50 transition-colors"
        >

          {/* ID */}
          <td className="px-3 sm:px-6 py-3 sm:py-4 text-center border-r border-blue-50">
            {item.id}
          </td>

          {/* Level Name */}
          <td className="px-3 sm:px-6 py-3 sm:py-4 border-r border-blue-50 font-semibold whitespace-nowrap">
            {item.levelName}
          </td>

          {/* Members */}
          <td className="px-3 sm:px-6 py-3 sm:py-4 border-r border-blue-50">
            <div className="flex items-center justify-center sm:justify-start gap-1">
              <span className="text-slate-800">{item.totalMembers}</span>
              <User size={14} className="text-slate-400 shrink-0" />
            </div>
          </td>

          {/* Action */}
          <td className="px-3 sm:px-6 py-3 sm:py-4 text-center sm:text-left">
            <Link
              to="/dashboard/LevelTeamDetails"
              params={{ levelId: item.id.toString() }}
              className="inline-block bg-[#4285F4] hover:bg-[#3367D6] text-white px-4 sm:px-8 py-2 rounded-lg font-bold text-[10px] sm:text-xs shadow-sm transition-all active:scale-95 whitespace-nowrap"
            >
              More
            </Link>
          </td>

        </tr>
      ))}

    </tbody>
  </table>
</div>

        {/* Functional Pagination Footer */}
        <div className="p-6 flex flex-col md:flex-row justify-between items-center gap-4 bg-white border-t border-blue-50">
          <p className="text-sm text-slate-500 font-medium">
            Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, levelData.length)} of {levelData.length} entries
          </p>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-2 text-sm font-semibold text-slate-400 hover:text-[#4285F4] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              Previous
            </button>
            
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`w-9 h-10 flex items-center justify-center rounded border transition-all ${
                  currentPage === i + 1
                    ? 'bg-[#4285F4] text-white border-[#4285F4] shadow-md font-bold'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:border-blue-300'
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-3 py-2 text-sm font-semibold text-slate-400 hover:text-[#4285F4] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Route = createFileRoute('/dashboard/MyLevelTeam')({
  component: MyLevelTeam,
})
