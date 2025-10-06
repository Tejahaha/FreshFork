"use client";
import { useState, useContext } from "react";
import axios from "axios";
import { ThemeContext } from "../ThemeContext";

export default function AddRecipeComponent() {
  const [recipe, setRecipe] = useState({
    content: "",
    ingredients: "",
    cuisine: "",
    dietaryTag: "",
  });
  const [step, setStep] = useState(1);
  const [success, setSuccess] = useState(false);
  const { theme } = useContext(ThemeContext);

  const handleChange = (e) =>
    setRecipe({ ...recipe, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    try {
      const formatted = {
        ...recipe,
        ingredients: recipe.ingredients.split(",").map((i) => i.trim()),
      };
      const res = await axios.post("/api/recipes", formatted);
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
        <div className="bg-primary/10 border-l-4 border-primary p-3 rounded text-text">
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
            className="w-full rounded-xl border border-border p-3 focus:ring-2 focus:ring-primary bg-card text-text"
          />
          <button onClick={() => setStep(2)} className="w-full bg-primary text-white py-2 rounded-xl hover:bg-primary-dark transition-colors">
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
            className="w-full rounded-xl border border-border p-3 focus:ring-2 focus:ring-primary bg-card text-text"
          />
          <div className="flex justify-between">
            <button onClick={() => setStep(1)} className="px-4 py-2 rounded border border-border text-text hover:bg-background transition-colors">
              ← Back
            </button>
            <button onClick={() => setStep(3)} className="px-4 py-2 bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors">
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
            className="w-full border border-border rounded-xl p-3 bg-card text-text focus:ring-2 focus:ring-primary focus:border-primary"
          />
          <input
            type="text"
            name="dietaryTag"
            placeholder="Dietary Tag (e.g. Vegan)"
            value={recipe.dietaryTag}
            onChange={handleChange}
            className="w-full border border-border rounded-xl p-3 bg-card text-text focus:ring-2 focus:ring-primary focus:border-primary"
          />
          <div className="flex justify-between">
            <button onClick={() => setStep(2)} className="px-4 py-2 rounded border border-border text-text hover:bg-background transition-colors">
              ← Back
            </button>
            <button onClick={handleSubmit} className="px-4 py-2 bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors">
              Submit
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
