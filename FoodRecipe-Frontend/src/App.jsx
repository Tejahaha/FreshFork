/* eslint-disable no-undef */
import './App.css'
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChefHat, BookOpen, Menu, X } from "lucide-react"
import AppRoutes from './AppRouter'

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()
  const path = location.pathname

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem('token')
    window.location.href = '/'
  }

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen)

  const titleMap = {
    "/recipes": "Your Culinary Hub",
  }

  const subtitleMap = {
    "/recipes": "Browse, add, and manage your recipes — all in one place.",
  }

  const isStandalonePage = ["/", "/login", "/signup"].includes(path)

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-[#E8F5E9]">
      {isStandalonePage ? (
        <AppRoutes />
      ) : (
        <>
          {/* Header */}
          <header className="bg-white shadow-md sticky top-0 z-50 w-full">
            <div className="container mx-auto px-8 py-6 flex justify-between items-center">
              <div className="flex items-center space-x-4">
                <ChefHat className="h-8 w-8 text-[#4CAF50]" />
                <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#4CAF50] to-[#2E7D32]">
                  CulinaryCanvas
                </h1>
              </div>

              {/* Desktop Navigation */}
              <nav className="hidden md:flex space-x-5">
                <NavButton
                  to="/recipes"
                  icon={<BookOpen className="h-4 w-4" />}
                  label="Recipes"
                  active={path === "/recipes"}
                />
                <NavButton
                  to="#"
                  icon={<X className="h-4 w-4" />}
                  label="Logout"
                  onClick={handleLogout}
                />
              </nav>

              {/* Mobile Menu Toggle */}
              <button
                className="md:hidden p-2 rounded-full hover:bg-[#E8F5E9] transition-colors"
                onClick={toggleMobileMenu}
              >
                {mobileMenuOpen ? (
                  <X className="h-6 w-6 text-[#4CAF50]" />
                ) : (
                  <Menu className="h-6 w-6 text-[#4CAF50]" />
                )}
              </button>
            </div>

            {/* Mobile Navigation */}
            {mobileMenuOpen && (
              <div className="md:hidden bg-white border-t border-[#E8F5E9] py-4 px-8 shadow-lg">
                <div className="flex flex-col space-y-4">
                  <MobileNavButton
                    to="/recipes"
                    icon={<BookOpen className="h-5 w-5" />}
                    label="Recipes"
                    active={path === "/recipes"}
                  />
                  <MobileNavButton
                    to="#"
                    icon={<X className="h-5 w-5" />}
                    label="Logout"
                    onClick={handleLogout}
                  />
                </div>
              </div>
            )}
          </header>

          {/* Main Content */}
          <main className="container mx-auto px-8 py-16 w-full">
            <div className="max-w-4xl mx-auto">
              <div className="mb-14 text-center">
                <h2 className="text-3xl font-bold text-[#2E2E2E] mb-5">{titleMap[path]}</h2>
                <p className="text-[#9E9E9E] max-w-2xl mx-auto">{subtitleMap[path]}</p>
              </div>
              <div className="bg-white rounded-xl shadow-md border border-[#E8F5E9] p-8">
                <AppRoutes />
              </div>
            </div>
          </main>
        </>
      )}
    </div>
  )
}

// Desktop NavButton
function NavButton({ to, icon, label, active, onClick }) {
  const handleClick = (e) => {
    if (onClick) {
      e.preventDefault()
      onClick()
    }
  }

  return (
    <Link
      to={to}
      onClick={handleClick}
      className={`flex items-center space-x-2 px-6 py-2.5 rounded-full transition-all ${
        active ? "bg-[#4CAF50] text-white shadow-md" : "text-[#2E2E2E] hover:bg-[#E8F5E9]"
      }`}
    >
      {icon}
      <span>{label}</span>
    </Link>
  )
}

// Mobile NavButton
function MobileNavButton({ to, icon, label, active, onClick }) {
  const handleClick = (e) => {
    if (onClick) {
      e.preventDefault()
      onClick()
    }
  }

  return (
    <Link
      to={to}
      onClick={handleClick}
      className={`flex items-center space-x-3 w-full px-6 py-3.5 rounded-lg transition-all ${
        active ? "bg-[#4CAF50] text-white shadow-sm" : "text-[#2E2E2E] hover:bg-[#E8F5E9]"
      }`}
    >
      {icon}
      <span className="font-medium">{label}</span>
    </Link>
  )
}
