import React, { useMemo, useState } from 'react';
import { 
  ArrowRightLeft, 
  ChevronRight, 
  Lock, 
  Search, 
  ArrowDown 
} from 'lucide-react';
import { createFileRoute } from '@tanstack/react-router';

interface HistoryRecord {
  id: number;
  userName: string;
  userId: string;
  amount: number;
  dateTime: string;
}

const IncomeToFund: React.FC = () => {
  const [amount, setAmount] = useState<string>('');
  const [password, setPassword] = useState<string>('');

  const history: HistoryRecord[] = [
    {
      id: 1,
      userName: 'Sun Trade Global',
      userId: 'ST292528',
      amount: 50.00,
      dateTime: '16 Apr 2026, 09:55'
    }
  ];

  const [searchTerm, setSearchTerm] = useState("");

/* Functional Search */
const filteredHistory = useMemo(() => {
  return history.filter((row) => {
    const query = searchTerm.toLowerCase();

    return (
      row.id.toString().includes(query) ||
      row.userName.toLowerCase().includes(query) ||
      row.userId.toLowerCase().includes(query) ||
      row.amount.toString().includes(query) ||
      row.dateTime.toLowerCase().includes(query)
    );
  });
}, [searchTerm, history]);

  return (
 <div className="min-h-screen bg-[#F0F4F8] p-3 sm:p-4 lg:p-8 font-sans text-slate-700">
  {/* Top Header */}
  <header className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
    <div>
      <h1 className="text-xl sm:text-2xl font-bold flex flex-wrap items-center gap-2">
        <span className="text-[#FF8A00]">Income to</span>
        <span className="text-[#4285F4]">Fund</span>
      </h1>

      <p className="text-[9px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
        Fund Manager / Income to Fund
      </p>
    </div>

    <div className="bg-white px-3 py-2 rounded-full shadow-sm border border-slate-100 flex items-center gap-2 w-fit">
      <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
      <span className="text-[10px] sm:text-[11px] font-bold text-slate-500">
        Live Transfer
      </span>
    </div>
  </header>

  {/* Main Grid */}
  <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">

    {/* Main Transfer Card */}
    <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-6 lg:p-8">
      <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
        <div className="p-3 bg-[#E8F0FE] rounded-xl text-[#4285F4]">
          <ArrowRightLeft size={22} />
        </div>

        <div>
          <h2 className="text-base sm:text-lg font-bold text-[#4285F4]">
            Transfer Funds
          </h2>

          <p className="text-[11px] sm:text-xs text-slate-400 font-medium">
            Income wallet → Fund wallet
          </p>
        </div>
      </div>

      <form className="space-y-5 sm:space-y-6" onSubmit={(e) => e.preventDefault()}>

        {/* User Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase mb-2">
              User ID
            </label>

            <input
              type="text"
              value="ST292528"
              readOnly
              className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 outline-none"
            />
          </div>

          <div>
            <label className="block text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase mb-2">
              Full Name
            </label>

            <input
              type="text"
              value="Sun Trade Global"
              readOnly
              className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 outline-none"
            />
          </div>
        </div>

        {/* Transfer Icon */}
        <div className="flex justify-center relative py-1 sm:py-2">
          <div className="bg-[#E8F0FE] p-1.5 rounded-full border-4 border-white shadow-sm z-10">
            <ArrowDown size={16} className="text-[#4285F4]" />
          </div>

          <span className="absolute top-1/2 left-1/2 translate-x-6 -translate-y-1/2 text-[9px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            Transfer
          </span>
        </div>

        {/* Amount */}
        <div>
          <label className="block text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase mb-2">
            Amount <span className="text-red-400">*</span>
          </label>

          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm">$</span>

            <input
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-8 py-3 text-sm font-bold focus:border-[#4285F4] focus:ring-4 focus:ring-blue-50 outline-none"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label className="block text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase mb-2">
            Transaction Password <span className="text-red-400">*</span>
          </label>

          <div className="relative">
            <input
              type="password"
              placeholder="Enter transaction password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-[#4285F4] focus:ring-4 focus:ring-blue-50 outline-none"
            />

            <Lock size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />
          </div>
        </div>

        {/* Submit */}
        <button className="w-full bg-[#4285F4] hover:bg-[#3367D6] text-white font-bold py-3 sm:py-4 rounded-xl shadow-[0_4px_14px_rgba(66,133,244,0.39)] transition-all active:scale-[0.98] flex items-center justify-center gap-2 text-sm sm:text-base">
          Confirm Transfer <ChevronRight size={18} />
        </button>
      </form>
    </div>

    {/* Right Sidebar */}
    <div className="space-y-4 sm:space-y-6">

      {/* Balance Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-6">
        <div className="flex items-center gap-4 mb-5 sm:mb-6">
          <div className="w-12 h-12 bg-[#D2E3FC] rounded-lg flex items-center justify-center text-[#4285F4] font-bold text-lg">
            SU
          </div>

          <div>
            <h3 className="font-bold text-[#FF8A00] text-sm sm:text-base">
              Sun Trade Global
            </h3>
            <p className="text-[10px] sm:text-[11px] font-bold text-slate-400">
              #ST292528
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 border-t border-slate-50 pt-5 sm:pt-6">
          <div>
            <p className="text-[9px] font-bold text-slate-400 uppercase mb-1">
              Income
            </p>
            <p className="text-base sm:text-lg font-bold text-[#FFB048]">
              $2,051.85
            </p>
          </div>

          <div>
            <p className="text-[9px] font-bold text-slate-400 uppercase mb-1">
              Fund
            </p>
            <p className="text-base sm:text-lg font-bold text-[#FFB048]">
              $3,237.50
            </p>
          </div>
        </div>
      </div>

      {/* Notes */}
      <div className="bg-[#F8FAFF] rounded-2xl border border-[#D2E3FC] p-4 sm:p-6">
        <h4 className="text-[10px] sm:text-[11px] font-bold text-[#4285F4] uppercase tracking-wider mb-5 flex items-center gap-2">
          <div className="w-1 h-4 bg-[#4285F4] rounded-full"></div>
          Transfer Notes
        </h4>

        <ul className="space-y-4">
          {[
            "Transfers are instant and irreversible once confirmed.",
            "Ensure your transaction password is correct before submitting.",
            "You cannot transfer more than your income wallet balance.",
            "Contact support if transfer doesn't reflect within 5 minutes."
          ].map((note, i) => (
            <li key={i} className="flex gap-3">
              <ChevronRight size={14} className="text-[#4285F4] mt-0.5 flex-shrink-0" />
              <p className="text-[11px] sm:text-xs font-medium text-slate-500 leading-relaxed">
                {note}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>

  {/* History Table */}
 <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
  
  {/* Header */}
  <div className="p-4 sm:p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
    
    <div className="flex items-center gap-3 flex-wrap">
      <h2 className="text-[#FF8A00] font-bold text-sm sm:text-base">
        Transfer History
      </h2>

      <span className="bg-[#E8F0FE] text-[#4285F4] text-[10px] font-bold px-2 py-0.5 rounded-full">
        {filteredHistory.length} records
      </span>
    </div>

    {/* Search Input */}
    <div className="relative w-full md:w-64">
      <Search
        size={16}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
      />

      <input
        type="text"
        placeholder="Search..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full bg-[#F8FAFC] border border-slate-200 rounded-full pl-10 pr-4 py-2 text-xs outline-none focus:border-[#4285F4]"
      />
    </div>
  </div>

  {/* Table */}
  <div className="overflow-x-auto">
    <table className="min-w-[700px] w-full text-left border-collapse">
      <thead>
        <tr className="bg-[#CDDBE8] text-slate-500 text-[10px] font-bold uppercase tracking-wider whitespace-nowrap">
          <th className="px-4 sm:px-6 py-4 border-r border-slate-200/50">#</th>
          <th className="px-4 sm:px-6 py-4 border-r border-slate-200/50">User</th>
          <th className="px-4 sm:px-6 py-4 border-r border-slate-200/50">Amount</th>
          <th className="px-4 sm:px-6 py-4">Date & Time</th>
        </tr>
      </thead>

      <tbody className="text-xs sm:text-sm font-medium">
        {filteredHistory.length > 0 ? (
          filteredHistory.map((row) => (
            <tr
              key={row.id}
              className="border-b border-slate-50 hover:bg-slate-50 transition-colors"
            >
              <td className="px-4 sm:px-6 py-4 border-r border-slate-50 text-slate-400">
                {row.id}
              </td>

              <td className="px-4 sm:px-6 py-4 border-r border-slate-50">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#F0F4F8] rounded flex items-center justify-center text-[10px] font-bold text-[#4285F4] border border-slate-100">
                    SU
                  </div>

                  <div>
                    <p className="text-[#FF8A00] font-bold whitespace-nowrap">
                      {row.userName}
                    </p>
                    <p className="text-[10px] text-slate-400">
                      {row.userId}
                    </p>
                  </div>
                </div>
              </td>

              <td className="px-4 sm:px-6 py-4 border-r border-slate-50">
                <span className="bg-[#FFECEC] text-[#FF4D4D] px-3 py-1 rounded-full font-bold whitespace-nowrap">
                  — ${row.amount.toFixed(2)}
                </span>
              </td>

              <td className="px-4 sm:px-6 py-4 text-slate-500 font-bold whitespace-nowrap">
                {row.dateTime}
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td
              colSpan={4}
              className="text-center py-10 text-slate-400 font-medium"
            >
              No records found
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
</section>
</div>
  );
};


export const Route = createFileRoute('/dashboard/mainToFund')({
  component: IncomeToFund,
})
