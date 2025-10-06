package com.demo.FoodRecipe.service;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.demo.FoodRecipe.exception.ResourceNotFoundException;
import com.demo.FoodRecipe.model.Recipe;
import com.demo.FoodRecipe.repository.RecipeRepository;

@Service
public class RecipeService {

    @Autowired
    private final RecipeRepository recipeRepository;

    @Autowired
    public RecipeService(RecipeRepository recipeRepository) {
        this.recipeRepository = recipeRepository;
    }

    // Create a new recipe
    public Recipe addRecipe(Recipe recipe) {
        // Generate formatted content string if not provided
        if (recipe.getContent() == null || recipe.getContent().isEmpty()) {
            recipe.setContent(serializeRecipeToContent(recipe));
        }
        return recipeRepository.save(recipe);
    }

    // Get a recipe by ID
    public Recipe getRecipeById(Long id) {
        return recipeRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Recipe not found with id " + id));
    }

    // Get all recipes (could be paginated in future)
    public List<Recipe> getAllRecipes() {
        return recipeRepository.findAll();
    }

    // Search recipes by ingredients
    public List<Recipe> searchRecipesByIngredients(List<String> ingredients) {
        return recipeRepository.findByIngredientsIn(ingredients);
    }

    // Search recipes by cuisine
    public List<Recipe> searchRecipesByCuisine(String cuisine) {
        return recipeRepository.findByCuisineIgnoreCase(cuisine);
    }

    // Search recipes by dietary tags
    public List<Recipe> searchRecipesByDietaryTags(List<String> dietaryTags) {
        return recipeRepository.findByDietaryTagsIn(dietaryTags);
    }
    
    // Search recipes by cooking time
    public List<Recipe> searchRecipesByCookingTime(Integer maxTime) {
        return recipeRepository.findByCookingTimeLessThanEqual(maxTime);
    }
    
    // Search recipes by difficulty
    public List<Recipe> searchRecipesByDifficulty(String difficulty) {
        return recipeRepository.findByDifficultyIgnoreCase(difficulty);
    }
    
    // Search recipes by title keyword
    public List<Recipe> searchRecipesByTitle(String keyword) {
        return recipeRepository.findByTitleContainingIgnoreCase(keyword);
    }

    // Advanced search with multiple filters
    public List<Recipe> searchRecipesByFilters(String title, String cuisine, String difficulty, Integer maxTime) {
        return recipeRepository.findRecipesByFilters(title, cuisine, difficulty, maxTime);
    }

    // Update a recipe
    public Recipe updateRecipe(Long id, Recipe recipeDetails) {
        Recipe recipe = getRecipeById(id);
        
        // Update all fields
        recipe.setTitle(recipeDetails.getTitle());
        recipe.setDescription(recipeDetails.getDescription());
        recipe.setIngredients(recipeDetails.getIngredients());
        recipe.setSteps(recipeDetails.getSteps());
        recipe.setCuisine(recipeDetails.getCuisine());
        recipe.setDietaryTags(recipeDetails.getDietaryTags());
        recipe.setCategories(recipeDetails.getCategories());
        recipe.setCookingTime(recipeDetails.getCookingTime());
        recipe.setDifficulty(recipeDetails.getDifficulty());
        recipe.setCalories(recipeDetails.getCalories());
        recipe.setProtein(recipeDetails.getProtein());
        recipe.setFat(recipeDetails.getFat());
        recipe.setCarbs(recipeDetails.getCarbs());
        
        // Regenerate content string
        recipe.setContent(serializeRecipeToContent(recipe));
        
        return recipeRepository.save(recipe);
    }

    // Delete a recipe
    public void deleteRecipe(Long id) {
        Recipe recipe = getRecipeById(id);
        recipeRepository.delete(recipe);
    }
    
    // Serialize recipe object to formatted content string
    public String serializeRecipeToContent(Recipe recipe) {
        StringBuilder content = new StringBuilder();
        
        // Title and description
        content.append("Title: ").append(recipe.getTitle()).append("\n");
        content.append("Description: ").append(recipe.getDescription()).append("\n\n");
        
        // Ingredients
        content.append("Ingredients:\n");
        if (recipe.getIngredients() != null) {
            for (String ingredient : recipe.getIngredients()) {
                content.append("- ").append(ingredient).append("\n");
            }
        }
        content.append("\n");
        
        // Steps
        content.append("Steps:\n");
        if (recipe.getSteps() != null) {
            int stepNum = 1;
            for (String step : recipe.getSteps()) {
                content.append(stepNum++).append(". ").append(step).append("\n");
            }
        }
        content.append("\n");
        
        // Cuisine and dietary tags
        content.append("Cuisine: ").append(recipe.getCuisine()).append("\n");
        
        content.append("Dietary Tags: ");
        if (recipe.getDietaryTags() != null && !recipe.getDietaryTags().isEmpty()) {
            content.append(String.join(", ", recipe.getDietaryTags()));
        }
        content.append("\n");
        
        // Cooking info
        content.append("Cooking Time: ");
        if (recipe.getCookingTime() != null) {
            content.append(recipe.getCookingTime()).append(" minutes");
        }
        content.append("\n");
        
        content.append("Difficulty: ").append(recipe.getDifficulty()).append("\n\n");
        
        // Nutrition info
        content.append("Nutrition:\n");
        if (recipe.getCalories() != null) {
            content.append(recipe.getCalories()).append(" kcal | ");
        }
        if (recipe.getProtein() != null) {
            content.append(recipe.getProtein()).append("g protein | ");
        }
        if (recipe.getFat() != null) {
            content.append(recipe.getFat()).append("g fat | ");
        }
        if (recipe.getCarbs() != null) {
            content.append(recipe.getCarbs()).append("g carbs");
        }
        
        return content.toString();
    }
    
    // Parse content string back to structured recipe data
    public Recipe parseContentToRecipe(Recipe recipe) {
        if (recipe.getContent() == null || recipe.getContent().isEmpty()) {
            return recipe;
        }
        
        String content = recipe.getContent();
        
        // This is a simplified parsing logic - in a real app, you'd want more robust parsing
        // Extract title
        if (recipe.getTitle() == null && content.contains("Title:")) {
            String title = extractSection(content, "Title:", "\n");
            recipe.setTitle(title);
        }
        
        // Extract description
        if (recipe.getDescription() == null && content.contains("Description:")) {
            String description = extractSection(content, "Description:", "\n\n");
            recipe.setDescription(description);
        }
        
        // Extract ingredients
        if ((recipe.getIngredients() == null || recipe.getIngredients().isEmpty()) && content.contains("Ingredients:")) {
            List<String> ingredients = extractListItems(content, "Ingredients:", "Steps:");
            recipe.setIngredients(ingredients);
        }
        
        // Extract steps
        if ((recipe.getSteps() == null || recipe.getSteps().isEmpty()) && content.contains("Steps:")) {
            List<String> steps = extractNumberedItems(content, "Steps:", "Cuisine:");
            recipe.setSteps(steps);
        }
        
        // Extract cuisine
        if (recipe.getCuisine() == null && content.contains("Cuisine:")) {
            String cuisine = extractSection(content, "Cuisine:", "\n");
            recipe.setCuisine(cuisine);
        }
        
        // Extract dietary tags
        if ((recipe.getDietaryTags() == null || recipe.getDietaryTags().isEmpty()) && content.contains("Dietary Tags:")) {
            String tagsStr = extractSection(content, "Dietary Tags:", "\n");
            if (tagsStr != null && !tagsStr.isEmpty()) {
                List<String> tags = new ArrayList<>();
                for (String tag : tagsStr.split(",")) {
                    tags.add(tag.trim());
                }
                recipe.setDietaryTags(tags);
            }
        }
        
        // Extract cooking time
        if (recipe.getCookingTime() == null && content.contains("Cooking Time:")) {
            String timeStr = extractSection(content, "Cooking Time:", "minutes");
            if (timeStr != null && !timeStr.isEmpty()) {
                try {
                    recipe.setCookingTime(Integer.parseInt(timeStr.trim()));
                } catch (NumberFormatException e) {
                    // Handle parsing error
                }
            }
        }
        
        // Extract difficulty
        if (recipe.getDifficulty() == null && content.contains("Difficulty:")) {
            String difficulty = extractSection(content, "Difficulty:", "\n");
            recipe.setDifficulty(difficulty);
        }
        
        // Extract nutrition info
        if (content.contains("Nutrition:")) {
            String nutritionStr = content.substring(content.indexOf("Nutrition:"));
            
            // Extract calories
            if (recipe.getCalories() == null && nutritionStr.contains("kcal")) {
                String caloriesStr = extractSection(nutritionStr, "", "kcal");
                try {
                    recipe.setCalories(Integer.parseInt(caloriesStr.trim()));
                } catch (NumberFormatException e) {
                    // Handle parsing error
                }
            }
            
            // Extract protein
            if (recipe.getProtein() == null && nutritionStr.contains("protein")) {
                String proteinStr = extractSection(nutritionStr, "| ", "g protein");
                try {
                    recipe.setProtein(Integer.parseInt(proteinStr.trim()));
                } catch (NumberFormatException e) {
                    // Handle parsing error
                }
            }
            
            // Extract fat
            if (recipe.getFat() == null && nutritionStr.contains("fat")) {
                String fatStr = extractSection(nutritionStr, "protein | ", "g fat");
                try {
                    recipe.setFat(Integer.parseInt(fatStr.trim()));
                } catch (NumberFormatException e) {
                    // Handle parsing error
                }
            }
            
            // Extract carbs
            if (recipe.getCarbs() == null && nutritionStr.contains("carbs")) {
                String carbsStr = extractSection(nutritionStr, "fat | ", "g carbs");
                try {
                    recipe.setCarbs(Integer.parseInt(carbsStr.trim()));
                } catch (NumberFormatException e) {
                    // Handle parsing error
                }
            }
        }
        
        return recipe;
    }
    
    // Helper method to extract a section between two markers
    private String extractSection(String content, String startMarker, String endMarker) {
        int startIndex = content.indexOf(startMarker);
        if (startIndex == -1) return null;
        
        startIndex += startMarker.length();
        int endIndex = content.indexOf(endMarker, startIndex);
        if (endIndex == -1) return content.substring(startIndex).trim();
        
        return content.substring(startIndex, endIndex).trim();
    }
    
    // Helper method to extract list items (- item)
    private List<String> extractListItems(String content, String startMarker, String endMarker) {
        String section = extractSection(content, startMarker, endMarker);
        if (section == null) return Collections.emptyList();
        
        return section.lines()
            .filter(line -> line.trim().startsWith("-"))
            .map(line -> line.trim().substring(1).trim())
            .filter(item -> !item.isEmpty())
            .collect(Collectors.toList());
    }
    
    // Helper method to extract numbered items (1. item)
    private List<String> extractNumberedItems(String content, String startMarker, String endMarker) {
        String section = extractSection(content, startMarker, endMarker);
        if (section == null) return Collections.emptyList();
        
        return section.lines()
            .filter(line -> line.trim().matches("\\d+\\..*"))
            .map(line -> line.trim().replaceFirst("\\d+\\.", "").trim())
            .filter(item -> !item.isEmpty())
            .collect(Collectors.toList());
    }

    public List<Recipe> getRecipesByUserId(Long userId) {
        return recipeRepository.findByUserId(userId);
    }
}
