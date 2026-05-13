import React, { useState, useMemo } from 'react';
import { 
  CreditCard, User, TrendingUp, Lock, Eye, 
  EyeOff, ArrowUpRight, ShieldCheck, Zap, LockKeyhole,
  ChevronUp, ChevronDown 
} from 'lucide-react';
import { createFileRoute } from '@tanstack/react-router';

// --- Types ---
interface WithdrawalRecord {
  id: number;
  userId: string;
  name: string;
  amount: number;
  orderId: string;
  walletAccount: string;
  date: string;
  status: 'RELEASED' | 'PENDING' | 'REJECTED';
}

const SelfTradeWithdrawal: React.FC = () => {
  // --- Form State ---
  const [amount, setAmount] = useState<string>('');
  const [currency, setCurrency] = useState<string>('');
  const [otp, setOtp] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState(false);

  // --- Table State ---
  const [searchTerm, setSearchTerm] = useState('');
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  // Empty initial data to match image_0f1cda.png
  const [history] = useState<WithdrawalRecord[]>([]);

  // --- Logic: Filtering & Pagination ---
  const filteredHistory = useMemo(() => {
    return history.filter(item => 
      item.userId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.walletAccount.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [history, searchTerm]);

  const totalPages = Math.ceil(filteredHistory.length / entriesPerPage) || 1;
  const paginatedData = filteredHistory.slice(
    (currentPage - 1) * entriesPerPage,
    currentPage * entriesPerPage
  );

  const presetAmounts = [100, 500, 1000, 5000, 10000];

  return (
    <div className="min-h-auto p-4 lg:p-8 font-sans text-slate-700">
      
      {/* Header Section */}
      <header className="mb-8">
        <p className="text-[#4285F4] font-bold text-xs uppercase tracking-widest mb-1 tracking-tighter">Secure Transfer</p>
        <h1 className="text-5xl font-black text-[#FF8A00] mb-2">Self Trade Withdrawal</h1>
        <p className="text-blue-400 text-sm font-medium">Transfer your earnings directly to your crypto wallet.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        
        {/* Left Column: Form & Balance */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Wallet Balance Card */}
          <div className="bg-gradient-to-r from-[#4A90E2] to-[#8EADFE] rounded-2xl p-6 text-white shadow-lg relative overflow-hidden h-[130px]">
            <div className="relative z-10">
              <p className="text-blue-100 text-[10px] font-bold uppercase tracking-wider mb-2">Wallet Balance</p>
              <h2 className="text-2xl sm:text-4xl font-black mb-1">$1,000.00</h2>
              <p className="text-blue-100 text-[10px] font-medium tracking-tight">Min. withdrawal: <span className="text-yellow-400 font-bold">$10.00</span></p>
            </div>
            <div className="absolute right-6 top-1/2 -translate-y-1/2 bg-indigo-900/40 p-3 rounded-xl border border-white/10">
              <CreditCard size={28} />
            </div>
          </div>

          {/* Payment Details Form */}
          <div className="bg-white rounded-3xl border border-blue-100 p-8 shadow-sm">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-300 ring-4 ring-blue-50" />
              <h3 className="text-blue-400 font-black text-[10px] uppercase tracking-widest">Payment Details</h3>
            </div>

            <div className="space-y-6">
              {/* Amount Input */}
              <div className="space-y-4">
                <div className="border-2 border-blue-50 rounded-xl p-6 focus-within:border-blue-400 transition-all bg-[#FDFDFF]">
                  <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-4">Enter Amount</p>
                  <div className="flex items-baseline gap-2 mb-6">
                    <span className="text-2xl font-black text-slate-800">$</span>
                    <input 
                      type="number" 
                      placeholder="0.00"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full text-3xl font-black outline-none bg-transparent placeholder:text-slate-100"
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {presetAmounts.map(amt => (
                      <button 
                        key={amt}
                        onClick={() => setAmount(amt.toString())}
                        className="px-4 py-2 rounded-lg border border-blue-200 text-[#4285F4] text-xs font-bold hover:bg-blue-50 transition-colors"
                      >
                        ${amt.toLocaleString()}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Currency Select */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                  Select Currency <span className="text-red-500">*</span>
                </label>
                <select 
                  className="w-full bg-[#F8FAFC] border-2 border-blue-50 rounded-xl p-4 text-sm font-bold outline-none focus:border-blue-400 cursor-pointer appearance-none"
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                >
                  <option value="">— Select Currency —</option>
                  <option value="USDT">USDT (TRC20)</option>
                  <option value="BTC">Bitcoin</option>
                </select>
              </div>

              {/* Email Verification */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                  Email Verification <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-400" size={16} />
                  <input 
                    type="text" 
                    placeholder="Verification Code"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="w-full bg-[#F8FAFC] border-2 border-blue-50 rounded-xl py-4 pl-12 pr-4 text-sm font-bold outline-none focus:border-blue-400 placeholder:text-slate-300"
                  />
                </div>
              </div>

              <button className="w-full bg-gradient-to-r from-[#2B59FF] to-[#4285F4] text-white font-black py-4 rounded-xl shadow-lg shadow-blue-100 hover:opacity-90 transition-opacity">
                Send OTP
              </button>

              {/* Transaction Password */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                  Transaction Password <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-400" size={16} />
                  <input 
                    type={showPassword ? "text" : "password"} 
                    placeholder="Enter your transaction password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-[#F8FAFC] border-2 border-blue-50 rounded-xl py-4 pl-12 pr-12 text-sm font-bold outline-none focus:border-blue-400 placeholder:text-slate-300"
                  />
                  <button 
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-orange-300"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button className="w-full bg-gradient-to-r from-[#2B59FF] to-[#4285F4] text-white font-black py-5 rounded-xl shadow-xl shadow-blue-100 flex items-center justify-center gap-2 hover:scale-[1.01] transition-transform">
                <ArrowUpRight size={18} />
                Withdraw Now
              </button>

              {/* Security Badges */}
              <div className="flex flex-wrap justify-center gap-6 pt-4">
                <Badge icon={<ShieldCheck size={14}/>} label="256-bit SSL" />
                <Badge icon={<Zap size={14}/>} label="Instant Processing" />
                <Badge icon={<ShieldCheck size={14}/>} label="2FA Active" />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Account Info & Summary */}
        <div className="lg:col-span-5 space-y-8">
          
          {/* Account Info Card */}
          <div className="bg-white rounded-3xl border border-blue-100 p-6 shadow-sm">
            <div className="flex justify-between items-start mb-10">
              <h3 className="text-orange-500 font-black text-sm">Account Info</h3>
              <div className="bg-blue-500 p-2 rounded-xl text-white">
                <User size={18} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-y-6">
              <div className="col-span-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">User ID</p>
                <p className="text-sm font-black text-blue-500">ST292528</p>
              </div>
              <div className="col-span-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Status</p>
                <div className="flex items-center gap-1.5 text-xs font-black text-teal-500">
                  <div className="w-1.5 h-1.5 rounded-full bg-teal-500" /> Active
                </div>
              </div>
              <InfoRow label="Name" value="Sun Trade Global" valueColor="text-orange-500" />
              <InfoRow label="Balance" value="$1,000.00" valueColor="text-teal-500" />
              <InfoRow label="Min. Withdraw" value="$10.00" valueColor="text-yellow-500" />
            </div>
          </div>

          {/* Last Transaction Card */}
          <div className="bg-white rounded-3xl border border-blue-100 p-6 shadow-sm min-h-[160px]">
             <div className="flex justify-between items-start mb-8">
              <h3 className="text-orange-500 font-black text-sm">Last Transaction</h3>
              <div className="bg-blue-500 p-2 rounded-xl text-white">
                <TrendingUp size={18} />
              </div>
            </div>
            <div className="flex items-center justify-center h-[60px]">
              <p className="text-slate-300 font-bold text-sm">No transactions yet</p>
            </div>
          </div>
        </div>
      </div>

      {/* History Table Section */}
      <section className="mt-12">
        <div className="mb-6">
          <p className="text-slate-400 text-[13px] font-medium tracking-tight">withdrawal / <span className="text-blue-500 font-bold">Self Trade Withdrawal History</span></p>
        </div>

        <div className="bg-[#EBF5FF] rounded-3xl border border-blue-100 p-1 lg:p-4 shadow-sm">
          <div className="bg-white rounded-2xl border border-blue-50 overflow-hidden">
            
            {/* Table Controls */}
         <div className="p-4 sm:p-6 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 sm:gap-6">

  {/* Show entries */}
  <div className="flex flex-wrap items-center gap-2 text-sm font-medium w-full sm:w-auto">
    <span>Show</span>

    <select
      value={entriesPerPage}
      onChange={(e) => setEntriesPerPage(Number(e.target.value))}
      className="border border-slate-300 rounded px-2 py-1 outline-none font-bold bg-white w-20 sm:w-auto"
    >
      <option value={10}>10</option>
      <option value={25}>25</option>
      <option value={50}>50</option>
    </select>

    <span>entries</span>
  </div>

  {/* Search */}
  <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm w-full sm:w-auto sm:ml-auto">
    <span className="font-bold">Search:</span>

    <input
      type="text"
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      className="w-full sm:w-64 bg-[#FDFDFF] border border-slate-300 rounded-lg px-3 py-2 outline-none focus:border-blue-400"
      placeholder="Search..."
    />
  </div>

</div>

            {/* Table */}
         <div className="w-full overflow-x-auto">
  <table className="w-full min-w-[900px] sm:min-w-[1000px] text-left border-collapse">

    {/* Header */}
    <thead>
      <tr className="bg-[#EBF3FE] text-[#4285F4] text-[10px] sm:text-xs font-black uppercase">
        <th className="px-2 sm:px-4 py-3 sm:py-4 border-r border-blue-100 text-center w-[50px] sm:w-[60px]">
          <HeaderWithSort label="#" />
        </th>

        <th className="px-2 sm:px-4 py-3 sm:py-4 border-r border-blue-100 text-center">
          <HeaderWithSort label="UserId" />
        </th>

        <th className="px-2 sm:px-4 py-3 sm:py-4 border-r border-blue-100 text-center">
          <HeaderWithSort label="Name" />
        </th>

        <th className="px-2 sm:px-4 py-3 sm:py-4 border-r border-blue-100 text-center">
          <HeaderWithSort label="Amount" />
        </th>

        <th className="px-2 sm:px-4 py-3 sm:py-4 border-r border-blue-100 text-center hidden sm:table-cell">
          <HeaderWithSort label="OrderId" />
        </th>

        <th className="px-2 sm:px-4 py-3 sm:py-4 border-r border-blue-100 text-center hidden md:table-cell">
          <HeaderWithSort label="Wallet/Account" />
        </th>

        <th className="px-2 sm:px-4 py-3 sm:py-4 border-r border-blue-100 text-center">
          <HeaderWithSort label="Date" />
        </th>

        <th className="px-2 sm:px-4 py-3 sm:py-4 text-center">
          <HeaderWithSort label="Status" />
        </th>
      </tr>
    </thead>

    {/* Body */}
    <tbody className="text-[11px] sm:text-xs font-bold text-slate-500">

      {paginatedData.length > 0 ? (
        paginatedData.map((row, idx) => (
          <tr
            key={row.id}
            className="border-b border-blue-50 hover:bg-blue-50 transition-colors"
          >

            <td className="px-2 sm:px-4 py-3 text-center">
              {idx + 1}
            </td>

            <td className="px-2 sm:px-4 py-3 text-center">
              {row.userId}
            </td>

            <td className="px-2 sm:px-4 py-3 text-center">
              {row.name}
            </td>

            <td className="px-2 sm:px-4 py-3 text-center">
              {row.amount}
            </td>

            {/* Hidden on small screens */}
            <td className="px-2 sm:px-4 py-3 text-center hidden sm:table-cell">
              {row.orderId}
            </td>

            <td className="px-2 sm:px-4 py-3 text-center hidden md:table-cell">
              {row.walletAccount}
            </td>

            <td className="px-2 sm:px-4 py-3 text-center">
              {row.date}
            </td>

            <td className="px-2 sm:px-4 py-3 text-center">
              {row.status}
            </td>

          </tr>
        ))
      ) : (
        <tr>
          <td
            colSpan={8}
            className="text-center py-10 text-slate-500 font-medium"
          >
            No data available in table
          </td>
        </tr>
      )}
    </tbody>

  </table>
</div>
            {/* Pagination Footer */}
            <div className="p-6 flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-xs font-bold text-slate-500 tracking-tight">
                Showing {filteredHistory.length > 0 ? (currentPage - 1) * entriesPerPage + 1 : 0} to {Math.min(currentPage * entriesPerPage, filteredHistory.length)} of {filteredHistory.length} entries
              </p>
              
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  className="text-xs font-black text-slate-400 hover:text-blue-500 disabled:opacity-30 uppercase tracking-tighter"
                  disabled={currentPage === 1}
                >
                  Previous
                </button>
                <div className="flex border border-slate-200 rounded-lg overflow-hidden">
                  <button className="px-4 py-2 text-xs font-black bg-[#EBF3FE] text-blue-500">1</button>
                </div>
                <button 
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  className="text-xs font-black text-slate-400 hover:text-blue-500 disabled:opacity-30 uppercase tracking-tighter"
                  disabled={currentPage === totalPages || history.length === 0}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// --- Helper Components ---

const InfoRow = ({ label, value, valueColor }: { label: string, value: string, valueColor: string }) => (
  <div className="col-span-2 border-t border-dashed border-slate-100 pt-6 flex justify-between items-center">
    <p className="text-xs font-bold text-blue-400">{label}</p>
    <p className={`text-xs font-black ${valueColor}`}>{value}</p>
  </div>
);

const Badge = ({ icon, label }: { icon: React.ReactNode, label: string }) => (
  <div className="flex items-center gap-1.5 text-[10px] font-black text-teal-500">
    {icon} {label}
  </div>
);

const HeaderWithSort = ({ label }: { label: string }) => (
  <div className="flex items-center justify-center gap-1 cursor-pointer group">
    {label}
    <div className="flex flex-col opacity-20 group-hover:opacity-100 transition-opacity">
      <ChevronUp size={8} strokeWidth={4} />
      <ChevronDown size={8} strokeWidth={4} />
    </div>
  </div>
);

export const Route = createFileRoute('/dashboard/SelftradeWithdraw')({
  component: SelfTradeWithdrawal,
})