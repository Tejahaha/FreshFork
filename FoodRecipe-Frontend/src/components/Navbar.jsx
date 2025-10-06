import React, { useState, useContext } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { ChefHat, BookOpen, Menu, X } from "lucide-react";
import { ThemeContext } from "../ThemeContext";
import Switch from "./Switch"; // Import your Switch component

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const location = useLocation();
  const path = location.pathname;

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <header className="shadow-md sticky top-0 z-50 w-full" style={{ background: "var(--card-bg)" }}>
      <div className="container mx-auto px-8 py-6 flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <ChefHat className="h-8 w-8" style={{ color: "var(--primary)" }} />
          <h1
            className="text-2xl font-bold bg-clip-text text-transparent"
            style={{
              backgroundImage: "linear-gradient(to right, var(--primary), var(--primary-dark))",
            }}
          >
            CulinaryCanvas
          </h1>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-4">
          <Switch
            checked={theme === "dark"}
            onChange={toggleTheme}
          />

          <NavButton to="/recipes/browse" icon={<BookOpen className="h-4 w-4" />} label="Browse Recipes" path={path} />
          <NavButton to="/recipes/create" icon={<ChefHat className="h-4 w-4" />} label="Create Recipe" path={path} />
          <NavButton
            to="/recipes/my"
            icon={<ChefHat className="h-4 w-4" />}
            label="My Recipes"
            active={path === "/recipes/my"}
          />

          <button onClick={handleLogout} className="hover:underline px-4 py-2 rounded transition-colors">
            Logout
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 rounded-full transition-colors"
          style={{
            background: mobileMenuOpen ? "var(--primary)" : "transparent",
            color: mobileMenuOpen ? "var(--card-bg)" : "var(--primary)",
          }}
          onClick={toggleMobileMenu}
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden py-4 px-8 shadow-lg" style={{ background: "var(--card-bg)", borderTop: "1px solid var(--background)" }}>
          <div className="flex flex-col space-y-4">
            <Switch
              checked={theme === "dark"}
              onChange={toggleTheme}
            />
            <MobileNavButton to="/recipes/browse" icon={<BookOpen className="h-5 w-5" />} label="Browse Recipes" path={path} />
            <MobileNavButton to="/recipes/create" icon={<ChefHat className="h-5 w-5" />} label="Create Recipe" path={path} />
            <button onClick={handleLogout} className="hover:underline px-4 py-2 rounded transition-colors">
              Logout
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

// Desktop NavButton
function NavButton({ to = "/", icon, label, active }) {
  // Ensure `to` is always a valid string
  if (typeof to !== "string") {
    console.error("Invalid 'to' prop passed to NavButton:", to);
    to = "/";
  }

  return (
    <Link
      to={to}
      className={`flex items-center space-x-2 px-6 py-2.5 rounded-full transition-all ${
        active ? "shadow-md" : ""
      }`}
      style={{
        backgroundColor: active ? "var(--primary)" : "transparent",
        color: active ? "var(--card-bg)" : "var(--text-main)",
      }}
    >
      {icon}
      <span>{label}</span>
    </Link>
  );
}

// Mobile NavButton
function MobileNavButton({ to = "/", icon, label, active }) {
  // Ensure `to` is always a valid string
  if (typeof to !== "string") {
    console.error("Invalid 'to' prop passed to MobileNavButton:", to);
    to = "/";
  }

  return (
    <Link
      to={to}
      className={`flex items-center space-x-3 w-full px-6 py-3.5 rounded-lg transition-all ${
        active ? "shadow-sm" : ""
      }`}
      style={{
        backgroundColor: active ? "var(--primary)" : "transparent",
        color: active ? "var(--card-bg)" : "var(--text-main)",
      }}
    >
      {icon}
      <span className="font-medium">{label}</span>
    </Link>
  );
}

export default Navbar;
