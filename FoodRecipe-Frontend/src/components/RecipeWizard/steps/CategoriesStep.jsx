import React, { useContext } from 'react';
import { ThemeContext } from '../../../ThemeContext';
import { getAvailableCuisines, getAvailableDietaryTags, getAvailableCategories } from '../../../utils/recipeUtils';

const CategoriesStep = ({ formData, onChange, errors }) => {
  const { theme } = useContext(ThemeContext);
  
  const cuisines = getAvailableCuisines();
  const dietaryTags = getAvailableDietaryTags();
  const categories = getAvailableCategories();
  
  // Handle cuisine change
  const handleCuisineChange = (e) => {
    onChange('cuisine', e.target.value);
  };
  
  // Handle dietary tag selection
  const handleDietaryTagChange = (tag) => {
    const currentTags = [...formData.dietaryTags];
    if (currentTags.includes(tag)) {
      onChange('dietaryTags', currentTags.filter(t => t !== tag));
    } else {
      onChange('dietaryTags', [...currentTags, tag]);
    }
  };
  
  // Handle category selection
  const handleCategoryChange = (category) => {
    const currentCategories = [...formData.categories];
    if (currentCategories.includes(category)) {
      onChange('categories', currentCategories.filter(c => c !== category));
    } else {
      onChange('categories', [...currentCategories, category]);
    }
  };
  
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-text">Categories & Tags</h2>
      <p className="text-secondary">Categorize your recipe to help users find it more easily.</p>
      
      <div className="space-y-6">
        {/* Cuisine Selection */}
        <div>
          <label htmlFor="cuisine" className="block text-sm font-medium text-text mb-1">
            Cuisine <span className="text-red-500">*</span>
          </label>
          <select
            id="cuisine"
            value={formData.cuisine}
            onChange={handleCuisineChange}
            className={`w-full px-3 py-2 rounded-lg border ${
              errors.cuisine ? 'border-red-500' : 'border-border'
            } bg-card text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent`}
          >
            <option value="">Select a cuisine</option>
            {cuisines.map((cuisine) => (
              <option key={cuisine} value={cuisine}>
                {cuisine}
              </option>
            ))}
          </select>
          {errors.cuisine && (
            <p className="mt-1 text-sm text-red-500">{errors.cuisine}</p>
          )}
        </div>
        
        {/* Dietary Tags */}
        <div>
          <label className="block text-sm font-medium text-text mb-2">
            Dietary Tags
          </label>
          <div className="flex flex-wrap gap-2">
            {dietaryTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => handleDietaryTagChange(tag)}
                className={`px-3 py-1 rounded-full text-sm ${
                  formData.dietaryTags.includes(tag)
                    ? 'bg-primary text-white'
                    : 'bg-background text-text border border-border hover:bg-primary/10'
                } transition-colors`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
        
        {/* Categories */}
        <div>
          <label className="block text-sm font-medium text-text mb-2">
            Categories
          </label>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                className={`px-3 py-1 rounded-full text-sm ${
                  formData.categories.includes(category)
                    ? 'bg-primary text-white'
                    : 'bg-background text-text border border-border hover:bg-primary/10'
                } transition-colors`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>
      
      <div className="bg-primary/10 border border-primary/30 rounded-lg p-4 mt-6">
        <h3 className="text-lg font-medium text-text">Tips:</h3>
        <ul className="list-disc list-inside text-secondary space-y-1 mt-2">
          <li>Select the cuisine that best represents your recipe's origin</li>
          <li>Choose dietary tags that accurately reflect dietary restrictions</li>
          <li>Add categories to help users find your recipe by meal type or occasion</li>
        </ul>
      </div>
    </div>
  );
};

export default CategoriesStep;