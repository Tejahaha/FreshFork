import React, { useContext } from 'react';
import { ThemeContext } from '../../../ThemeContext';

const IngredientsStep = ({ ingredients, onChange, errors }) => {
  const { theme } = useContext(ThemeContext);
  
  // Add a new empty ingredient
  const handleAddIngredient = () => {
    onChange([...ingredients, { name: '', quantity: '', unit: '', substitutions: '' }]);
  };
  
  // Remove an ingredient at specific index
  const handleRemoveIngredient = (index) => {
    const newIngredients = [...ingredients];
    newIngredients.splice(index, 1);
    onChange(newIngredients);
  };
  
  // Update a specific ingredient field
  const handleIngredientChange = (index, field, value) => {
    const newIngredients = [...ingredients];
    newIngredients[index] = {
      ...newIngredients[index],
      [field]: value
    };
    onChange(newIngredients);
  };
  
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-text">Recipe Ingredients</h2>
      <p className="text-secondary">List all ingredients needed for your recipe, including optional substitutions.</p>
      
      {errors.ingredients && (
        <p className="text-sm text-red-500 mt-1">{errors.ingredients}</p>
      )}
      
      <div className="space-y-4">
        {ingredients.map((ingredient, index) => (
          <div key={index} className="p-4 border border-border rounded-lg bg-card">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-medium text-text">Ingredient #{index + 1}</h3>
              {ingredients.length > 1 && (
                <button
                  type="button"
                  onClick={() => handleRemoveIngredient(index)}
                  className="text-red-500 hover:text-red-700 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                </button>
              )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor={`ingredient-name-${index}`} className="block text-sm font-medium text-text mb-1">
                  Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id={`ingredient-name-${index}`}
                  value={ingredient.name}
                  onChange={(e) => handleIngredientChange(index, 'name', e.target.value)}
                  placeholder="e.g., Spinach"
                  className={`w-full px-3 py-2 rounded-lg border ${
                    errors.ingredientItems?.[index]?.name ? 'border-red-500' : 'border-border'
                  } bg-card text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent`}
                />
                {errors.ingredientItems?.[index]?.name && (
                  <p className="text-sm text-red-500 mt-1">{errors.ingredientItems[index].name}</p>
                )}
              </div>
              
              <div>
                <label htmlFor={`ingredient-quantity-${index}`} className="block text-sm font-medium text-text mb-1">
                  Quantity
                </label>
                <input
                  type="text"
                  id={`ingredient-quantity-${index}`}
                  value={ingredient.quantity}
                  onChange={(e) => handleIngredientChange(index, 'quantity', e.target.value)}
                  placeholder="e.g., 2"
                  className="w-full px-3 py-2 rounded-lg border border-border bg-card text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              
              <div>
                <label htmlFor={`ingredient-unit-${index}`} className="block text-sm font-medium text-text mb-1">
                  Unit
                </label>
                <input
                  type="text"
                  id={`ingredient-unit-${index}`}
                  value={ingredient.unit}
                  onChange={(e) => handleIngredientChange(index, 'unit', e.target.value)}
                  placeholder="e.g., cups"
                  className="w-full px-3 py-2 rounded-lg border border-border bg-card text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              
              <div>
                <label htmlFor={`ingredient-substitutions-${index}`} className="block text-sm font-medium text-text mb-1">
                  Substitutions (optional)
                </label>
                <input
                  type="text"
                  id={`ingredient-substitutions-${index}`}
                  value={ingredient.substitutions}
                  onChange={(e) => handleIngredientChange(index, 'substitutions', e.target.value)}
                  placeholder="e.g., kale"
                  className="w-full px-3 py-2 rounded-lg border border-border bg-card text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>
          </div>
        ))}
        
        <button
          type="button"
          onClick={handleAddIngredient}
          className="w-full py-2 border-2 border-dashed border-border rounded-lg text-secondary hover:bg-background transition-colors flex items-center justify-center"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          Add Another Ingredient
        </button>
      </div>
      
      <div className="bg-primary/10 border border-primary/30 rounded-lg p-4 mt-6">
        <h3 className="text-lg font-medium text-text">Tips:</h3>
        <ul className="list-disc list-inside text-secondary space-y-1 mt-2">
          <li>Be specific with quantities and units (e.g., "2 cups" instead of "2")</li>
          <li>List ingredients in the order they'll be used</li>
          <li>Include substitutions for hard-to-find or allergen ingredients</li>
        </ul>
      </div>
    </div>
  );
};

export default IngredientsStep;