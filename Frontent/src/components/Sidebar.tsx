import React, { useState } from 'react';
import {
  Gauge,
  User,
  BadgeDollarSign,
  Users2,
  Power,
  ChevronDown,
  X,
  FileText,
  RefreshCcw,
  Headphones,
  LogOut,
  ShieldCheck
} from 'lucide-react';
import { Link } from '@tanstack/react-router';

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

const iconClass = "w-5 h-5";

interface SubItem {
  label: string;
  href: string;
}

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  href?: string;
  hasSubmenu?: boolean;
  subItems?: SubItem[];
}

const NavItem: React.FC<NavItemProps> = ({
  icon,
  label,
  href,
  hasSubmenu = false,
  subItems = []
}) => {
  const [isOpen, setIsOpen] = useState(false);

  // ✅ SIMPLE LINK ITEM (NO SUBMENU)
  if (!hasSubmenu && href) {
    return (
      <Link
        to={href}
        className="w-full flex items-center gap-4 px-8 py-4 text-[#333] hover:bg-white/50 transition-colors group"
      >
        <span className="text-[#333]">{icon}</span>
        <span className="text-[16px] font-medium text-slate-700 group-hover:text-black">
          {label}
        </span>
      </Link>
    );
  }

  return (
    <div className="w-full">
      {/* PARENT BUTTON */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center gap-4 px-8 py-4 text-[#333] hover:bg-white/50 transition-colors group"
      >
        <span className="text-[#333]">{icon}</span>

        <span className="flex-1 text-left text-[16px] font-medium text-slate-700 group-hover:text-black">
          {label}
        </span>

        <div
          className={`bg-[#222] rounded-full p-0.5 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        >
          <ChevronDown className="w-3.5 h-3.5 text-white" />
        </div>
      </button>

      {/* SUBMENU */}
      {isOpen && (
        <div className="px-4 mb-2">
          <div className="bg-[#00000026] rounded-2xl flex flex-col overflow-hidden">
            {subItems.map((item, index) => (
              <Link
                key={index}
                to={item.href}
                className="px-4 py-3 uppercase text-[12px] text-black font-medium tracking-widest hover:bg-black/5 hover:text-white hover:pl-8 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const Sidebar: React.FC<SidebarProps> = ({ open, onClose }) => {
  return (
    <>
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 bottom-0 z-50
          w-[280px] bg-[#F0F7FF]
          flex flex-col
          transition-transform duration-300 ease-in-out
          ${open ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0 lg:z-40
        `}
      >
        {/* CLOSE BTN MOBILE */}
        <div className="lg:hidden flex justify-end px-4 pt-4">
          <button onClick={onClose} className="text-slate-600 p-2">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* LOGO */}
        <div className="flex flex-col items-center pt-8 pb-10 px-6">
          <img
            src="/logo.png"
            alt="Sun Trade Global"
            className="w-32 h-auto drop-shadow-md mb-2"
          />
        </div>

        {/* NAVIGATION */}
        <nav className="flex-1 overflow-y-auto">

          {/* ✅ OVERVIEW */}
          <NavItem
            icon={<Gauge className={iconClass} />}
            label="Overview"
            href="/dashboard"
          />

          <NavItem
            icon={<User className={iconClass} />}
            label="Profile"
            hasSubmenu
            subItems={[
              { label: 'My Profile', href: '/dashboard/ProfilePage' },
              { label: 'Wallet Address Update', href: '/dashboard/AddWalletAddress' }
            ]}
          />

          <NavItem
            icon={<BadgeDollarSign className={iconClass} />}
            label="Fund Manager"
            hasSubmenu
            subItems={[
              { label: 'Add Fund', href: '/dashboard/FundRequest/FundRequest' },
              { label: 'Fund Transfer', href: '/dashboard/FundTransfer' },
              { label: 'Income wallet to Main wallet', href: '/dashboard/mainToFund' },
            ]}
          />

          <NavItem
            icon={<Users2 className={iconClass} />}
            label="Team Network"
            hasSubmenu
            subItems={[
              { label: 'Referral Team', href: '/dashboard/MyReferral' },
              { label: 'Level Team', href: '/dashboard/MyLevelTeam' },
            ]}
          />

          <NavItem
            icon={<Power className={iconClass} />}
            label="Trade Purchase"
            hasSubmenu
            subItems={[
              { label: 'Trade Purchase', href: '/dashboard/authActiveUser' },
              { label: 'Trade Purchase History', href: '/dashboard/activationHistory' },
              { label: 'Self Trade Purchase History', href: '/dashboard/selfactivationHistory' },
            ]}
          />

          <NavItem
            icon={<FileText className={iconClass} />}
            label="Financial Report"
            hasSubmenu
            subItems={[
              { label: 'SUNTRADE Profit', href: '/dashboard/profitIncome' },
              { label: 'Ecosystem growth incentives', href: '/dashboard/levelOnPRofit' },
              { label: 'Ambassador credit', href: '/dashboard/directIncome' },
              { label: 'Kingship Profit', href: '/dashboard/kingShipIncome' },
            ]}
          />

          <NavItem
            icon={<RefreshCcw className={iconClass} />}
            label="Wallet Withdraw"
            hasSubmenu
            subItems={[
              { label: 'Withdraw', href: '/dashboard/walletWithdraw' },
              { label: 'Self trade Withdraw', href: '/dashboard/SelftradeWithdraw' },
            ]}
          />

          {/* ❗ SUPPORT (NOW ROUTE ENABLED) */}
          <NavItem
            icon={<Headphones className={iconClass} />}
            label="Support"
            href="/dashboard/support"
          />

          {/* SECURITY CARD */}
          <div className="mx-6 mt-8 mb-6 p-6 rounded-3xl bg-transparent border border-blue-200 relative flex flex-col items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-blue-50/50 pointer-events-none" />
            <span className="relative z-10 text-[#555] font-bold text-sm mb-3">
              Secure Payment
            </span>
            <div className="relative z-10 mb-3">
              <ShieldCheck className="w-14 h-14 text-blue-600 fill-blue-100" />
            </div>
            <span className="relative z-10 text-[#444] font-bold text-sm text-center">
              100% Safe & Fast
            </span>
          </div>

          {/* LOGOUT */}
          <button className="w-full flex items-center gap-4 px-8 py-6 text-slate-700 font-bold hover:text-red-600 transition-colors"  onClick={() => {
    localStorage.removeItem("admin_token");
    localStorage.removeItem("user");

    window.location.href = "/auth";
  }}>
            <LogOut className="w-5 h-5 rotate-180" />
            <span className="text-[16px]">Logout</span>
          </button>

        </nav>
      </aside>
    </>
  );
};

export default Sidebar;