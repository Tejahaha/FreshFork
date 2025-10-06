// RecipeFilters.jsx
import React, { useState, useEffect, useContext } from 'react';
import { ThemeContext } from '../../ThemeContext';
import { getCuisines, getDietaryTags, getDifficulties } from '../../utils/recipeUtils';

const RecipeFilters = ({ onFilterChange }) => {
  const { theme } = useContext(ThemeContext);
  const [filters, setFilters] = useState({
    title: '',
    ingredients: '',
    cuisine: '',
    dietaryTags: [],
    maxTime: '',
    difficulty: ''
  });
  
  const [availableCuisines, setAvailableCuisines] = useState([]);
  const [availableDietaryTags, setAvailableDietaryTags] = useState([]);
  const [availableDifficulties, setAvailableDifficulties] = useState([]);
  const [isExpanded, setIsExpanded] = useState(false);
  
  useEffect(() => {
    // Fetch filter options
    const fetchFilterOptions = async () => {
      try {
        const cuisines = await getCuisines('http://localhost:8080/api/recipes/cuisines');
        const dietaryTags = await getDietaryTags();
        const difficulties = await getDifficulties();
        
        setAvailableCuisines(cuisines);
        setAvailableDietaryTags(dietaryTags);
        setAvailableDifficulties(difficulties);
      } catch (error) {
        console.error('Error fetching filter options:', error);
      }
    };
    
    fetchFilterOptions();
  }, []);
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleDietaryTagChange = (tag) => {
    setFilters(prev => {
      const updatedTags = prev.dietaryTags.includes(tag)
        ? prev.dietaryTags.filter(t => t !== tag)
        : [...prev.dietaryTags, tag];
      
      return {
        ...prev,
        dietaryTags: updatedTags
      };
    });
  };
  
  const handleFilterSubmit = (e) => {
    e.preventDefault();
    onFilterChange(filters);
  };
  
  const clearFilters = () => {
    const emptyFilters = {
      title: '',
      ingredients: '',
      cuisine: '',
      dietaryTags: [],
      maxTime: '',
      difficulty: ''
    };
    
    setFilters(emptyFilters);
    onFilterChange(emptyFilters);
  };
  
  return (
    <div className="bg-card rounded-xl shadow-md p-4 mb-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-text">Recipe Filters</h2>
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-primary hover:text-primary/80 flex items-center"
        >
          {isExpanded ? 'Hide Filters' : 'Show Filters'}
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className={`h-5 w-5 ml-1 transition-transform ${isExpanded ? 'transform rotate-180' : ''}`} 
            viewBox="0 0 20 20" 
            fill="currentColor"
          >
            <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
      
      {/* Basic Search - Always Visible */}
      <form onSubmit={handleFilterSubmit}>
        <div className="flex flex-col md:flex-row gap-2 mb-4">
          <div className="flex-grow">
            <input
              type="text"
              name="title"
              value={filters.title}
              onChange={handleInputChange}
              placeholder="Search by recipe title..."
              className="w-full px-3 py-2 border border-border rounded-lg bg-background text-text focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
          <button 
            type="submit"
            className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
          >
            Search
          </button>
        </div>
        
        {/* Advanced Filters - Collapsible */}
        {isExpanded && (
          <div className="space-y-4 pt-2 border-t border-border">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Ingredients */}
              <div>
                <label htmlFor="ingredients" className="block text-sm font-medium text-secondary mb-1">
                  Ingredients
                </label>
                <input
                  type="text"
                  id="ingredients"
                  name="ingredients"
                  value={filters.ingredients}
                  onChange={handleInputChange}
                  placeholder="e.g. tomato, garlic, olive oil"
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background text-text focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
              
              {/* Cuisine */}
              <div>
                <label htmlFor="cuisine" className="block text-sm font-medium text-secondary mb-1">
                  Cuisine
                </label>
                <select
                  id="cuisine"
                  name="cuisine"
                  value={filters.cuisine}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background text-text focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <option value="">All Cuisines</option>
                  {availableCuisines.map(cuisine => (
                    <option key={cuisine} value={cuisine}>{cuisine}</option>
                  ))}
                </select>
              </div>
              
              {/* Cooking Time */}
              <div>
                <label htmlFor="maxTime" className="block text-sm font-medium text-secondary mb-1">
                  Max Cooking Time (minutes)
                </label>
                <input
                  type="number"
                  id="maxTime"
                  name="maxTime"
                  value={filters.maxTime}
                  onChange={handleInputChange}
                  min="0"
                  placeholder="e.g. 30"
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background text-text focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
              
              {/* Difficulty */}
              <div>
                <label htmlFor="difficulty" className="block text-sm font-medium text-secondary mb-1">
                  Difficulty
                </label>
                <select
                  id="difficulty"
                  name="difficulty"
                  value={filters.difficulty}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background text-text focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <option value="">Any Difficulty</option>
                  {availableDifficulties.map(difficulty => (
                    <option key={difficulty} value={difficulty}>{difficulty}</option>
                  ))}
                </select>
              </div>
            </div>
            
            {/* Dietary Tags */}
            <div>
              <label className="block text-sm font-medium text-secondary mb-2">
                Dietary Tags
              </label>
              <div className="flex flex-wrap gap-2">
                {availableDietaryTags.map(tag => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => handleDietaryTagChange(tag)}
                    className={`px-3 py-1 rounded-full text-sm ${
                      filters.dietaryTags.includes(tag)
                        ? 'bg-primary text-white'
                        : 'bg-background text-text hover:bg-background/80'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Filter Actions */}
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={clearFilters}
                className="px-4 py-2 text-secondary hover:text-text transition-colors mr-2"
              >
                Clear All
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
              >
                Apply Filters
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default RecipeFilters;