import { useState } from "react"
import { Routes, Route, useNavigate, useLocation } from "react-router-dom"

import Overview from "../components/dashboard/Overview"
import Analytics from "../components/dashboard/Analytics"
import Customers from "../components/dashboard/Customers"
import Settings from "../components/dashboard/Settings"

function Dashboard() {

  const navigate = useNavigate()
  const location = useLocation()

  // isSidebarOpen controls mobile sidebar open/close
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  // navItems is our sidebar navigation list
  const navItems = [
    { label: "Overview", icon: "📊", path: "/dashboard" },
    { label: "Analytics", icon: "📈", path: "/dashboard/analytics" },
    { label: "Customers", icon: "👥", path: "/dashboard/customers" },
    { label: "Settings", icon: "⚙️", path: "/dashboard/settings" },
  ]


  const isActive = (path) => {
    if (path === "/dashboard") {
      return location.pathname === "/dashboard"
    }
    return location.pathname.startsWith(path)
  }

  return (

    <div className="h-screen flex overflow-hidden bg-gray-50">

      {/* ── SIDEBAR ────────────────────────────────────────── */}

      <div className={`
        fixed inset-y-0 left-0 z-50
        md:static md:inset-auto
        w-64 bg-white border-r border-gray-200
        transform transition-transform duration-300
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0
      `}>

        {/* SIDEBAR HEADER — Logo */}

        <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200">
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => navigate("/")}
          >
            <div className="bg-brand-600 text-white w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm">
              S
            </div>
            <span className="font-bold text-lg text-gray-900">SwiftSaaS</span>
          </div>

          {/* Close button — only visible on mobile */}

          <button
            className="md:hidden text-gray-400 hover:text-gray-600"
            onClick={() => setIsSidebarOpen(false)}
          >
            ✕
          </button>
        </div>

        {/* SIDEBAR NAV LINKS */}

        <nav className="p-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => {
                navigate(item.path)
                // close sidebar on mobile after clicking
                setIsSidebarOpen(false)
              }}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200
                ${isActive(item.path)
                  ? "bg-brand-50 text-brand-600 font-semibold"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }
              `}
            >

              <span className="text-base">{item.icon}</span>
              {item.label}
              {isActive(item.path) && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-600"></div>
              )}
            </button>
          ))}
        </nav>

        {/* SIDEBAR FOOTER — Back to landing page link */}

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
          <button
            onClick={() => navigate("/")}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-all duration-200"
          >
            <span> ← </span>
            Back to Website
          </button>
        </div>

      </div>

      {/* MOBILE OVERLAY */}

      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* ── MAIN CONTENT AREA ──────────────────────────────── */}

      <div className="flex-1 flex flex-col overflow-hidden">

        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 flex-shrink-0">

          {/* LEFT — Hamburger menu for mobile */}
          <button
            className="md:hidden text-gray-500 hover:text-gray-900"
            onClick={() => setIsSidebarOpen(true)}
          >
            {/* Hamburger icon */}
            <div className="flex flex-col gap-1.5">
              <div className="w-5 h-0.5 bg-gray-600"></div>
              <div className="w-5 h-0.5 bg-gray-600"></div>
              <div className="w-5 h-0.5 bg-gray-600"></div>
            </div>
          </button>

          {/* Page title — shows current page name */}
          <h1 className="text-lg font-bold text-gray-900 hidden md:block">
            {navItems.find((item) => isActive(item.path))?.label || "Dashboard"}
          </h1>

          {/* RIGHT — User info */}
          <div className="flex items-center gap-3">

            {/* Notification bell */}
            <button className="relative text-gray-400 hover:text-gray-600 transition-colors">
              <span className="text-xl">🔔</span>
              {/* Red dot notification badge */}
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></div>
            </button>

            {/* User avatar */}

            <div className="bg-brand-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
              D
            </div>

            {/* User name — hidden on mobile */}
            <div className="hidden md:block">
              <p className="text-sm font-semibold text-gray-900">Dhanush</p>
              <p className="text-xs text-gray-400">Admin</p>
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}

        <main className="flex-1 overflow-y-auto p-6">


          <Routes>
            {/* /dashboard - Overview page */}
            <Route index element={<Overview />} />

            {/* /dashboard/analytics - Analytics page */}
            <Route path="analytics" element={<Analytics />} />

            {/* /dashboard/customers - Customers page */}
            <Route path="customers" element={<Customers />} />

            {/* /dashboard/settings - Settings page */}
            <Route path="settings" element={<Settings />} />

          </Routes>

        </main>
      </div>
    </div>
  )
}

export default Dashboard;