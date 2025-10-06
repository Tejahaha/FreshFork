// RecipeCard.jsx
import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ThemeContext } from '../../ThemeContext';

const RecipeCard = ({ recipe }) => {
  const { theme } = useContext(ThemeContext);
  
  // Extract top 3 ingredients for display
  const topIngredients = recipe.ingredients?.slice(0, 3).map(ing => ing.name) || [];
  
  return (
    <Link to={`/recipe/${recipe.id}`} className="block">
      <div className="h-full bg-card rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden flex flex-col">
        {/* Optional Image Placeholder */}
        <div className="h-40 bg-gradient-to-r from-primary/30 to-primary/10 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-primary/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </div>
        
        <div className="p-4 flex-grow flex flex-col">
          {/* Title and Description */}
          <h3 className="text-lg font-semibold text-text mb-1 line-clamp-1">{recipe.title}</h3>
          <p className="text-secondary text-sm mb-3 line-clamp-2">{recipe.description}</p>
          
          {/* Top Ingredients */}
          {topIngredients.length > 0 && (
            <div className="mb-3">
              <h4 className="text-xs uppercase tracking-wider text-secondary mb-1">Key Ingredients</h4>
              <div className="flex flex-wrap gap-1">
                {topIngredients.map((ingredient, index) => (
                  <span key={index} className="text-xs px-2 py-0.5 bg-background rounded-full text-text">
                    {ingredient}
                  </span>
                ))}
              </div>
            </div>
          )}
          
          {/* Cuisine & Tags */}
          <div className="flex flex-wrap gap-1 mb-3">
            {recipe.cuisine && (
              <span className="text-xs px-2 py-0.5 bg-primary/10 text-primary rounded-full">
                {recipe.cuisine}
              </span>
            )}
            {recipe.dietaryTags && recipe.dietaryTags.slice(0, 2).map((tag) => (
              <span key={tag} className="text-xs px-2 py-0.5 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 rounded-full">
                {tag}
              </span>
            ))}
          </div>
          
          {/* Meta Info */}
          <div className="mt-auto pt-2 border-t border-border flex justify-between items-center">
            <div className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary mr-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
              </svg>
              <span className="text-xs text-secondary">{recipe.cookingTime} min</span>
            </div>
            <div className="flex items-center">
              <span className="text-xs text-secondary">{recipe.difficulty}</span>
            </div>
          </div>
          
          {/* Nutrition Mini Box */}
          {(recipe.calories || recipe.protein || recipe.fat || recipe.carbs) && (
            <div className="mt-2 p-2 bg-background rounded-lg text-xs">
              <div className="flex justify-between">
                {recipe.calories && (
                  <span className="text-secondary">{recipe.calories} kcal</span>
                )}
                <div className="flex gap-2">
                  {recipe.protein && (
                    <span className="text-blue-600 dark:text-blue-400">{recipe.protein}g P</span>
                  )}
                  {recipe.fat && (
                    <span className="text-yellow-600 dark:text-yellow-400">{recipe.fat}g F</span>
                  )}
                  {recipe.carbs && (
                    <span className="text-green-600 dark:text-green-400">{recipe.carbs}g C</span>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};

export default RecipeCard;