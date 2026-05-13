import MobileNav from '#/components/bottomnav'
import Header from '#/components/Header'
import Sidebar from '#/components/Sidebar'
import { Outlet, redirect, createFileRoute } from '@tanstack/react-router'
import React, { useState } from 'react'

export const Route = createFileRoute('/dashboard')({
  beforeLoad: () => {
    if (typeof window === 'undefined') return

    const token = window.localStorage.getItem('admin_token')

    if (!token) {
      throw redirect({
        to: '/auth',
      })
    }
  },
  component: DashboardLayout,
})

function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex h-screen bg-[#F0F2F5] w-full overflow-hidden">
      
      {/* Header */}
        {/* MOBILE HEADER */}
      <Header
        onToggleSidebar={() =>
          setSidebarOpen(true)
        }
      />

      {/* SIDEBAR */}
      <Sidebar
        open={sidebarOpen}
        onClose={() =>
          setSidebarOpen(false)
        }
      />

      {/* Main Content Area */}
      <main
        className="
        bg-[#F0F2F5]
          flex-1 w-full min-w-0
          pt-16 sm:pt-20
          px-3 sm:px-4 md:px-5 lg:px-6 xl:px-8
          pb-12 sm:pb-6
          mb-25 sm:mb-0
          lg:pl-[260px] xl:pl-[300px]
          transition-all duration-300
          overflow-y-auto
        "
      >
        <div className="max-w-[1920px] mx-auto h-full">
          <Outlet />
        </div>
      </main>
      <MobileNav />
    </div>
  )
}

export default DashboardLayout