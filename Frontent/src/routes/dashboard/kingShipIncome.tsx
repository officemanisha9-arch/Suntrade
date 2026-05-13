import { createFileRoute, useNavigate } from "@tanstack/react-router";
import React, { useState, useMemo } from "react";
import { ChevronUp, ChevronDown, Eye } from "lucide-react";

interface ProfitEntry {
  id: number;
  userId: string;
  name: string;
  rewardId: number;
  achiveDate: string;
  incomeGet: number;
  status: "ACHIEVED" | "COMPLETED";
}

const KingshipProfit: React.FC = () => {
  // Initial data based on the provided image
  const [data] = useState<ProfitEntry[]>([
    {
      id: 1,
      userId: "ST292528",
      name: "Sun Trade Global",
      rewardId: 5,
      achiveDate: "2026-04-28 12:39:03",
      incomeGet: 0.0,
      status: "ACHIEVED",
    },
    {
      id: 2,
      userId: "ST292528",
      name: "Sun Trade Global",
      rewardId: 4,
      achiveDate: "2026-04-23 17:56:20",
      incomeGet: 140.0,
      status: "COMPLETED",
    },
    {
      id: 3,
      userId: "ST292528",
      name: "Sun Trade Global",
      rewardId: 3,
      achiveDate: "2026-04-18 22:16:53",
      incomeGet: 100.0,
      status: "COMPLETED",
    },
    {
      id: 4,
      userId: "ST292528",
      name: "Sun Trade Global",
      rewardId: 2,
      achiveDate: "2026-04-18 11:29:36",
      incomeGet: 0.0,
      status: "COMPLETED",
    },
    {
      id: 5,
      userId: "ST292528",
      name: "Sun Trade Global",
      rewardId: 1,
      achiveDate: "2026-04-15 20:25:01",
      incomeGet: 10.0,
      status: "COMPLETED",
    },
    // Mock additional data for pagination demonstration
    ...Array.from({ length: 12 }, (_, i) => ({
      id: i + 6,
      userId: `ST292${529 + i}`,
      name: "Sun Trade Global",
      rewardId: Math.floor(Math.random() * 10),
      achiveDate: "2026-04-10 10:00:00",
      incomeGet: Math.random() * 200,
      status: "COMPLETED" as const,
    })),
  ]);

  // States
  const [searchTerm, setSearchTerm] = useState("");
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  // Filter Logic
  const filteredData = useMemo(() => {
    return data.filter(
      (item) =>
        item.userId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.status.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [data, searchTerm]);

  // Pagination Logic
  const totalEntries = filteredData.length;
  const totalPages = Math.ceil(totalEntries / entriesPerPage);
  const startIndex = (currentPage - 1) * entriesPerPage;
  const endIndex = Math.min(startIndex + entriesPerPage, totalEntries);
  const currentItems = filteredData.slice(startIndex, endIndex);

  const navigate = useNavigate();

  return (
    <div className="p-4 md:p-8 min-h-auto font-sans text-slate-600">
      {/* Breadcrumb Header */}
      <nav className="mb-6 text-[13px]">
        <span className="text-slate-400 font-semibold uppercase">
          Financial Report /{" "}
        </span>
        <span className="text-[#4285F4] font-bold uppercase cursor-pointer">
          Kingship Profit
        </span>
      </nav>

      {/* Main Container with light blue outer border styling */}
      <div className="bg-[#EBF5FF] rounded-2xl border border-blue-200 p-1 md:p-4 shadow-sm">
        <div className="bg-white rounded-xl overflow-hidden border border-blue-100">
          {/* Controls: Search and Entries */}
          <div className="p-4 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-[14px]">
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

            <div className="flex items-center gap-2 text-[14px] w-full md:w-auto justify-end">
              <span className="font-medium">Search:</span>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="border border-slate-400 rounded px-2 py-1 w-full md:w-64 h-9 outline-none focus:ring-1 focus:ring-blue-400"
              />
            </div>
          </div>

          {/* Table Container */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[1000px]">
              <thead>
                <tr className="bg-[#EBF3FE] text-[#4285F4] text-[13px] font-bold">
                  <TableHeader label="#" />
                  <TableHeader label="UserId" />
                  <TableHeader label="Name" />
                  <TableHeader label="Reward ID" />
                  <TableHeader label="Achive Date" />
                  <TableHeader label="Income Get" />
                  <TableHeader label="Status" />
                  <TableHeader label="Action" border={false} />
                </tr>
              </thead>
              <tbody className="text-[13px] text-slate-700">
                {currentItems.map((item, index) => (
                  <tr
                    key={item.id}
                    className="border-b border-blue-50 hover:bg-slate-50 transition-colors"
                  >
                    <td className="px-4 py-3 border-r border-blue-50 text-center">
                      {startIndex + index + 1}
                    </td>
                    <td className="px-4 py-3 border-r border-blue-50 text-center">
                      {item.userId}
                    </td>
                    <td className="px-4 py-3 border-r border-blue-50 text-center">
                      {item.name}
                    </td>
                    <td className="px-4 py-3 border-r border-blue-50 text-center">
                      {item.rewardId}
                    </td>
                    <td className="px-4 py-3 border-r border-blue-50 text-center">
                      {item.achiveDate}
                    </td>

                    {/* Income Badge Styling */}
                    <td className="px-4 py-3 border-r border-blue-50 text-center">
                      <span
                        className={`px-4 py-1 rounded-full font-bold text-[11px] text-white shadow-sm inline-block ${item.incomeGet === 0 ? "bg-[#DC3545]" : "bg-[#28A745]"}`}
                      >
                        $ {item.incomeGet.toFixed(2)}
                      </span>
                    </td>

                    {/* Status Pill Styling */}
                    <td className="px-4 py-3 border-r border-blue-50 text-center">
                      <span
                        className={`px-3 py-1 rounded-full text-white text-[10px] font-bold tracking-tight shadow-sm ${item.status === "ACHIEVED" ? "bg-[#17A2B8]" : "bg-[#28A745]"}`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() =>
                          navigate({
                            to: "/dashboard/royaltyBonusDetails",
                            params: { summaryId: item.userId },
                          })
                        }
                        className="bg-[#4285F4] hover:bg-blue-600 text-white px-4 py-1.5 rounded-lg text-[12px] font-bold flex items-center gap-1 mx-auto transition-all shadow-md"
                      >
                        <Eye size={14} fill="currentColor" />
                        More
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer: Pagination and Info */}
          <div className="p-4 flex flex-col md:flex-row justify-between items-center gap-4 border-t border-blue-50">
            <p className="text-[14px]">
              Showing {totalEntries > 0 ? startIndex + 1 : 0} to {endIndex} of{" "}
              {totalEntries} entries
            </p>

            <div className="flex items-center gap-1">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((prev) => prev - 1)}
                className="px-3 py-1.5 text-sm text-slate-500 hover:text-[#4285F4] disabled:opacity-30 disabled:cursor-not-allowed font-medium"
              >
                Previous
              </button>

              <div className="flex border rounded overflow-hidden border-slate-300">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (pageNum) => (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`min-w-[34px] h-[34px] text-sm font-semibold border-r last:border-r-0 border-slate-300 transition-colors ${
                        currentPage === pageNum
                          ? "bg-[#F4F7FB] text-slate-700"
                          : "bg-white text-slate-500 hover:bg-slate-50"
                      }`}
                    >
                      {pageNum}
                    </button>
                  ),
                )}
              </div>

              <button
                disabled={currentPage === totalPages || totalEntries === 0}
                onClick={() => setCurrentPage((prev) => prev + 1)}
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

// Internal Header Component for sorting UI
const TableHeader: React.FC<{ label: string; border?: boolean }> = ({
  label,
  border = true,
}) => (
  <th
    className={`px-4 py-3 cursor-pointer select-none group text-center whitespace-nowrap ${border ? "border-r border-blue-200" : ""}`}
  >
    <div className="flex items-center justify-center gap-2">
      {label}
      <div className="flex flex-col text-[8px] opacity-30 group-hover:opacity-100 transition-opacity">
        <ChevronUp size={10} strokeWidth={4} />
        <ChevronDown size={10} strokeWidth={4} />
      </div>
    </div>
  </th>
);

export const Route = createFileRoute("/dashboard/kingShipIncome")({
  component: KingshipProfit,
});
