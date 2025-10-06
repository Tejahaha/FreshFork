import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { ThemeContext } from '../../ThemeContext';
import { serializeRecipe, extractSearchableIngredients, validateRecipeStep } from '../../utils/recipeUtils';

// Step components
import BasicInfoStep from './steps/BasicInfoStep';
import IngredientsStep from './steps/IngredientsStep';
import StepsStep from './steps/StepsStep';
import CategoriesStep from './steps/CategoriesStep';
import CookingInfoStep from './steps/CookingInfoStep';
import NutritionStep from './steps/NutritionStep';
import PreviewStep from './steps/PreviewStep';

const RecipeWizard = () => {
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();
  
  // Steps configuration
  const steps = [
    { id: 'basicInfo', label: 'Basic Info' },
    { id: 'ingredients', label: 'Ingredients' },
    { id: 'steps', label: 'Cooking Steps' },
    { id: 'categories', label: 'Categories & Tags' },
    { id: 'cookingInfo', label: 'Cooking Info' },
    { id: 'nutrition', label: 'Nutrition' },
    { id: 'preview', label: 'Preview & Submit' }
  ];
  
  // State for current step and form data
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    ingredients: [{ name: '', quantity: '', unit: '', substitutions: '' }],
    steps: [''],
    cuisine: '',
    dietaryTags: [],
    categories: [],
    cookingTime: 30,
    difficulty: 'Medium',
    calories: 0,
    protein: 0,
    fat: 0,
    carbs: 0
  });
  
  // State for validation errors
  const [errors, setErrors] = useState({});
  // State for submission status
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  
  // Get current step ID
  const currentStep = steps[currentStepIndex].id;
  
  // Handle form field changes
  const handleChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear errors for the changed field
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };
  
  // Validate current step
  const validateCurrentStep = () => {
    const { isValid, errors: validationErrors } = validateRecipeStep(formData, currentStep);
    setErrors(validationErrors);
    return isValid;
  };
  
  // Handle next step navigation
  const handleNext = () => {
    if (validateCurrentStep()) {
      setCurrentStepIndex(prev => Math.min(prev + 1, steps.length - 1));
    }
  };
  
  // Handle back step navigation
  const handleBack = () => {
    setCurrentStepIndex(prev => Math.max(prev - 1, 0));
  };
  
  // Handle form submission
  const handleSubmit = async () => {
    if (validateCurrentStep()) {
      setIsSubmitting(true);
      setSubmitError(null);
      
      try {
        // Serialize recipe data to content format
        const content = serializeRecipe(formData);
        // Extract searchable ingredients
        const ingredients = extractSearchableIngredients(formData.ingredients);
        
        // Prepare full data for API so that all columns are populated
        const recipeData = {
          title: formData.title,
          description: formData.description,
          content,
          ingredients,
          steps: formData.steps,
          cuisine: formData.cuisine,
          dietaryTags: formData.dietaryTags,
          categories: formData.categories,
          cookingTime: formData.cookingTime,
          difficulty: formData.difficulty,
          calories: parseInt(formData.calories, 10) || 0,
          protein: parseInt(formData.protein, 10) || 0,
          fat: parseInt(formData.fat, 10) || 0,
          carbs: parseInt(formData.carbs, 10) || 0
        };
        
        // Send to API
        const token = localStorage.getItem('token');

        const response = await fetch('http://localhost:8080/api/recipes', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,  // ✅ Include the JWT
          },
          body: JSON.stringify(recipeData),
        });

        
        if (!response.ok) {
          throw new Error('Failed to save recipe');
        }
        
        // Navigate to recipes page on success
        navigate('/recipes/browse');
      } catch (error) {
        console.error('Error submitting recipe:', error);
        setSubmitError(error.message || 'Failed to save recipe. Please try again.');
      } finally {
        setIsSubmitting(false);
      }
    }
  };
  
  // Render step content based on current step
  const renderStepContent = () => {
    switch (currentStep) {
      case 'basicInfo':
        return (
          <BasicInfoStep 
            formData={formData} 
            onChange={handleChange} 
            errors={errors} 
          />
        );
      case 'ingredients':
        return (
          <IngredientsStep 
            ingredients={formData.ingredients} 
            onChange={(ingredients) => handleChange('ingredients', ingredients)} 
            errors={errors} 
          />
        );
      case 'steps':
        return (
          <StepsStep 
            steps={formData.steps} 
            onChange={(steps) => handleChange('steps', steps)} 
            errors={errors} 
          />
        );
      case 'categories':
        return (
          <CategoriesStep 
            formData={formData} 
            onChange={handleChange} 
            errors={errors} 
          />
        );
      case 'cookingInfo':
        return (
          <CookingInfoStep 
            formData={formData} 
            onChange={handleChange} 
            errors={errors} 
          />
        );
      case 'nutrition':
        return (
          <NutritionStep 
            formData={formData} 
            onChange={handleChange} 
            errors={errors} 
          />
        );
      case 'preview':
        return (
          <PreviewStep 
            formData={formData} 
            onEdit={(stepIndex) => setCurrentStepIndex(stepIndex)} 
          />
        );
      default:
        return null;
    }
  };
  
  return (
    <div className={`max-w-4xl mx-auto p-6 bg-card text-text rounded-xl shadow-lg`}>
      <h1 className="text-3xl font-bold mb-6 text-text">Create New Recipe</h1>
      
      {/* Stepper */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.id} className="flex flex-col items-center">
              <div 
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  index < currentStepIndex 
                    ? 'bg-primary text-white' 
                    : index === currentStepIndex 
                      ? 'bg-primary-light text-primary border-2 border-primary' 
                      : 'bg-background text-text border border-border'
                }`}
              >
                {index < currentStepIndex ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  index + 1
                )}
              </div>
              <span className={`mt-2 text-sm ${
                index === currentStepIndex ? 'text-primary font-medium' : 'text-text'
              }`}>
                {step.label}
              </span>
              
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden sm:block absolute left-0 w-full">
                  <div className={`h-0.5 ${
                    index < currentStepIndex ? 'bg-primary' : 'bg-border'
                  }`} style={{ width: `${100 / (steps.length - 1)}%`, marginLeft: `${(index * 100) / (steps.length - 1)}%` }}></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      
      {/* Step content */}
      <div className="mb-8">
        {renderStepContent()}
      </div>
      
      {/* Error message */}
      {submitError && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          {submitError}
        </div>
      )}
      
      {/* Navigation buttons */}
      <div className="flex justify-between mt-8">
        <button
          type="button"
          onClick={handleBack}
          disabled={currentStepIndex === 0}
          className={`px-6 py-2 rounded-lg border border-border ${
            currentStepIndex === 0 
              ? 'bg-background text-text opacity-50 cursor-not-allowed' 
              : 'bg-card text-text hover:bg-background'
          } transition-colors`}
        >
          Back
        </button>
        
        {currentStepIndex < steps.length - 1 ? (
          <button
            type="button"
            onClick={handleNext}
            className="px-6 py-2 rounded-lg bg-primary text-white hover:bg-primary-dark transition-colors"
          >
            Next
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isSubmitting}
            className={`px-6 py-2 rounded-lg bg-primary text-white ${
              isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:bg-primary-dark'
            } transition-colors`}
          >
            {isSubmitting ? 'Saving...' : 'Save Recipe'}
          </button>
        )}
      </div>
    </div>
  );
};

export default RecipeWizard;