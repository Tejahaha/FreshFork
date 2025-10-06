import "./App.css";
import { useContext } from "react";
import { useLocation } from "react-router-dom";
import AppRoutes from "./AppRouter";
import { ThemeContext } from "./ThemeContext";
import Navbar from "./components/Navbar";

export default function App() {
  const location = useLocation();
  const path = location.pathname;
  const { theme } = useContext(ThemeContext);

  // Pages where Navbar is not shown
  const isStandalonePage = ["/", "/login", "/signup"].includes(path);

  return (
    <div
      className="min-h-screen transition-colors duration-300"
      style={{
        background: `linear-gradient(to bottom right, ${
          theme === "light" ? "white" : "var(--background)"
        }, var(--background))`,
        color: "var(--text-main)",
      }}
    >
      {isStandalonePage ? (
        <AppRoutes />
      ) : (
        <>
          <Navbar />

          <main className="container mx-auto px-8 py-16 w-full">
            <div className="max-w-4xl mx-auto">
              <div
                className="rounded-xl shadow-md p-8 transition-colors duration-300"
                style={{
                  background: "var(--card-bg)",
                  border: "1px solid var(--background)",
                }}
              >
                <AppRoutes />
              </div>
            </div>
          </main>
        </>
      )}
    </div>
  );
}
