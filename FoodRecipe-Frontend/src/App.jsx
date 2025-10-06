/* eslint-disable no-undef */
import './App.css'
import { useState, useContext } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChefHat, BookOpen, Menu, X, Sun, Moon } from "lucide-react"
import AppRoutes from './AppRouter'
import { ThemeContext } from './ThemeContext'

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()
  const path = location.pathname
  const { theme, toggleTheme } = useContext(ThemeContext)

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
    <div className="min-h-screen" style={{ 
      background: `linear-gradient(to bottom right, ${theme === 'light' ? 'white' : 'var(--background)'}, var(--background))`,
      color: 'var(--text-main)'
    }}>
      {isStandalonePage ? (
        <AppRoutes />
      ) : (
        <>
          {/* Header */}
          <header style={{ background: 'var(--card-bg)' }} className="shadow-md sticky top-0 z-50 w-full">
            <div className="container mx-auto px-8 py-6 flex justify-between items-center">
              <div className="flex items-center space-x-4">
                <ChefHat className="h-8 w-8" style={{ color: 'var(--primary)' }} />
                <h1 className="text-2xl font-bold bg-clip-text text-transparent" 
                    style={{ backgroundImage: `linear-gradient(to right, var(--primary), var(--primary-dark))` }}>
                  CulinaryCanvas
                </h1>
              </div>

              {/* Desktop Navigation */}
              <nav className="hidden md:flex space-x-5">
                {/* Theme Toggle Button */}
                <button 
                  onClick={toggleTheme}
                  className="p-2 rounded-full transition-colors flex items-center justify-center"
                  style={{ 
                    background: theme === 'light' ? 'var(--background)' : 'var(--primary)',
                    color: theme === 'light' ? 'var(--primary)' : 'var(--card-bg)'
                  }}
                >
                  {theme === 'light' ? (
                    <Moon className="h-5 w-5" />
                  ) : (
                    <Sun className="h-5 w-5" />
                  )}
                </button>
                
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
                className="md:hidden p-2 rounded-full transition-colors"
                style={{ 
                  background: mobileMenuOpen ? 'var(--primary)' : 'transparent',
                  color: mobileMenuOpen ? 'var(--card-bg)' : 'var(--primary)'
                }}
                onClick={toggleMobileMenu}
              >
                {mobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>

            {/* Mobile Navigation */}
            {mobileMenuOpen && (
              <div className="md:hidden py-4 px-8 shadow-lg" style={{ background: 'var(--card-bg)', borderTop: '1px solid var(--background)' }}>
                <div className="flex flex-col space-y-4">
                  {/* Mobile Theme Toggle */}
                  <button 
                    onClick={toggleTheme}
                    className="flex items-center space-x-3 w-full px-6 py-3.5 rounded-lg transition-all"
                    style={{ 
                      background: theme === 'light' ? 'var(--background)' : 'var(--primary)',
                      color: theme === 'light' ? 'var(--primary)' : 'var(--card-bg)'
                    }}
                  >
                    {theme === 'light' ? (
                      <>
                        <Moon className="h-5 w-5" />
                        <span className="font-medium">Dark Mode</span>
                      </>
                    ) : (
                      <>
                        <Sun className="h-5 w-5" />
                        <span className="font-medium">Light Mode</span>
                      </>
                    )}
                  </button>
                  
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
                <h2 className="text-3xl font-bold mb-5" style={{ color: 'var(--text-main)' }}>{titleMap[path]}</h2>
                <p style={{ color: 'var(--text-secondary)' }} className="max-w-2xl mx-auto">{subtitleMap[path]}</p>
              </div>
              <div className="rounded-xl shadow-md p-8" style={{ background: 'var(--card-bg)', border: '1px solid var(--background)' }}>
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
  const { theme } = useContext(ThemeContext);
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
        active ? "shadow-md" : ""
      }`}
      style={{
        backgroundColor: active ? 'var(--primary)' : 'transparent',
        color: active ? 'var(--card-bg)' : 'var(--text-main)',
        ':hover': {
          backgroundColor: active ? 'var(--primary)' : 'var(--background)'
        }
      }}
    >
      {icon}
      <span>{label}</span>
    </Link>
  )
}

// Mobile NavButton
function MobileNavButton({ to, icon, label, active, onClick }) {
  const { theme } = useContext(ThemeContext);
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
        active ? "shadow-sm" : ""
      }`}
      style={{
        backgroundColor: active ? 'var(--primary)' : 'transparent',
        color: active ? 'var(--card-bg)' : 'var(--text-main)',
        ':hover': {
          backgroundColor: active ? 'var(--primary)' : 'var(--background)'
        }
      }}
    >
      {icon}
      <span className="font-medium">{label}</span>
    </Link>
  )
}
