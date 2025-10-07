import "./App.css";
import { useContext } from "react";
import { useLocation } from "react-router-dom";
import AppRoutes from "./AppRouter";
import { ThemeContext } from "./ThemeContext";
import { StaggeredMenu } from "./components/ReactBits/StaggeredMenu";

export default function App() {
  const location = useLocation();
  const path = location.pathname;
  const { theme, toggleTheme } = useContext(ThemeContext);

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
          {/* Staggered Menu stays as it is */}
<StaggeredMenu
  position="right"
  items={[
    { label: "Browse Recipes", ariaLabel: "Browse all recipes", link: "/recipes/browse" },
    { label: "Create Recipe", ariaLabel: "Create a new recipe", link: "/recipes/create" },
    { label: "My Recipes", ariaLabel: "View my recipes", link: "/recipes/my" },
    { label: "Logout", ariaLabel: "Logout from the application", link: "/login" },
    {
      label: "Toggle Theme",
      ariaLabel: "Switch between light and dark theme",
      onClick: toggleTheme, // Here is the magic: toggle the theme
    },
  ]}
  displaySocials={false}
  displayItemNumbering={true}
  menuButtonColor="#fff"
  openMenuButtonColor="#fff"
  changeMenuColorOnOpen={true}
  colors={["#B19EEF", "#5227FF"]}
  logoUrl="/path-to-your-logo.svg"
  accentColor="#ff6b6b"
  onMenuOpen={() => console.log("Menu opened")}
  onMenuClose={() => console.log("Menu closed")}
/>

          <main className="container mx-auto px-8 py-16 w-full">
            <div className="max-w-4xl mx-auto">
              <div
                className="rounded-xl shadow-md p-8 transition-colors duration-300"
                style={{
                  background: "var(--card-bg)",
                  border: "1px solid var(--background)",
                }}
              >


                {/* Your routes/content */}
                <AppRoutes />
              </div>
            </div>
          </main>
        </>
      )}
    </div>
  );
}
