// RecipeDetail.jsx
import React, { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { ThemeContext } from '../../ThemeContext';
import { parseRecipe } from '../../utils/recipeUtils';

const RecipeDetail = () => {
  const { id } = useParams();
  const { theme } = useContext(ThemeContext);
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedSections, setExpandedSections] = useState({
    ingredients: true,
    steps: true,
    nutrition: false,
    tags: false
  });

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const response = await fetch(`http://localhost:8080/api/recipes/${id}`);
        if (!response.ok) {
          throw new Error('Recipe not found');
        }
        const data = await response.json();
        
        // Parse the content string into structured data
        const parsedRecipe = parseRecipe(data.content);
        
        // Combine API data with parsed content
        setRecipe({
          ...data,
          ...parsedRecipe
        });
        setLoading(false);
      } catch (error) {
        setError(error.message);
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id]);

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
        <strong className="font-bold">Error!</strong>
        <span className="block sm:inline"> {error}</span>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded relative" role="alert">
        <strong className="font-bold">No recipe found!</strong>
        <span className="block sm:inline"> The requested recipe could not be found.</span>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 bg-card text-text rounded-xl shadow-lg">
      {/* Recipe Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text">{recipe.title}</h1>
        <p className="text-secondary mt-2">{recipe.description}</p>
        
        {/* Recipe Meta Info */}
        <div className="flex flex-wrap gap-4 mt-4">
          <div className="flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary mr-1" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
            </svg>
            <span className="text-text">{recipe.cookingTime} minutes</span>
          </div>
          <div className="flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary mr-1" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
            </svg>
            <span className="text-text">Difficulty: {recipe.difficulty}</span>
          </div>
          <div className="flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary mr-1" viewBox="0 0 20 20" fill="currentColor">
              <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
            </svg>
            <span className="text-text">Cuisine: {recipe.cuisine}</span>
          </div>
        </div>
        
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-4">
          {recipe.dietaryTags && recipe.dietaryTags.map((tag) => (
            <span key={tag} className="px-2 py-0.5 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 rounded-full text-sm">
              {tag}
            </span>
          ))}
          {recipe.categories && recipe.categories.map((category) => (
            <span key={category} className="px-2 py-0.5 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 rounded-full text-sm">
              {category}
            </span>
          ))}
        </div>
      </div>
      
      {/* Nutrition Summary */}
      <div className="mb-8 p-4 bg-background rounded-lg">
        <h2 className="text-xl font-semibold text-text mb-2">Nutrition (per serving)</h2>
        <div className="flex flex-wrap gap-6">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
              <span className="text-lg font-bold text-primary">{recipe.calories}</span>
            </div>
            <span className="mt-1 text-sm text-secondary">kcal</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
              <span className="text-lg font-bold text-blue-600 dark:text-blue-300">{recipe.protein}g</span>
            </div>
            <span className="mt-1 text-sm text-secondary">Protein</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-yellow-100 dark:bg-yellow-900 flex items-center justify-center">
              <span className="text-lg font-bold text-yellow-600 dark:text-yellow-300">{recipe.fat}g</span>
            </div>
            <span className="mt-1 text-sm text-secondary">Fat</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center">
              <span className="text-lg font-bold text-green-600 dark:text-green-300">{recipe.carbs}g</span>
            </div>
            <span className="mt-1 text-sm text-secondary">Carbs</span>
          </div>
        </div>
      </div>
      
      {/* Collapsible Sections */}
      <div className="space-y-4">
        {/* Ingredients Section */}
        <div className="border border-border rounded-lg overflow-hidden">
          <button 
            className="w-full px-4 py-3 bg-background text-text flex justify-between items-center"
            onClick={() => toggleSection('ingredients')}
          >
            <h2 className="text-xl font-semibold">Ingredients</h2>
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className={`h-5 w-5 transition-transform ${expandedSections.ingredients ? 'transform rotate-180' : ''}`} 
              viewBox="0 0 20 20" 
              fill="currentColor"
            >
              <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
          
          {expandedSections.ingredients && (
            <div className="p-4 bg-card">
              <ul className="space-y-2">
                {recipe.ingredients && recipe.ingredients.map((ing, index) => (
                  <li key={index} className="flex items-start">
                    <span className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs mr-2 mt-0.5">
                      {index + 1}
                    </span>
                    <div>
                      <span className="text-text">{ing.quantity} {ing.unit} {ing.name}</span>
                      {ing.substitutions && (
                        <span className="text-secondary text-sm block ml-2">
                          Substitute: {ing.substitutions}
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        
        {/* Steps Section */}
        <div className="border border-border rounded-lg overflow-hidden">
          <button 
            className="w-full px-4 py-3 bg-background text-text flex justify-between items-center"
            onClick={() => toggleSection('steps')}
          >
            <h2 className="text-xl font-semibold">Cooking Steps</h2>
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className={`h-5 w-5 transition-transform ${expandedSections.steps ? 'transform rotate-180' : ''}`} 
              viewBox="0 0 20 20" 
              fill="currentColor"
            >
              <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
          
          {expandedSections.steps && (
            <div className="p-4 bg-card">
              <ol className="space-y-4">
                {recipe.steps && recipe.steps.map((step, index) => (
                  <li key={index} className="flex">
                    <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-medium mr-3 mt-0.5 flex-shrink-0">
                      {index + 1}
                    </div>
                    <p className="text-text">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
        
        {/* Nutrition Details Section */}
        <div className="border border-border rounded-lg overflow-hidden">
          <button 
            className="w-full px-4 py-3 bg-background text-text flex justify-between items-center"
            onClick={() => toggleSection('nutrition')}
          >
            <h2 className="text-xl font-semibold">Nutrition Details</h2>
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className={`h-5 w-5 transition-transform ${expandedSections.nutrition ? 'transform rotate-180' : ''}`} 
              viewBox="0 0 20 20" 
              fill="currentColor"
            >
              <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
          
          {expandedSections.nutrition && (
            <div className="p-4 bg-card">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-background rounded-lg">
                  <div className="text-secondary text-sm">Calories</div>
                  <div className="text-xl font-semibold text-text">{recipe.calories} kcal</div>
                </div>
                <div className="p-3 bg-background rounded-lg">
                  <div className="text-secondary text-sm">Protein</div>
                  <div className="text-xl font-semibold text-text">{recipe.protein}g</div>
                </div>
                <div className="p-3 bg-background rounded-lg">
                  <div className="text-secondary text-sm">Fat</div>
                  <div className="text-xl font-semibold text-text">{recipe.fat}g</div>
                </div>
                <div className="p-3 bg-background rounded-lg">
                  <div className="text-secondary text-sm">Carbohydrates</div>
                  <div className="text-xl font-semibold text-text">{recipe.carbs}g</div>
                </div>
              </div>
            </div>
          )}
        </div>
        
        {/* Tags & Categories Section */}
        <div className="border border-border rounded-lg overflow-hidden">
          <button 
            className="w-full px-4 py-3 bg-background text-text flex justify-between items-center"
            onClick={() => toggleSection('tags')}
          >
            <h2 className="text-xl font-semibold">Tags & Categories</h2>
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className={`h-5 w-5 transition-transform ${expandedSections.tags ? 'transform rotate-180' : ''}`} 
              viewBox="0 0 20 20" 
              fill="currentColor"
            >
              <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
          
          {expandedSections.tags && (
            <div className="p-4 bg-card">
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-text mb-2">Cuisine</h3>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-primary/10 text-primary rounded-full">
                      {recipe.cuisine}
                    </span>
                  </div>
                </div>
                
                {recipe.dietaryTags && recipe.dietaryTags.length > 0 && (
                  <div>
                    <h3 className="font-medium text-text mb-2">Dietary Tags</h3>
                    <div className="flex flex-wrap gap-2">
                      {recipe.dietaryTags.map((tag) => (
                        <span key={tag} className="px-3 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                
                {recipe.categories && recipe.categories.length > 0 && (
                  <div>
                    <h3 className="font-medium text-text mb-2">Categories</h3>
                    <div className="flex flex-wrap gap-2">
                      {recipe.categories.map((category) => (
                        <span key={category} className="px-3 py-1 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 rounded-full">
                          {category}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;