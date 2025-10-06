"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { Search } from "lucide-react";

export default function BrowseRecipes() {
  const [recipes, setRecipes] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchRecipes = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:8083/api/recipes/search", {
        params: { ingredient: query },
      });
      setRecipes(res.data);
    } catch (err) {
      console.error("Error fetching recipes:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, []);

  return (
    <div className="space-y-6">
      <div className="relative">
        <Search className="absolute left-3 top-3 text-gray-400 h-5 w-5" />
        <input
          type="text"
          placeholder="Search by ingredient, cuisine, or dietary tag..."
          className="w-full pl-10 pr-3 py-3 rounded-xl bg-gray-50 focus:ring-2 focus:ring-green-600 outline-none"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && fetchRecipes()}
        />
      </div>

      {loading ? (
        <p className="text-gray-600 text-center">Loading recipes...</p>
      ) : recipes.length === 0 ? (
        <p className="text-center text-gray-500">No recipes found.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {recipes.map((r) => (
            <div key={r.id} className="bg-white p-5 rounded-xl shadow hover:shadow-md transition">
              <h3 className="font-bold text-lg mb-2 text-gray-800">
                {r.content.split("\n")[0]}
              </h3>
              <p className="text-gray-600 text-sm line-clamp-3">{r.content}</p>
              <p className="mt-2 text-gray-700 text-sm">
                <span className="font-medium">Ingredients:</span>{" "}
                {r.ingredients.join(", ")}
              </p>
              <div className="flex gap-2 mt-3 flex-wrap text-xs">
                <span className="bg-green-50 text-green-700 px-2 py-1 rounded-full">
                  {r.cuisine || "—"}
                </span>
                <span className="bg-orange-50 text-orange-700 px-2 py-1 rounded-full">
                  {r.dietaryTag || "—"}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
