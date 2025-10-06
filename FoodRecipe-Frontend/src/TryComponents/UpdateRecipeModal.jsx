"use client";
import { useState } from "react";
import axios from "axios";

export default function UpdateRecipeModal({ recipe, onClose }) {
  const [r, setR] = useState({
    ...recipe,
    ingredients: recipe.ingredients.join(", "),
  });

  const handleChange = (e) => setR({ ...r, [e.target.name]: e.target.value });

  const handleUpdate = async () => {
    const formatted = {
      ...r,
      ingredients: r.ingredients.split(",").map((i) => i.trim()),
    };
    await axios.put(`http://localhost:8083/api/recipes/${recipe.id}`, formatted);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl w-[90%] max-w-lg space-y-4">
        <h2 className="font-bold text-lg">Edit Recipe</h2>
        <textarea
          name="content"
          value={r.content}
          onChange={handleChange}
          rows={4}
          className="w-full border p-2 rounded"
        />
        <textarea
          name="ingredients"
          value={r.ingredients}
          onChange={handleChange}
          rows={3}
          className="w-full border p-2 rounded"
        />
        <input
          name="cuisine"
          value={r.cuisine}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        <input
          name="dietaryTag"
          value={r.dietaryTag}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        <div className="flex justify-end gap-3">
          <button onClick={onClose} className="px-3 py-1 rounded border">
            Cancel
          </button>
          <button onClick={handleUpdate} className="px-3 py-1 bg-green-700 text-white rounded">
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
