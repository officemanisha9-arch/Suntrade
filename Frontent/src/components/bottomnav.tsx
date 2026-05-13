import React from 'react';
import { Home, Power, RefreshCw, LogOut } from 'lucide-react';
import { Link } from '@tanstack/react-router';

const MobileNav: React.FC = () => {
  return (
    <div className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md z-[100]">
      <div className="bg-[#F0F7FF] rounded-[40px] px-8 py-4 shadow-2xl shadow-blue-200/50 flex justify-between items-center border border-white/50">
        
        {/* Home - Active with Glow */}
        <Link to="/dashboard">
        <button className="flex flex-col items-center gap-1 group relative">
          <div className="absolute -inset-2 bg-blue-400/20 blur-xl rounded-full opacity-100" />
          <Home className="w-6 h-6 text-[#3B82F6] relative z-10 fill-[#3B82F6]/10" />
          <span className="text-[10px] font-bold text-[#3B82F6] relative z-10">Home</span>
        </button>
        </Link>

        {/* Activation */}
        <Link to="/dashboard/authActiveUser">
        <button className="flex flex-col items-center gap-1 group">
          <Power className="w-6 h-6 text-slate-600 group-hover:text-black transition-colors" />
          <span className="text-[10px] font-bold text-slate-600 group-hover:text-black uppercase tracking-tight">
            Activation
          </span>
        </button>
        </Link>

        {/* Withdrawal */}
        <Link to="/dashboard/walletWithdraw">
        <button className="flex flex-col items-center gap-1 group">
          <RefreshCw className="w-6 h-6 text-slate-600 group-hover:text-black transition-colors" />
          <span className="text-[10px] font-bold text-slate-600 group-hover:text-black uppercase tracking-tight">
            Withdrawal
          </span>
        </button>
        </Link>

        {/* Logout */}
        <button className="flex flex-col items-center gap-1 group">
          <LogOut className="w-6 h-6 text-slate-600 group-hover:text-black transition-colors" />
          <span className="text-[10px] font-bold text-slate-600 group-hover:text-black uppercase tracking-tight">
            Logout
          </span>
        </button>

      </div>
    </div>
  );
};

export default MobileNav;