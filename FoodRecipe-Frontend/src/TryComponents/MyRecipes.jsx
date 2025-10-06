"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import UpdateRecipeModal from "./UpdateRecipeModal";
import { X, Pencil } from "lucide-react";

export default function MyRecipes() {
  const [recipes, setRecipes] = useState([]);
  const [editRecipe, setEditRecipe] = useState(null);

  const loadMyRecipes = async () => {
    const all = await axios.get("http://localhost:8083/api/recipes/search");
    const myIds = JSON.parse(localStorage.getItem("myRecipes") || "[]");
    const mine = all.data.filter((r) => myIds.includes(r.id));
    setRecipes(mine);
  };

  const deleteRecipe = async (id) => {
    if (!window.confirm("Delete this recipe?")) return;
    await axios.delete(`http://localhost:8083/api/recipes/${id}`);
    const myIds = JSON.parse(localStorage.getItem("myRecipes") || "[]").filter(
      (rid) => rid !== id
    );
    localStorage.setItem("myRecipes", JSON.stringify(myIds));
    loadMyRecipes();
  };

  useEffect(() => {
    loadMyRecipes();
  }, []);

  return (
    <div className="space-y-6">
      {recipes.length === 0 ? (
        <p className="text-center text-gray-500">No recipes added yet.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recipes.map((r) => (
            <div key={r.id} className="relative bg-white p-5 rounded-xl shadow hover:shadow-md">
              <button
                onClick={() => deleteRecipe(r.id)}
                className="absolute top-3 right-3 text-red-600 hover:text-red-800"
              >
                <X size={18} />
              </button>
              <button
                onClick={() => setEditRecipe(r)}
                className="absolute top-3 left-3 text-gray-500 hover:text-green-700"
              >
                <Pencil size={18} />
              </button>
              <h3 className="font-bold mb-1">{r.content.split("\n")[0]}</h3>
              <p className="text-gray-600 text-sm">{r.cuisine}</p>
              <p className="text-sm text-gray-500">{r.dietaryTag}</p>
            </div>
          ))}
        </div>
      )}

      {editRecipe && (
        <UpdateRecipeModal recipe={editRecipe} onClose={() => { setEditRecipe(null); loadMyRecipes(); }} />
      )}
    </div>
  );
}
