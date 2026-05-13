import React from 'react';
import {
  LayoutDashboard,
  ChevronRight,
  Banknote,
  FolderDown,
  MessageSquareText,
  Wallet,
  Diamond,
  Power,
  X,
} from 'lucide-react';

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

const iconClass = "w-[18px] h-[18px] sm:w-5 sm:h-5";

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  hasSubmenu?: boolean;
  isActive?: boolean;
}

const NavItem: React.FC<NavItemProps> = ({
  icon,
  label,
  hasSubmenu = true,
  isActive = false,
}) => {
  const activeClasses = isActive
    ? "bg-[#1E2530] text-white"
    : "text-[#A2A9B9] hover:bg-[#151921] hover:text-white";

  return (
    <a
      href="#"
      className={`flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg transition-all ${activeClasses} active:scale-[0.98]`}
    >
      {icon}
      <span className="flex-1 text-xs sm:text-sm font-medium">{label}</span>

      {hasSubmenu && <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
    </a>
  );
};

const Sidebar: React.FC<SidebarProps> = ({ open, onClose }) => {
  return (
    <>
      {/* Mobile Overlay */}
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden transition-opacity"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 bottom-0 z-50
          w-[240px] xs:w-[260px] sm:w-[280px] 
          bg-[#0B0E14]
          border-r border-[#232936]
          p-3 sm:p-4 flex flex-col
          transition-transform duration-300 ease-in-out
          ${open ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0 lg:top-14 lg:sm:top-16 lg:z-40
          overflow-y-auto
          safe-area-inset-left
        `}
      >
        {/* Mobile Close Button */}
        <div className="flex justify-between items-center lg:hidden mb-3 sm:mb-4 pb-3 border-b border-[#232936]">
          <h2 className="text-white font-semibold text-sm sm:text-base">Menu</h2>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-md hover:bg-[#151921] transition-colors"
            aria-label="Close menu"
          >
            <X className="w-5 h-5 text-[#A2A9B9] hover:text-white" />
          </button>
        </div>

        {/* Nav */}
        <nav className="space-y-1 flex-1 overflow-y-auto">
          <NavItem
            icon={<LayoutDashboard className={iconClass} />}
            label="Dashboard"
            isActive
            hasSubmenu={false}
          />

          <NavItem icon={<Banknote className={iconClass} />} label="Fund Management" />
          <NavItem icon={<FolderDown className={iconClass} />} label="Withdraw" />
          <NavItem icon={<MessageSquareText className={iconClass} />} label="Support" />
          <NavItem icon={<Wallet className={iconClass} />} label="Wallet" />
          <NavItem icon={<Diamond className={iconClass} />} label="Setting" />
        </nav>

        {/* Bottom Sign Out Button */}
        <button className="flex items-center gap-2 sm:gap-3 text-[#A2A9B9] px-3 sm:px-4 py-2.5 sm:py-3 hover:text-white hover:bg-[#151921] rounded-lg transition-all mt-4 active:scale-[0.98]">
          <Power className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="text-xs sm:text-sm font-medium">Sign Out</span>
        </button>
      </aside>
    </>
  );
};

export default Sidebar;