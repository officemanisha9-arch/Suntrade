import React, { useState } from 'react';
import { 
  Copy, 
  User, 
  Wallet, 
  Lock, 
  Clock, 
  ShieldCheck, 
  CheckCircle2, 
  CreditCard,
  MoreHorizontal,
} from 'lucide-react';
import { createFileRoute, Link } from '@tanstack/react-router';

type TradeType = 'Copy Trade' | 'Self Trade';

const TradePurchase: React.FC = () => {
  const [amount, setAmount] = useState<string>('10000');
  const [selectedTrade, setSelectedTrade] = useState<TradeType>('Copy Trade');
  const [password, setPassword] = useState<string>('');

  const quickAmounts = ['1,000', '5,000', '10,000', '25,000'];

  return (
   <div className="min-h-auto p-3 sm:p-4 lg:p-8 font-sans text-slate-700">
  {/* Header */}
  <header className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6 sm:mb-8">
    <div className="bg-white p-3 rounded-xl shadow-sm border border-slate-100 w-fit">
      <CreditCard className="text-[#3BB2F9] w-6 h-6 sm:w-7 sm:h-7" />
    </div>

    <div>
      <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#3BB2F9]">
        Trade Purchase
      </h1>
      <p className="text-[10px] sm:text-xs font-semibold text-slate-400">
        Select & Your Trade Package Securely
      </p>
    </div>
  </header>

  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 max-w-7xl">
    
    {/* Main Purchase Card */}
    <div className="lg:col-span-8 bg-white rounded-2xl sm:rounded-3xl border border-blue-100 shadow-xl shadow-blue-500/5 p-4 sm:p-6 lg:p-10">

      {/* User Information */}
      <div className="mb-8 sm:mb-10">
        <div className="inline-block px-4 sm:px-6 py-2 bg-gradient-to-r from-blue-50 to-white border-2 border-blue-200 rounded-xl mb-5 sm:mb-6 shadow-sm">
          <span className="text-[#5B8DEF] font-bold text-sm">
            User Information
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* User ID */}
          <div className="bg-[#F5F8FF] border border-blue-100 rounded-2xl p-4 sm:p-5 flex justify-between items-center gap-3">
            <div className="min-w-0">
              <p className="text-[10px] sm:text-[11px] font-semibold text-slate-400 uppercase mb-2">
                User ID
              </p>
              <p className="text-lg sm:text-xl font-bold truncate">
                ST292528
              </p>
            </div>

            <button className="p-2 hover:bg-white rounded-lg transition-colors shrink-0">
              <Copy size={18} />
            </button>
          </div>

          {/* Name */}
          <div className="bg-[#F5F8FF] border border-blue-100 rounded-2xl p-4 sm:p-5 flex justify-between items-center gap-3">
            <div className="min-w-0">
              <p className="text-[10px] sm:text-[11px] font-semibold text-slate-400 uppercase mb-2">
                Name
              </p>
              <p className="text-lg sm:text-xl font-bold truncate">
                Sun Trade Global
              </p>
            </div>

            <div className="w-10 h-10 sm:w-11 sm:h-11 bg-[#1A202C] rounded-full flex items-center justify-center text-white shrink-0">
              <User size={20} />
            </div>
          </div>
        </div>
      </div>

      {/* Details */}
      <div>
        <div className="inline-block px-4 sm:px-6 py-2 bg-gradient-to-r from-blue-50 to-white border-2 border-blue-200 rounded-xl mb-5 sm:mb-6 shadow-sm">
          <span className="text-[#5B8DEF] font-bold text-sm">Details</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-1 xl:grid-cols-2 gap-5 sm:gap-6 mb-8">

          {/* Wallet Card */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#5A9A8E] via-[#6BA89C] to-[#5A9A8E] p-5 sm:p-6 text-white min-h-[180px] shadow-lg">
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-3 opacity-90">
                <Wallet size={18} />
                <span className="text-sm font-bold">Fund Wallet</span>
              </div>

              <p className="text-xs opacity-80 mb-1">
                Available Balance
              </p>

              <p className="text-3xl sm:text-4xl font-bold mb-4">
                $3237.50
              </p>
            </div>

            <Link to="/dashboard/FundRequest/FundRequest">
            <button className="absolute right-4 bottom-4 sm:right-6 sm:bottom-6 bg-white/20 backdrop-blur-sm border border-white/30 px-5 sm:px-7 py-2 rounded-xl text-sm font-bold">
              Deposit
            </button>
            </Link>
          </div>

          {/* Amount */}
         <div className="bg-[#F5F8FF] border border-blue-100 rounded-2xl p-4 sm:p-5 lg:p-6 w-full">

  {/* Header */}
  <div className="flex items-center gap-2 mb-4">
    <div className="w-7 h-7 rounded-lg bg-orange-100 flex items-center justify-center text-orange-500 font-bold text-sm shrink-0">
      $
    </div>

    <span className="text-sm sm:text-base font-semibold text-slate-500">
      Amount
    </span>
  </div>

  {/* Input */}
  <div className="relative mb-4">
    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm sm:text-lg">
      $
    </span>

    <input
      type="text"
      value={amount}
      onChange={(e) => setAmount(e.target.value)}
      placeholder="Enter amount"
      className="w-full bg-white border-2 border-slate-200 rounded-xl py-3 sm:py-3.5 pl-10 pr-4 text-sm sm:text-base lg:text-lg font-semibold text-slate-700 outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all"
    />
  </div>

  {/* Quick Amount Buttons */}
  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
    {quickAmounts.map((val) => (
      <button
        key={val}
        onClick={() => setAmount(val.replace(",", ""))}
        className="text-[11px] sm:text-xs font-semibold py-2.5 sm:py-3 px-2 border-2 border-slate-200 rounded-lg bg-white text-slate-600 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 transition-all active:scale-[0.98]"
      >
        ${val}
      </button>
    ))}
  </div>

</div>
        </div>

        {/* Trade Selection */}
        <div className="mb-8">
          <label className="text-[11px] font-semibold text-slate-500 uppercase block mb-4">
            Trade In *
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            {/* Copy Trade */}
            <div
              onClick={() => setSelectedTrade("Copy Trade")}
              className={`cursor-pointer rounded-2xl border-2 transition-all overflow-hidden ${
                selectedTrade === "Copy Trade"
                  ? "border-blue-400 bg-blue-50"
                  : "border-slate-200 bg-white"
              }`}
            >
              <div className="p-4 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                <div className="w-24 h-20 sm:w-28 sm:h-24">
                  <img
                    src="/img/copy.png"
                    alt="Copy Trade"
                    className="w-full h-full object-contain"
                  />
                </div>

                <span className="font-bold text-base">
                  Copy Trade
                </span>
              </div>
            </div>

            {/* Self Trade */}
            <div
              onClick={() => setSelectedTrade("Self Trade")}
              className={`cursor-pointer rounded-2xl border-2 transition-all overflow-hidden ${
                selectedTrade === "Self Trade"
                  ? "border-blue-400 bg-blue-50"
                  : "border-slate-200 bg-white"
              }`}
            >
              <div className="p-4 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                <div className="w-24 h-20 sm:w-28 sm:h-24">
                  <img
                    src="/img/self.png"
                    alt="Self Trade"
                    className="w-full h-full object-contain"
                  />
                </div>

                <span className="font-bold text-base">
                  Self Trade
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Password */}
        <div className="space-y-6">
          <div>
            <label className="text-[11px] font-semibold text-slate-500 uppercase block mb-3">
              Transaction Password *
            </label>

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />

              <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#F5F8FF] border-2 border-blue-100 rounded-2xl py-4 pl-12 pr-4 text-sm"
              />
            </div>
          </div>

          <button className="w-full bg-gradient-to-r from-[#3EADEB] to-[#696CFF] text-white font-bold py-4 sm:py-5 rounded-2xl text-base sm:text-lg">
            Purchase Now →
          </button>

          <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-8 text-[11px] font-semibold text-slate-500 text-center">
            <div className="flex items-center justify-center gap-2">
              <ShieldCheck size={15} />
              Secure & Encrypted
            </div>

            <div className="flex items-center justify-center gap-2">
              <Clock size={15} />
              Instant Processing
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Sidebar */}
    <div className="lg:col-span-4 flex flex-col gap-6">
      <div className="bg-white rounded-2xl sm:rounded-3xl border border-blue-100 shadow-xl shadow-blue-500/5 p-5 sm:p-6">

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-[#3BB2F9] font-extrabold text-lg">
            Recent History
          </h2>

          <MoreHorizontal className="text-slate-300" />
        </div>

        <div className="space-y-5 text-[11px] font-bold uppercase">
          <div className="flex justify-between gap-3 flex-wrap">
            <span className="text-slate-400">User</span>
            <span className="text-orange-400">ST292528</span>
          </div>

          <div className="flex justify-between gap-3 flex-wrap">
            <span className="text-slate-400">Trade Type</span>
            <span className="text-orange-400">Copy Trade</span>
          </div>

          <div className="flex justify-between gap-3 flex-wrap">
            <span className="text-slate-400">Amount</span>
            <span className="text-orange-400">$5,000.00</span>
          </div>

          <div className="flex justify-between gap-3 flex-wrap">
            <span className="text-slate-400">Date</span>
            <span className="text-orange-400">2026-04-15</span>
          </div>
        </div>

        <div className="bg-[#D9E6E3] rounded-2xl p-5 mt-6 flex justify-between items-center gap-4">
          <div className="text-[10px] font-bold text-[#5C8D84] uppercase">
            Activation Amount
          </div>

          <div className="text-xl sm:text-2xl font-black text-[#28A745]">
            $5,000
          </div>
        </div>

        <div className="space-y-4 mt-6">
          <h3 className="text-slate-400 text-[10px] font-bold uppercase">
            Benefits
          </h3>

          {[
            "Instant Trade",
            "24/7 Support",
            "Secure Transaction",
            "High Returns",
          ].map((benefit) => (
            <div
              key={benefit}
              className="flex items-center gap-3 text-[#4285F4] text-xs font-bold"
            >
              <CheckCircle2 size={15} />
              {benefit}
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
</div>
  );
};

export const Route = createFileRoute('/dashboard/authActiveUser')({
  component: TradePurchase,
})