/**
 * Utility functions for recipe serialization and parsing
 */

/**
 * Serializes a recipe form data object into a formatted content string
 * @param {Object} recipeData - The structured recipe data from the form
 * @returns {String} Formatted recipe content string
 */
export const serializeRecipe = (recipeData) => {
  // Destructure recipe data
  const {
    title,
    description,
    ingredients,
    steps,
    cuisine,
    dietaryTags,
    categories,
    cookingTime,
    difficulty,
    calories,
    protein,
    fat,
    carbs
  } = recipeData;

  // Format ingredients with substitutions
  const formattedIngredients = ingredients.map(ing => {
    const substitution = ing.substitutions ? ` (substitute: ${ing.substitutions})` : '';
    return `- ${ing.quantity} ${ing.unit} ${ing.name}${substitution}`;
  }).join('\n');

  // Format steps as numbered list
  const formattedSteps = steps.map((step, index) => 
    `${index + 1}. ${step}`
  ).join('\n');

  // Format dietary tags and categories
  const formattedDietaryTags = Array.isArray(dietaryTags) ? dietaryTags.join(', ') : dietaryTags;
  const formattedCategories = Array.isArray(categories) ? categories.join(', ') : categories;

  // Build the content string
  let content = `Title: ${title}\n`;
  content += `Description: ${description}\n\n`;
  
  content += `Ingredients:\n${formattedIngredients}\n\n`;
  
  content += `Steps:\n${formattedSteps}\n\n`;
  
  content += `Cuisine: ${cuisine}\n`;
  content += `Dietary Tags: ${formattedDietaryTags}\n`;
  if (formattedCategories) content += `Categories: ${formattedCategories}\n`;
  content += `Cooking Time: ${cookingTime} minutes\n`;
  content += `Difficulty: ${difficulty}\n\n`;
  
  content += `Nutrition:\n`;
  content += `${calories} kcal | ${protein}g protein | ${fat}g fat | ${carbs}g carbs`;

  return content;
};

/**
 * Extracts a section from the content string
 * @param {String} content - The recipe content string
 * @param {String} sectionName - The name of the section to extract
 * @returns {String} The extracted section content
 */
const extractSection = (content, sectionName) => {
  const regex = new RegExp(`${sectionName}:([\\s\\S]*?)(?=\\n\\n|\\n[A-Za-z]+:|$)`, 'i');
  const match = content.match(regex);
  return match ? match[1].trim() : '';
};

/**
 * Extracts list items from a section
 * @param {String} section - The section content
 * @returns {Array} Array of list items
 */
const extractListItems = (section) => {
  if (!section) return [];
  return section.split('\n')
    .map(item => item.trim())
    .filter(item => item.startsWith('-'))
    .map(item => item.substring(1).trim());
};

/**
 * Extracts numbered items from a section
 * @param {String} section - The section content
 * @returns {Array} Array of numbered items
 */
const extractNumberedItems = (section) => {
  if (!section) return [];
  return section.split('\n')
    .map(item => item.trim())
    .filter(item => /^\d+\./.test(item))
    .map(item => item.replace(/^\d+\.\s*/, ''));
};

/**
 * Parses ingredients with substitutions
 * @param {Array} ingredients - Array of ingredient strings
 * @returns {Array} Structured ingredients with substitutions
 */
const parseIngredients = (ingredients) => {
  return ingredients.map(ing => {
    const substitutionMatch = ing.match(/\(substitute:\s*(.*?)\)/i);
    const substitutions = substitutionMatch ? substitutionMatch[1].trim() : '';
    
    // Remove substitution part for further parsing
    const mainPart = ing.replace(/\(substitute:\s*(.*?)\)/i, '').trim();
    
    // Try to extract quantity, unit and name
    const quantityMatch = mainPart.match(/^([\d./]+)\s+([a-zA-Z]+)\s+(.*)/);
    
    if (quantityMatch) {
      return {
        quantity: quantityMatch[1],
        unit: quantityMatch[2],
        name: quantityMatch[3],
        substitutions
      };
    } else {
      // Fallback if the format doesn't match expected pattern
      return {
        name: mainPart,
        quantity: '',
        unit: '',
        substitutions
      };
    }
  });
};

/**
 * Parses a recipe content string into a structured object
 * @param {String} content - The recipe content string
 * @returns {Object} Structured recipe data
 */
export const parseRecipe = (content) => {
  if (!content) return null;

  // Extract basic sections
  const title = extractSection(content, 'Title');
  const description = extractSection(content, 'Description');
  
  // Extract ingredients section and parse
  const ingredientsSection = extractSection(content, 'Ingredients');
  const ingredientsList = extractListItems(ingredientsSection);
  const ingredients = parseIngredients(ingredientsList);
  
  // Extract steps
  const stepsSection = extractSection(content, 'Steps');
  const steps = extractNumberedItems(stepsSection);
  
  // Extract metadata
  const cuisine = extractSection(content, 'Cuisine');
  const dietaryTagsStr = extractSection(content, 'Dietary Tags');
  const dietaryTags = dietaryTagsStr ? dietaryTagsStr.split(',').map(tag => tag.trim()) : [];
  
  const categoriesStr = extractSection(content, 'Categories');
  const categories = categoriesStr ? categoriesStr.split(',').map(cat => cat.trim()) : [];
  
  const cookingTimeStr = extractSection(content, 'Cooking Time');
  const cookingTime = cookingTimeStr ? parseInt(cookingTimeStr.match(/\d+/)[0], 10) : 0;
  
  const difficulty = extractSection(content, 'Difficulty');
  
  // Extract nutrition info
  const nutritionSection = extractSection(content, 'Nutrition');
  const caloriesMatch = nutritionSection.match(/(\d+)\s*kcal/i);
  const proteinMatch = nutritionSection.match(/(\d+)g\s*protein/i);
  const fatMatch = nutritionSection.match(/(\d+)g\s*fat/i);
  const carbsMatch = nutritionSection.match(/(\d+)g\s*carbs/i);
  
  const calories = caloriesMatch ? parseInt(caloriesMatch[1], 10) : 0;
  const protein = proteinMatch ? parseInt(proteinMatch[1], 10) : 0;
  const fat = fatMatch ? parseInt(fatMatch[1], 10) : 0;
  const carbs = carbsMatch ? parseInt(carbsMatch[1], 10) : 0;
  
  return {
    title,
    description,
    ingredients,
    steps,
    cuisine,
    dietaryTags,
    categories,
    cookingTime,
    difficulty,
    calories,
    protein,
    fat,
    carbs
  };
};

/**
 * Extracts searchable ingredients list from structured ingredients
 * @param {Array} ingredients - Structured ingredients array
 * @returns {Array} Simple list of ingredient names
 */
export const extractSearchableIngredients = (ingredients) => {
  return ingredients.map(ing => ing.name.trim());
};

/**
 * Validates recipe form data
 * @param {Object} recipeData - The recipe form data
 * @param {String} step - The current step being validated
 * @returns {Object} Validation result with isValid and errors
 */
export const validateRecipeStep = (recipeData, step) => {
  const errors = {};
  let isValid = true;

  switch (step) {
    case 'basicInfo':
      if (!recipeData.title || recipeData.title.trim() === '') {
        errors.title = 'Title is required';
        isValid = false;
      } else if (recipeData.title.length < 3) {
        errors.title = 'Title must be at least 3 characters';
        isValid = false;
      } else if (recipeData.title.length > 100) {
        errors.title = 'Title must be less than 100 characters';
        isValid = false;
      }

      if (!recipeData.description || recipeData.description.trim() === '') {
        errors.description = 'Description is required';
        isValid = false;
      }
      break;

    case 'ingredients':
      if (!recipeData.ingredients || recipeData.ingredients.length === 0) {
        errors.ingredients = 'At least one ingredient is required';
        isValid = false;
      } else {
        const ingredientErrors = [];
        recipeData.ingredients.forEach((ing, index) => {
          const itemErrors = {};
          if (!ing.name || ing.name.trim() === '') {
            itemErrors.name = 'Ingredient name is required';
            isValid = false;
          }
          if (Object.keys(itemErrors).length > 0) {
            ingredientErrors[index] = itemErrors;
          }
        });
        if (ingredientErrors.length > 0) {
          errors.ingredientItems = ingredientErrors;
        }
      }
      break;

    case 'steps':
      if (!recipeData.steps || recipeData.steps.length === 0) {
        errors.steps = 'At least one step is required';
        isValid = false;
      } else {
        const stepErrors = [];
        recipeData.steps.forEach((step, index) => {
          if (!step || step.trim() === '') {
            stepErrors[index] = 'Step cannot be empty';
            isValid = false;
          }
        });
        if (stepErrors.length > 0) {
          errors.stepItems = stepErrors;
        }
      }
      break;

    case 'categories':
      if (!recipeData.cuisine || recipeData.cuisine.trim() === '') {
        errors.cuisine = 'Cuisine is required';
        isValid = false;
      }
      break;

    case 'cookingInfo':
      if (!recipeData.cookingTime || recipeData.cookingTime <= 0) {
        errors.cookingTime = 'Valid cooking time is required';
        isValid = false;
      }
      if (!recipeData.difficulty) {
        errors.difficulty = 'Difficulty level is required';
        isValid = false;
      }
      break;

    default:
      break;
  }

  return { isValid, errors };
};

/**
 * Get available cuisines
 * @returns {Array} List of available cuisines
 */
export const getAvailableCuisines = () => [
  'Italian', 'Chinese', 'Mexican', 'Indian', 'Japanese', 
  'Thai', 'French', 'Mediterranean', 'American', 'Middle Eastern',
  'Korean', 'Vietnamese', 'Greek', 'Spanish', 'Caribbean'
];

/**
 * Get available dietary tags
 * @returns {Array} List of available dietary tags
 */
export const getAvailableDietaryTags = () => [
  'Vegetarian', 'Vegan', 'Gluten-Free', 'Dairy-Free', 'Keto',
  'Low-Carb', 'Paleo', 'Pescatarian', 'High-Protein', 'Low-Fat',
  'Sugar-Free', 'Nut-Free', 'Egg-Free', 'Soy-Free', 'Halal', 'Kosher'
];

/**
 * Get available categories
 * @returns {Array} List of available categories
 */
export const getAvailableCategories = () => [
  'Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snack',
  'Appetizer', 'Soup', 'Salad', 'Main Course', 'Side Dish',
  'Beverage', 'Baking', 'Grilling', 'One-Pot', 'Quick & Easy',
  'Budget-Friendly', 'Holiday', 'Seasonal'
];

/**
 * Get available difficulty levels
 * @returns {Array} List of available difficulty levels
 */
export const getDifficultyLevels = () => ['Easy', 'Medium', 'Hard'];

// Aliases for API compatibility
export const getCuisines = getAvailableCuisines;
export const getDietaryTags = getAvailableDietaryTags;
export const getCategories = getAvailableCategories;
export const getDifficulties = getDifficultyLevels;