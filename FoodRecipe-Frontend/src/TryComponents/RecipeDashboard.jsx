"use client";
import { useState } from "react";
import BrowseRecipes from "./BrowseRecipes";
import AddRecipeComponent from "./AddRecipeComponent";
import MyRecipes from "./MyRecipes";

export default function RecipeDashboard() {
  const [tab, setTab] = useState("browse");

  const tabs = [
    { key: "browse", label: "Browse Recipes" },
    { key: "add", label: "Add Recipe" },
    { key: "my", label: "My Recipes" },
  ];

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <nav className="flex gap-3 justify-center">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-5 py-2 rounded-xl font-medium transition-all ${
              tab === t.key
                ? "bg-green-700 text-white shadow-lg"
                : "bg-white border text-gray-700 hover:bg-green-50"
            }`}
          >
            {t.label}
          </button>
        ))}
      </nav>

      {tab === "browse" && <BrowseRecipes />}
      {tab === "add" && <AddRecipeComponent />}
      {tab === "my" && <MyRecipes />}
    </div>
  );
}
