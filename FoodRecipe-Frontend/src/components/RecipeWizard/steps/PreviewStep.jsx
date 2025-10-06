import React, { useContext } from 'react';
import { ThemeContext } from '../../../ThemeContext';
import { serializeRecipe } from '../../../utils/recipeUtils';

const PreviewStep = ({ formData, onEdit }) => {
  const { theme } = useContext(ThemeContext);
  const serializedRecipe = serializeRecipe(formData);
  
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-text">Preview Your Recipe</h2>
      <p className="text-secondary">Review your recipe before submitting. Click on any section to edit.</p>
      
      <div className="space-y-6">
        {/* Basic Info Section */}
        <div 
          className="p-4 border border-border rounded-lg bg-card hover:bg-background cursor-pointer transition-colors"
          onClick={() => onEdit(0)}
        >
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-xl font-medium text-text">Basic Information</h3>
            <button className="text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
              </svg>
            </button>
          </div>
          <h4 className="text-lg font-bold text-text">{formData.title}</h4>
          <p className="text-secondary mt-2">{formData.description}</p>
        </div>
        
        {/* Ingredients Section */}
        <div 
          className="p-4 border border-border rounded-lg bg-card hover:bg-background cursor-pointer transition-colors"
          onClick={() => onEdit(1)}
        >
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-xl font-medium text-text">Ingredients</h3>
            <button className="text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
              </svg>
            </button>
          </div>
          <ul className="list-disc list-inside space-y-1">
            {formData.ingredients.map((ing, index) => (
              <li key={index} className="text-text">
                {ing.quantity} {ing.unit} {ing.name}
                {ing.substitutions && <span className="text-secondary"> (substitute: {ing.substitutions})</span>}
              </li>
            ))}
          </ul>
        </div>
        
        {/* Steps Section */}
        <div 
          className="p-4 border border-border rounded-lg bg-card hover:bg-background cursor-pointer transition-colors"
          onClick={() => onEdit(2)}
        >
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-xl font-medium text-text">Cooking Steps</h3>
            <button className="text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
              </svg>
            </button>
          </div>
          <ol className="list-decimal list-inside space-y-2">
            {formData.steps.map((step, index) => (
              <li key={index} className="text-text">{step}</li>
            ))}
          </ol>
        </div>
        
        {/* Categories Section */}
        <div 
          className="p-4 border border-border rounded-lg bg-card hover:bg-background cursor-pointer transition-colors"
          onClick={() => onEdit(3)}
        >
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-xl font-medium text-text">Categories & Tags</h3>
            <button className="text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
              </svg>
            </button>
          </div>
          <div className="space-y-2">
            <div>
              <span className="font-medium text-text">Cuisine:</span> 
              <span className="ml-2 px-2 py-0.5 bg-primary/10 text-primary rounded-full text-sm">{formData.cuisine}</span>
            </div>
            
            {formData.dietaryTags.length > 0 && (
              <div>
                <span className="font-medium text-text">Dietary Tags:</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {formData.dietaryTags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 rounded-full text-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
            
            {formData.categories.length > 0 && (
              <div>
                <span className="font-medium text-text">Categories:</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {formData.categories.map((category) => (
                    <span key={category} className="px-2 py-0.5 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 rounded-full text-sm">
                      {category}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Cooking Info Section */}
        <div 
          className="p-4 border border-border rounded-lg bg-card hover:bg-background cursor-pointer transition-colors"
          onClick={() => onEdit(4)}
        >
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-xl font-medium text-text">Cooking Information</h3>
            <button className="text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
              </svg>
            </button>
          </div>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary mr-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
              </svg>
              <span className="text-text">{formData.cookingTime} minutes</span>
            </div>
            <div className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary mr-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
              </svg>
              <span className="text-text">Difficulty: {formData.difficulty}</span>
            </div>
          </div>
        </div>
        
        {/* Nutrition Section */}
        <div 
          className="p-4 border border-border rounded-lg bg-card hover:bg-background cursor-pointer transition-colors"
          onClick={() => onEdit(5)}
        >
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-xl font-medium text-text">Nutrition Information</h3>
            <button className="text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
              </svg>
            </button>
          </div>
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
      </div>
      
      <div className="mt-6 p-4 bg-primary/10 border border-primary/30 rounded-lg">
        <h3 className="text-lg font-medium text-text">Serialized Recipe Format</h3>
        <p className="text-secondary mb-2">This is how your recipe will be stored in the database:</p>
        <pre className="bg-background p-3 rounded-md text-sm text-text overflow-auto max-h-60">
          {serializedRecipe}
        </pre>
      </div>
    </div>
  );
};

export default PreviewStep;