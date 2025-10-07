import axios from "axios";

/**
 * Fetches recipes from the backend API.
 * @param {Object} params - Query parameters for filtering recipes.
 * @returns {Promise<Array>} - A promise that resolves to an array of recipes.
 */
export const fetchRecipes = async (params = {}) => {
  try {
    const response = await axios.get("http://localhost:8080/api/recipes/search", {
      params,
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching recipes:", error);
    throw new Error("Failed to fetch recipes. Please try again later.");
  }
};