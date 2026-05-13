import React, { useEffect, useRef } from "react";
import {
  Wallet,
  TrendingUp,
  Download,
  Briefcase,
  Gift,
  Crown,
  Coins,
  Copy,
  UserCheck,
} from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";
import TickerTape from "#/components/LiveTradingChart";

// ---------------- COMPONENTS ----------------

const GlassCard = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={`bg-[#E6F4FA] border border-[#A5D8FF] rounded-2xl shadow-[0_0_15px_rgba(165,216,255,0.3)] ${className}`}
  >
    {children}
  </div>
);

const WalletStat = ({
  icon: Icon,
  label,
  value,
  actionLabel,
  actionColor,
}: any) => (
  <GlassCard className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-sky-400 transition-all">
    <div className="flex items-center gap-4">
      <div className="bg-white p-2.5 rounded-lg border border-sky-100 shadow-sm">
        <Icon className="w-6 h-6 text-orange-500" />
      </div>

      <div>
        <p className="text-[10px] uppercase font-bold text-slate-500">
          {label}
        </p>
        <p className="text-xl font-black text-orange-500">$ {value}</p>
      </div>
    </div>

    {actionLabel && (
      <button
        className={`px-6 py-2 rounded-md text-white font-bold text-sm shadow-md active:scale-95 transition ${actionColor}`}
      >
        {actionLabel}
      </button>
    )}
  </GlassCard>
);

const SimpleStat = ({ icon: Icon, label, value }: any) => (
  <GlassCard className="p-4 flex items-center gap-4 hover:bg-[#D9EFFF] transition-colors">
    <div className="bg-white p-2 rounded-lg border border-sky-100">
      <Icon className="w-5 h-5 text-orange-500" />
    </div>

    <div>
      <p className="text-[10px] uppercase font-bold text-slate-500">
        {label}
      </p>
      <p className="text-lg font-black text-orange-500">$ {value}</p>
    </div>
  </GlassCard>
);

// ---------------- TRADINGVIEW ----------------

// ---------------- PAGE ----------------

const Dashboard: React.FC = () => {
  return (
    <div className="min-h-auto p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Top Bar */}
        <div className="bg-white border border-slate-300 py-3 px-4 text-center text-sm font-semibold text-slate-700 rounded-md">
          Welcome to SunTrade Global - Step into the future of seamless crypto &
          forex trading.
        </div>

        {/* Trading View */}
      <TickerTape />
        {/* Welcome Banner */}
        <GlassCard className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-gradient-to-r from-[#E6F4FA] to-white">
          <div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-[#00A3FF] uppercase italic">
              Welcome, Shree Krishna Patel
            </h1>

            <div className="flex items-center gap-2 mt-3 flex-wrap">
              <span className="bg-red-500 text-white text-xs px-3 py-1 rounded-full font-bold">
                Inactive
              </span>

              <span className="text-slate-500 text-xs font-bold">
                ID: ST259908
              </span>
            </div>
          </div>

          <div className="w-16 h-16 rounded-full border-4 border-[#A5D8FF] bg-white flex items-center justify-center">
            <UserCheck className="w-8 h-8 text-sky-500" />
          </div>
        </GlassCard>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Trading */}
          <GlassCard className="p-6 relative overflow-hidden">
            <div className="relative z-10 max-w-full sm:max-w-[60%]">
              <h2 className="text-3xl font-black text-orange-500 mb-2">
                Start Trading
              </h2>

              <p className="text-slate-500 text-sm mb-5">
                Begin your crypto trading journey.
              </p>

              <button className="bg-gradient-to-b from-[#3EADEB] to-[#1E6B9E] text-white px-6 py-2 rounded-lg font-bold">
                Trade Now
              </button>
            </div>
          </GlassCard>

          {/* Referral */}
          <GlassCard className="p-6">
            <h2 className="text-3xl font-black text-orange-500 mb-2">
              Referral Links
            </h2>

            <p className="text-slate-500 text-sm mb-5">
              Invite friends and earn rewards.
            </p>

            <div className="flex flex-col sm:flex-row gap-2">
              <input
                readOnly
                value="https://suntradeglobal.com/ref/123"
                className="flex-1 bg-black text-white px-3 py-2 rounded-lg text-sm"
              />

              <button className="bg-[#00A3FF] text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2">
                <Copy size={16} />
                Copy
              </button>
            </div>
          </GlassCard>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <WalletStat
            icon={Wallet}
            label="Fund Wallet"
            value="0.00"
            actionLabel="Deposit"
            actionColor="bg-blue-500"
          />

          <WalletStat
            icon={TrendingUp}
            label="Income Wallet"
            value="0.00"
            actionLabel="Withdraw"
            actionColor="bg-green-500"
          />

          <SimpleStat icon={Coins} label="Self Trade Wallet" value="0.00" />
          <SimpleStat icon={Coins} label="Total Earning" value="0.00" />
          <SimpleStat icon={Download} label="Total Withdrawal" value="0.00" />
          <SimpleStat icon={Briefcase} label="Total Self Business" value="0.00" />
          <SimpleStat icon={Briefcase} label="Team Business" value="0.00" />
          <SimpleStat icon={Gift} label="Ambassador Credit" value="0.00" />
          <SimpleStat icon={Gift} label="SunTrade Profit" value="0.00" />
          <SimpleStat icon={Coins} label="EGI" value="0.00" />
          <SimpleStat icon={Crown} label="Kingship Profit" value="0.00" />
          <SimpleStat icon={Coins} label="Extra Profit" value="0.00" />
        </div>
      </div>
    </div>
  );
};

export const Route = createFileRoute("/dashboard/")({
  component: Dashboard,
});