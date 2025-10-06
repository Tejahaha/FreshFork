"use client";
import { useState } from "react";
import axios from "axios";

export default function AddRecipeComponent() {
  const [recipe, setRecipe] = useState({
    content: "",
    ingredients: "",
    cuisine: "",
    dietaryTag: "",
  });
  const [step, setStep] = useState(1);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) =>
    setRecipe({ ...recipe, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    try {
      const formatted = {
        ...recipe,
        ingredients: recipe.ingredients.split(",").map((i) => i.trim()),
      };
      const res = await axios.post("http://localhost:8083/api/recipes", formatted);
      setSuccess(true);
      // track in localStorage for "My Recipes"
      const stored = JSON.parse(localStorage.getItem("myRecipes") || "[]");
      localStorage.setItem("myRecipes", JSON.stringify([...stored, res.data.id]));
      setRecipe({ content: "", ingredients: "", cuisine: "", dietaryTag: "" });
      setStep(1);
    } catch (err) {
      console.error("Error adding recipe:", err);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {success && (
        <div className="bg-green-50 border-l-4 border-green-600 p-3 rounded">
          ✅ Recipe added successfully!
        </div>
      )}

      {step === 1 && (
        <div className="space-y-4">
          <textarea
            name="content"
            rows={5}
            placeholder="Enter recipe instructions..."
            value={recipe.content}
            onChange={handleChange}
            className="w-full rounded-xl border p-3 focus:ring-2 focus:ring-green-600"
          />
          <button onClick={() => setStep(2)} className="w-full bg-green-700 text-white py-2 rounded-xl">
            Next →
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <textarea
            name="ingredients"
            rows={4}
            placeholder="List ingredients separated by commas..."
            value={recipe.ingredients}
            onChange={handleChange}
            className="w-full rounded-xl border p-3 focus:ring-2 focus:ring-green-600"
          />
          <div className="flex justify-between">
            <button onClick={() => setStep(1)} className="px-4 py-2 rounded border">
              ← Back
            </button>
            <button onClick={() => setStep(3)} className="px-4 py-2 bg-green-700 text-white rounded-xl">
              Next →
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <input
            type="text"
            name="cuisine"
            placeholder="Cuisine type (e.g. Italian)"
            value={recipe.cuisine}
            onChange={handleChange}
            className="w-full border rounded-xl p-3"
          />
          <input
            type="text"
            name="dietaryTag"
            placeholder="Dietary Tag (e.g. Vegan)"
            value={recipe.dietaryTag}
            onChange={handleChange}
            className="w-full border rounded-xl p-3"
          />
          <div className="flex justify-between">
            <button onClick={() => setStep(2)} className="px-4 py-2 rounded border">
              ← Back
            </button>
            <button onClick={handleSubmit} className="px-4 py-2 bg-green-700 text-white rounded-xl">
              Submit
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
