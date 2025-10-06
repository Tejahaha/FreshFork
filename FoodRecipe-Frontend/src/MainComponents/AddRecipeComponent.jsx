"use client"

import { useState } from "react"
import axios from "axios"
import { PlusCircle, ChevronDown, ChevronUp } from "lucide-react"

function AddRecipeComponent() {
  const [recipe, setRecipe] = useState({
    content: "",
    ingredients: "",
    cuisine: "",
    dietaryTag: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [showTips, setShowTips] = useState(true)

  const handleChange = (e) => {
    const { name, value } = e.target
    if (name === "ingredients") {
      setRecipe({ ...recipe, [name]: value })
    } else {
      setRecipe({ ...recipe, [name]: value })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Format ingredients as array before sending
      const formattedRecipe = {
        ...recipe,
        ingredients: recipe.ingredients.split(",").map((item) => item.trim()),
      }

      const response = await axios.post("http://localhost:8080/api/recipes", formattedRecipe)
      console.log("Recipe added:", response.data)
      setIsSuccess(true)

      // Reset form after success
      setTimeout(() => {
        setRecipe({
          content: "",
          ingredients: "",
          cuisine: "",
          dietaryTag: "",
        })
        setIsSuccess(false)
      }, 3000)
    } catch (error) {
      console.error("Error adding recipe:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const toggleTips = () => {
    setShowTips(!showTips)
  }

  return (
    <div className="w-full space-y-8">
      {isSuccess && (
        <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-md animate-fadeIn">
          <div className="flex">
            <div className="flex-shrink-0">
              <PlusCircle className="h-5 w-5 text-green-600" />
            </div>
            <div className="ml-3">
              <p className="text-sm text-green-800">
                Recipe added successfully! Your culinary creation is now part of our collection.
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="bg-green-50 border border-green-100 rounded-xl p-6">
        <button type="button" onClick={toggleTips} className="flex justify-between items-center w-full text-left">
          <span className="font-medium text-gray-800">Recipe Writing Tips</span>
          {showTips ? (
            <ChevronUp className="h-5 w-5 text-green-600" />
          ) : (
            <ChevronDown className="h-5 w-5 text-green-600" />
          )}
        </button>

        {showTips && (
          <div className="mt-4 text-sm text-gray-700 space-y-3 animate-fadeIn">
            <p>• Be clear and specific with your instructions</p>
            <p>• List ingredients in order of use</p>
            <p>• Include cooking times and temperatures</p>
            <p>• Separate ingredients with commas</p>
            <p>• Add helpful tips for preparation</p>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md p-8 space-y-6">
        <div className="space-y-6">
          <div>
            <label className="block">
              <span className="text-[#2E2E2E] font-medium">Recipe Content</span>
              <textarea
                name="content"
                value={recipe.content}
                onChange={handleChange}
                rows={6}
                className="mt-2 block w-full rounded-md border-[#9E9E9E]/30 shadow-sm focus:border-[#4CAF50] focus:ring focus:ring-[#E8F5E9] focus:ring-opacity-70"
                placeholder="Share your recipe instructions here..."
                required
              />
            </label>
          </div>

          <div>
            <label className="block">
              <span className="text-[#2E2E2E] font-medium">Ingredients</span>
              <textarea
                name="ingredients"
                value={recipe.ingredients}
                onChange={handleChange}
                rows={4}
                className="mt-2 block w-full rounded-md border-[#9E9E9E]/30 shadow-sm focus:border-[#4CAF50] focus:ring focus:ring-[#E8F5E9] focus:ring-opacity-70"
                placeholder="e.g., 2 cups flour, 1 tsp salt, 3 eggs"
                required
              />
              <p className="mt-1 text-sm text-[#9E9E9E]">Separate ingredients with commas</p>
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <label className="block">
              <span className="text-[#2E2E2E] font-medium">Cuisine Type</span>
              <input
                type="text"
                name="cuisine"
                value={recipe.cuisine}
                onChange={handleChange}
                className="mt-2 block w-full rounded-md border-[#9E9E9E]/30 shadow-sm focus:border-[#4CAF50] focus:ring focus:ring-[#E8F5E9] focus:ring-opacity-70"
                placeholder="e.g., Italian, Mexican, Japanese"
              />
            </label>

            <label className="block">
              <span className="text-[#2E2E2E] font-medium">Dietary Tags</span>
              <input
                type="text"
                name="dietaryTag"
                value={recipe.dietaryTag}
                onChange={handleChange}
                className="mt-2 block w-full rounded-md border-[#9E9E9E]/30 shadow-sm focus:border-[#4CAF50] focus:ring focus:ring-[#E8F5E9] focus:ring-opacity-70"
                placeholder="e.g., Vegetarian, Gluten-Free, Keto"
              />
            </label>
          </div>
        </div>

        <div className="pt-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl bg-gradient-to-r from-[#4CAF50] to-[#2E7D32] px-6 py-4 font-medium text-white shadow-md hover:from-[#43A047] hover:to-[#1B5E20] focus:outline-none focus:ring-2 focus:ring-[#4CAF50] focus:ring-opacity-50 transition-all"
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Submitting...
              </span>
            ) : (
              <span className="flex items-center justify-center">
                <PlusCircle className="mr-2 h-5 w-5" />
                Add Recipe
              </span>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}

export default AddRecipeComponent
