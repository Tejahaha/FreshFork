import React, { useContext } from 'react';
import { ThemeContext } from '../../../ThemeContext';

const NutritionStep = ({ formData, onChange }) => {
  const { theme } = useContext(ThemeContext);
  
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-text">Nutritional Information</h2>
      <p className="text-secondary">Provide nutritional details for your recipe (per serving).</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Calories */}
        <div>
          <label htmlFor="calories" className="block text-sm font-medium text-text mb-1">
            Calories (kcal)
          </label>
          <input
            type="number"
            id="calories"
            value={formData.calories}
            onChange={(e) => onChange('calories', parseInt(e.target.value, 10) || 0)}
            min="0"
            className="w-full px-3 py-2 rounded-lg border border-border bg-card text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
        
        {/* Protein */}
        <div>
          <label htmlFor="protein" className="block text-sm font-medium text-text mb-1">
            Protein (g)
          </label>
          <input
            type="number"
            id="protein"
            value={formData.protein}
            onChange={(e) => onChange('protein', parseInt(e.target.value, 10) || 0)}
            min="0"
            className="w-full px-3 py-2 rounded-lg border border-border bg-card text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
        
        {/* Fat */}
        <div>
          <label htmlFor="fat" className="block text-sm font-medium text-text mb-1">
            Fat (g)
          </label>
          <input
            type="number"
            id="fat"
            value={formData.fat}
            onChange={(e) => onChange('fat', parseInt(e.target.value, 10) || 0)}
            min="0"
            className="w-full px-3 py-2 rounded-lg border border-border bg-card text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
        
        {/* Carbs */}
        <div>
          <label htmlFor="carbs" className="block text-sm font-medium text-text mb-1">
            Carbohydrates (g)
          </label>
          <input
            type="number"
            id="carbs"
            value={formData.carbs}
            onChange={(e) => onChange('carbs', parseInt(e.target.value, 10) || 0)}
            min="0"
            className="w-full px-3 py-2 rounded-lg border border-border bg-card text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
      </div>
      
      {/* Nutrition Summary */}
      <div className="mt-6 p-4 bg-card border border-border rounded-lg">
        <h3 className="text-lg font-medium text-text mb-2">Nutrition Summary</h3>
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center">
            <span className="w-3 h-3 rounded-full bg-primary mr-2"></span>
            <span className="text-text">{formData.calories} kcal</span>
          </div>
          <div className="flex items-center">
            <span className="w-3 h-3 rounded-full bg-blue-500 mr-2"></span>
            <span className="text-text">{formData.protein}g protein</span>
          </div>
          <div className="flex items-center">
            <span className="w-3 h-3 rounded-full bg-yellow-500 mr-2"></span>
            <span className="text-text">{formData.fat}g fat</span>
          </div>
          <div className="flex items-center">
            <span className="w-3 h-3 rounded-full bg-green-500 mr-2"></span>
            <span className="text-text">{formData.carbs}g carbs</span>
          </div>
        </div>
      </div>
      
      <div className="bg-primary/10 border border-primary/30 rounded-lg p-4 mt-6">
        <h3 className="text-lg font-medium text-text">Tips:</h3>
        <ul className="list-disc list-inside text-secondary space-y-1 mt-2">
          <li>Provide values per serving</li>
          <li>Use nutrition calculators or food databases for accurate values</li>
          <li>Round to the nearest whole number</li>
          <li>If you don't know exact values, you can leave them at 0</li>
        </ul>
      </div>
    </div>
  );
};

export default NutritionStep;