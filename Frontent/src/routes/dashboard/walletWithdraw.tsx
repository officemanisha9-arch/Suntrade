import { createFileRoute } from '@tanstack/react-router'
import React, { useState, useMemo } from 'react';
import { 
  CreditCard, User, TrendingUp, Lock, Eye, 
  EyeOff, ArrowUpRight, ShieldCheck, Zap, LockKeyhole,
  ChevronUp, ChevronDown 
} from 'lucide-react';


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

const WithdrawFundsDashboard: React.FC = () => {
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

  // Initial data based on image_0f8ca3.png
  const [history] = useState<WithdrawalRecord[]>([
    {
      id: 1,
      userId: 'ST292528',
      name: 'Sun Trade Global',
      amount: 100.00,
      orderId: '6183321776668766',
      walletAccount: 'TX6aGDuTMukJnnXMv8RXYf45bBzWtEiqJw',
      date: '20-04-2026 12:36:06',
      status: 'RELEASED'
    }
  ]);

  // --- Logic: Filtering & Pagination ---
  const filteredHistory = useMemo(() => {
    return history.filter(item => 
      item.orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.walletAccount.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [history, searchTerm]);

  const totalPages = Math.ceil(filteredHistory.length / entriesPerPage);
  const paginatedData = filteredHistory.slice(
    (currentPage - 1) * entriesPerPage,
    currentPage * entriesPerPage
  );

  const presetAmounts = [100, 500, 1000, 5000, 10000];

  return (
    <div className="min-h-auto p-4 lg:p-8 font-sans text-slate-700">
      
      {/* Header Section */}
      <header className="mb-8">
        <p className="text-[#4285F4] font-bold text-xs uppercase tracking-widest mb-1">Secure Transfer</p>
        <h1 className="text-5xl font-black text-[#FF8A00] mb-2">Withdraw Funds</h1>
        <p className="text-blue-500 text-sm">Transfer your earnings directly to your crypto wallet.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        
        {/* Left Column: Form & Balance */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Wallet Balance Card */}
          <div className="bg-gradient-to-r from-[#4A90E2] to-[#8EADFE] rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
            <div className="relative z-10">
              <p className="text-blue-100 text-[10px] font-bold uppercase tracking-wider mb-2">Wallet Balance</p>
              <h2 className="text-3xl sm:text-4xl font-black mb-1">$2,051.85</h2>
              <p className="text-blue-100 text-xs font-medium">Min. withdrawal: <span className="text-yellow-300">$10.00</span></p>
            </div>
            <div className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/20 p-3 rounded-xl">
              <CreditCard size={32} />
            </div>
          </div>

          {/* Payment Details Form */}
          <div className="bg-white rounded-3xl border border-blue-100 p-8 shadow-sm">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              <h3 className="text-blue-500 font-black text-xs uppercase tracking-widest">Payment Details</h3>
            </div>

            <div className="space-y-6">
              {/* Amount Input */}
              <div className="space-y-4">
                <label className="text-[10px] font-black text-blue-500 uppercase tracking-widest">Enter Amount</label>
                <div className="relative border-2 border-blue-100 rounded-xl p-6 focus-within:border-blue-400 transition-all">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-black text-slate-400">$</span>
                    <input 
                      type="number" 
                      placeholder="0.00"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full text-3xl font-black outline-none placeholder:text-slate-100"
                    />
                  </div>
                  <div className="flex flex-wrap gap-2 mt-6">
                    {presetAmounts.map(amt => (
                      <button 
                        key={amt}
                        onClick={() => setAmount(amt.toString())}
                        className="px-4 py-2 rounded-lg border border-blue-200 text-blue-500 text-xs font-bold hover:bg-blue-50 transition-colors"
                      >
                        ${amt.toLocaleString()}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Currency Select */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  Select Currency <span className="text-red-500">*</span>
                </label>
                <select 
                  className="w-full bg-[#F8FAFC] border-2 border-blue-50 rounded-xl p-4 text-sm font-bold outline-none focus:border-blue-400"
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
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  Email Verification <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-400" size={18} />
                  <input 
                    type="text" 
                    placeholder="Verification Code"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="w-full bg-[#F8FAFC] border-2 border-blue-50 rounded-xl py-4 pl-12 pr-4 text-sm font-bold outline-none focus:border-blue-400 placeholder:text-slate-300"
                  />
                </div>
              </div>

              <button className="w-full bg-gradient-to-r from-[#2B59FF] to-[#4285F4] text-white font-black py-4 rounded-xl shadow-lg shadow-blue-200 hover:scale-[1.01] transition-transform">
                Send OTP
              </button>

              {/* Transaction Password */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  Transaction Password <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-400" size={18} />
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
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button className="w-full bg-gradient-to-r from-[#2B59FF] to-[#4285F4] text-white font-black py-5 rounded-xl shadow-xl shadow-blue-200 flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
                <ArrowUpRight size={20} />
                Withdraw Now
              </button>

              {/* Trust Badges */}
              <div className="flex flex-wrap justify-center gap-6 pt-4">
                <div className="flex items-center gap-1.5 text-[10px] font-bold text-teal-500">
                  <ShieldCheck size={14} /> 256-bit SSL
                </div>
                <div className="flex items-center gap-1.5 text-[10px] font-bold text-teal-500">
                  <Zap size={14} /> Instant Processing
                </div>
                <div className="flex items-center gap-1.5 text-[10px] font-bold text-teal-500">
                  <ShieldCheck size={14} /> 2FA Active
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Account Info & Summary */}
        <div className="lg:col-span-5 space-y-8">
          
          {/* Account Info Card */}
          <div className="bg-white rounded-3xl border border-blue-100 p-6 shadow-sm">
            <div className="flex justify-between items-start mb-8">
              <h3 className="text-orange-500 font-black text-sm">Account Info</h3>
              <div className="bg-blue-500 p-2 rounded-lg text-white">
                <User size={18} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-y-6">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">User ID</p>
                <p className="text-sm font-black text-blue-500 tracking-tight">ST292528</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Status</p>
                <div className="flex items-center gap-1.5 text-xs font-black text-teal-500">
                  <div className="w-1.5 h-1.5 rounded-full bg-teal-500" /> Active
                </div>
              </div>
              <div className="col-span-2 border-t border-dashed border-slate-100 pt-6 flex justify-between items-center">
                <p className="text-xs font-bold text-blue-500">Name</p>
                <p className="text-xs font-black text-orange-500">Sun Trade Global</p>
              </div>
              <div className="col-span-2 flex justify-between items-center">
                <p className="text-xs font-bold text-blue-500">Balance</p>
                <p className="text-sm font-black text-teal-500">$2,051.85</p>
              </div>
              <div className="col-span-2 flex justify-between items-center">
                <p className="text-xs font-bold text-blue-500">Min. Withdraw</p>
                <p className="text-sm font-black text-yellow-500">$10.00</p>
              </div>
            </div>
          </div>

          {/* Last Transaction Card */}
          <div className="bg-white rounded-3xl border border-blue-100 p-6 shadow-sm">
             <div className="flex justify-between items-start mb-8">
              <h3 className="text-orange-500 font-black text-sm">Last Transaction</h3>
              <div className="bg-blue-500 p-2 rounded-lg text-white">
                <TrendingUp size={18} />
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <p className="text-xs font-bold text-blue-500">Amount</p>
                <p className="text-sm font-black text-teal-500">$100.00</p>
              </div>
              <div className="flex justify-between items-center">
                <p className="text-xs font-bold text-blue-500">Status</p>
                <span className="bg-teal-50 text-teal-600 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter">Released</span>
              </div>
              <div className="flex justify-between items-center">
                <p className="text-xs font-bold text-blue-500">Date</p>
                <p className="text-[10px] font-black text-blue-400">20 Apr 2026 12:38:08</p>
              </div>
              <div className="bg-teal-50 rounded-2xl p-6 mt-4 flex justify-between items-center border border-teal-100">
                <p className="text-[10px] font-black text-teal-600 uppercase tracking-widest">Net Received</p>
                <p className="text-xl sm:text-2xl font-black text-teal-500">$90.00</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* History Table Section */}
      <section className="mt-12">
        <div className="mb-6">
          <p className="text-slate-400 text-sm font-bold">Wallet withdrawal / <span className="text-blue-500">Withdrawal History</span></p>
        </div>

        <div className="bg-[#EBF5FF] rounded-3xl border border-blue-100 p-1 lg:p-4 shadow-sm">
          <div className="bg-white rounded-2xl border border-blue-50 overflow-hidden">
            
            {/* Table Controls */}
          <div className="p-4 sm:p-6 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 sm:gap-6">

  {/* Show entries */}
  <div className="flex flex-wrap items-center gap-2 text-sm w-full sm:w-auto">

    <span>Show</span>

    <select
      value={entriesPerPage}
      onChange={(e) => setEntriesPerPage(Number(e.target.value))}
      className="border border-slate-300 rounded px-2 py-1 outline-none font-bold bg-white w-20"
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
      placeholder="Search..."
      className="w-full sm:w-64 bg-[#F8FAFC] border border-slate-300 rounded-lg px-3 py-2 outline-none focus:border-blue-400"
    />

  </div>

</div>

            {/* Main Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[1010px]">
                <thead>
                  <tr className="bg-[#EBF3FE] text-[#4285F4] text-[10px] font-black uppercase">
                    <th className="px-4 py-4 border-r border-blue-100 text-center flex items-center justify-center gap-1 cursor-pointer">
                      # <div className="flex flex-col"><ChevronUp size={8} /><ChevronDown size={8} /></div>
                    </th>
                    <th className="px-4 py-4 border-r border-blue-100 text-center"><HeaderContent label="UserId" /></th>
                    <th className="px-4 py-4 border-r border-blue-100 text-center"><HeaderContent label="Name" /></th>
                    <th className="px-4 py-4 border-r border-blue-100 text-center"><HeaderContent label="Amount" /></th>
                    <th className="px-4 py-4 border-r border-blue-100 text-center"><HeaderContent label="OrderId" /></th>
                    <th className="px-4 py-4 border-r border-blue-100 text-center"><HeaderContent label="Wallet/Account" /></th>
                    <th className="px-4 py-4 border-r border-blue-100 text-center"><HeaderContent label="Date" /></th>
                    <th className="px-4 py-4 text-center"><HeaderContent label="Status" /></th>
                  </tr>
                </thead>
                <tbody className="text-[11px] font-bold text-slate-600">
                  {paginatedData.map((row, index) => (
                    <tr key={row.id} className="border-b border-blue-50 hover:bg-blue-50 transition-colors">
                      <td className="px-4 py-4 border-r border-blue-100 text-center">{(currentPage - 1) * entriesPerPage + index + 1}</td>
                      <td className="px-4 py-4 border-r border-blue-100 text-center">{row.userId}</td>
                      <td className="px-4 py-4 border-r border-blue-100 text-center text-slate-400">{row.name}</td>
                      <td className="px-4 py-4 border-r border-blue-100 text-center">
                        <span className="bg-[#28A745] text-white px-3 py-1 rounded-full">{row.amount.toFixed(2)}</span>
                      </td>
                      <td className="px-4 py-4 border-r border-blue-100 text-center text-slate-400">{row.orderId}</td>
                      <td className="px-4 py-4 border-r border-blue-100 text-center text-slate-400">{row.walletAccount}</td>
                      <td className="px-4 py-4 border-r border-blue-100 text-center text-slate-400">{row.date}</td>
                      <td className="px-4 py-4 text-center">
                        <span className="bg-[#28A745] text-white px-3 py-1 rounded-full text-[9px] font-black uppercase">{row.status}</span>
                      </td>
                    </tr>
                  ))}
                  {paginatedData.length === 0 && (
                    <tr>
                      <td colSpan={8} className="text-center py-12 text-slate-300 italic">No records found matching your search.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Footer */}
            <div className="p-6 flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-xs font-bold text-slate-500">
                Showing {filteredHistory.length > 0 ? (currentPage - 1) * entriesPerPage + 1 : 0} to {Math.min(currentPage * entriesPerPage, filteredHistory.length)} of {filteredHistory.length} entries
              </p>
              
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  className="px-4 py-2 text-sm font-bold text-slate-400 hover:text-blue-500 disabled:opacity-30"
                  disabled={currentPage === 1}
                >
                  Previous
                </button>
                <div className="flex border border-slate-200 rounded overflow-hidden">
                  {Array.from({ length: totalPages || 1 }, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`px-4 py-2 text-sm font-black transition-colors ${currentPage === page ? 'bg-[#EBF3FE] text-blue-500 border-x border-slate-200' : 'bg-white text-slate-400'}`}
                    >
                      {page}
                    </button>
                  ))}
                </div>
                <button 
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  className="px-4 py-2 text-sm font-bold text-slate-400 hover:text-blue-500 disabled:opacity-30"
                  disabled={currentPage === totalPages || totalPages === 0}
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

const HeaderContent = ({ label }: { label: string }) => (
  <div className="flex items-center justify-center gap-1 cursor-pointer">
    {label}
    <div className="flex flex-col">
      <ChevronUp size={8} />
      <ChevronDown size={8} />
    </div>
  </div>
);

export const Route = createFileRoute('/dashboard/walletWithdraw')({
  component: WithdrawFundsDashboard,
})