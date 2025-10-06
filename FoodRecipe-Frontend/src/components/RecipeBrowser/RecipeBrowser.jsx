import React, { useState, useEffect, useContext } from 'react';
import { ThemeContext } from '../../ThemeContext';
import RecipeFilters from '../RecipeFilters/RecipeFilters';
import RecipeCard from '../RecipeCard/RecipeCard';
import { parseRecipe } from '../../utils/recipeUtils';

// RecipeBrowser component
const RecipeBrowser = () => {
  const { theme } = useContext(ThemeContext);
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeFilters, setActiveFilters] = useState({});

  useEffect(() => {
    fetchRecipes();
  }, [activeFilters]);

  const fetchRecipes = async () => {
    setLoading(true);
    try {
      let url = 'http://localhost:8080/api/recipes';
      
      // Check if we have active filters
      if (Object.keys(activeFilters).length > 0 && 
          (activeFilters.title || 
           activeFilters.ingredients || 
           activeFilters.cuisine || 
           activeFilters.dietaryTags?.length || 
           activeFilters.maxTime || 
           activeFilters.difficulty)) {
        
        // Use the advanced filter endpoint
        url = 'http://localhost:8080/api/recipes/search/filters';
        
        // Build query params
        const params = new URLSearchParams();
        if (activeFilters.title) params.append('title', activeFilters.title);
        if (activeFilters.ingredients) params.append('ingredients', activeFilters.ingredients);
        if (activeFilters.cuisine) params.append('cuisine', activeFilters.cuisine);
        if (activeFilters.maxTime) params.append('maxTime', activeFilters.maxTime);
        if (activeFilters.difficulty) params.append('difficulty', activeFilters.difficulty);
        if (activeFilters.dietaryTags?.length) {
          activeFilters.dietaryTags.forEach(tag => {
            params.append('dietaryTags', tag);
          });
        }
        
        url = `${url}?${params.toString()}`;
      }
      
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('Failed to fetch recipes');
      }
      
      const data = await response.json();
      
      // Process each recipe to parse the content string
      const processedRecipes = data.map(recipe => {
        const parsedData = parseRecipe(recipe.content);
        return {
          ...recipe,
          ...parsedData
        };
      });
      
      setRecipes(processedRecipes);
    } catch (error) {
      console.error('Error fetching recipes:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (filters) => {
    setActiveFilters(filters);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-text mb-6">Recipe Collection</h1>
      
      {/* Filters Section */}
      <RecipeFilters onFilterChange={handleFilterChange} />
      
      {/* Loading State */}
      {loading && (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      )}
      
      {/* Error State */}
      {error && !loading && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
          <strong className="font-bold">Error!</strong>
          <span className="block sm:inline"> {error}</span>
        </div>
      )}
      
      {/* Empty State */}
      {!loading && !error && recipes.length === 0 && (
        <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-8 rounded-lg text-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto mb-4 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <h3 className="text-lg font-semibold mb-2">No recipes found</h3>
          <p>Try adjusting your filters or add some new recipes.</p>
        </div>
      )}
      
      {/* Recipe Grid */}
      {!loading && !error && recipes.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {recipes.map(recipe => (
            <div key={recipe.id} className="h-full">
              <RecipeCard recipe={recipe} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecipeBrowser;