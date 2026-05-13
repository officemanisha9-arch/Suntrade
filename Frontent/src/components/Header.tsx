import React from 'react'
import { Menu, LogOut } from 'lucide-react'

interface HeaderProps {
  onToggleSidebar?: () => void
}

const Header: React.FC<HeaderProps> = ({
  onToggleSidebar,
}) => {
  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-[#0B0E14] border-b border-[#232936] z-50 lg:hidden">
      
      <div className="h-full px-4 flex items-center justify-between">

        {/* LEFT LOGO */}
        <div className="flex items-center gap-3">
          <img
            src="/logo.png"
            alt="Logo"
            className="w-10 h-10 object-contain"
          />

        </div>

        {/* RIGHT TOGGLE */}
        <button
          onClick={onToggleSidebar}
          className="text-white"
        >
          <Menu className="w-7 h-7" />
        </button>

      </div>
    </header>
  )
}

export default Header