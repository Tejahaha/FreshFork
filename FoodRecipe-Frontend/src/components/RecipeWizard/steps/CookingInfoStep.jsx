import React, { useContext } from 'react';
import { ThemeContext } from '../../../ThemeContext';
import { getDifficultyLevels } from '../../../utils/recipeUtils';

const CookingInfoStep = ({ formData, onChange, errors }) => {
  const { theme } = useContext(ThemeContext);
  const difficultyLevels = getDifficultyLevels();
  
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-text">Cooking Information</h2>
      <p className="text-secondary">Provide details about cooking time and difficulty level.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Cooking Time */}
        <div>
          <label htmlFor="cookingTime" className="block text-sm font-medium text-text mb-1">
            Cooking Time (minutes) <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            id="cookingTime"
            value={formData.cookingTime}
            onChange={(e) => onChange('cookingTime', parseInt(e.target.value, 10) || 0)}
            min="1"
            className={`w-full px-3 py-2 rounded-lg border ${
              errors.cookingTime ? 'border-red-500' : 'border-border'
            } bg-card text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent`}
          />
          {errors.cookingTime && (
            <p className="mt-1 text-sm text-red-500">{errors.cookingTime}</p>
          )}
        </div>
        
        {/* Difficulty Level */}
        <div>
          <label className="block text-sm font-medium text-text mb-1">
            Difficulty Level <span className="text-red-500">*</span>
          </label>
          <div className="flex space-x-4">
            {difficultyLevels.map((level) => (
              <label key={level} className="flex items-center">
                <input
                  type="radio"
                  name="difficulty"
                  value={level}
                  checked={formData.difficulty === level}
                  onChange={() => onChange('difficulty', level)}
                  className="h-4 w-4 text-primary border-border focus:ring-primary"
                />
                <span className="ml-2 text-text">{level}</span>
              </label>
            ))}
          </div>
          {errors.difficulty && (
            <p className="mt-1 text-sm text-red-500">{errors.difficulty}</p>
          )}
        </div>
      </div>
      
      <div className="bg-primary/10 border border-primary/30 rounded-lg p-4 mt-6">
        <h3 className="text-lg font-medium text-text">Difficulty Level Guide:</h3>
        <ul className="list-disc list-inside text-secondary space-y-1 mt-2">
          <li><strong>Easy:</strong> Few ingredients, simple techniques, minimal preparation</li>
          <li><strong>Medium:</strong> More ingredients, some specialized techniques, moderate preparation</li>
          <li><strong>Hard:</strong> Complex techniques, many steps, longer preparation time</li>
        </ul>
      </div>
      
      <div className="bg-primary/10 border border-primary/30 rounded-lg p-4 mt-4">
        <h3 className="text-lg font-medium text-text">Cooking Time Tips:</h3>
        <ul className="list-disc list-inside text-secondary space-y-1 mt-2">
          <li>Include both preparation and cooking time</li>
          <li>Round to the nearest 5 minutes</li>
          <li>Consider all steps, including resting or cooling time</li>
        </ul>
      </div>
    </div>
  );
};

export default CookingInfoStep;