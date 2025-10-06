package com.demo.FoodRecipe.controller;

import java.util.Arrays;
import java.util.List;

import jakarta.servlet.http.HttpServletRequest;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.demo.FoodRecipe.model.Recipe;
import com.demo.FoodRecipe.service.JWTService;
import com.demo.FoodRecipe.service.RecipeService;

@RestController
@RequestMapping("/api/recipes")
@CrossOrigin(origins = "*")
public class RecipeController {

    @Autowired
    private final RecipeService recipeService;

    @Autowired
    private JWTService jwtService;

    @Autowired
    public RecipeController(RecipeService recipeService) {
        this.recipeService = recipeService;
    }

    @PostMapping
    public Recipe addRecipe(@RequestBody Recipe recipe, HttpServletRequest request) {
        String token = request.getHeader("Authorization").substring(7); // Remove "Bearer "
        String userId = jwtService.validateToken(token);
        recipe.setUserId(Long.parseLong(userId)); // Pass Long instead of int
        return recipeService.addRecipe(recipe);
    }

    @GetMapping("/{id}")
    public Recipe getRecipeById(@PathVariable Long id) {
        Recipe recipe = recipeService.getRecipeById(id);
        // Parse content to ensure all structured fields are populated
        return recipeService.parseContentToRecipe(recipe);
    }

    @GetMapping
    public List<Recipe> getAllRecipes() {
        return recipeService.getAllRecipes();
    }

    @GetMapping("/search/ingredients")
    public List<Recipe> searchByIngredients(@RequestParam List<String> ingredients) {
        return recipeService.searchRecipesByIngredients(ingredients);
    }
    
    @GetMapping("/search/cuisine")
    public List<Recipe> searchByCuisine(@RequestParam String cuisine) {
        return recipeService.searchRecipesByCuisine(cuisine);
    }
    
    @GetMapping("/search/dietary")
    public List<Recipe> searchByDietaryTags(@RequestParam List<String> tags) {
        return recipeService.searchRecipesByDietaryTags(tags);
    }
    
    @GetMapping("/search/time")
    public List<Recipe> searchByCookingTime(@RequestParam Integer maxTime) {
        return recipeService.searchRecipesByCookingTime(maxTime);
    }
    
    @GetMapping("/search/difficulty")
    public List<Recipe> searchByDifficulty(@RequestParam String difficulty) {
        return recipeService.searchRecipesByDifficulty(difficulty);
    }
    
    @GetMapping("/search/title")
    public List<Recipe> searchByTitle(@RequestParam String keyword) {
        return recipeService.searchRecipesByTitle(keyword);
    }
    
    @GetMapping("/search")
    public List<Recipe> searchRecipesByFilters(
        @RequestParam(required = false) String title,
        @RequestParam(required = false) String cuisine,
        @RequestParam(required = false) String difficulty,
        @RequestParam(required = false) Integer maxTime
    ) {
        return recipeService.searchRecipesByFilters(title, cuisine, difficulty, maxTime);
    }

    @PutMapping("/{id}")
    public Recipe updateRecipe(@PathVariable Long id, @RequestBody Recipe recipeDetails) {
        return recipeService.updateRecipe(id, recipeDetails);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteRecipe(@PathVariable Long id) {
        recipeService.deleteRecipe(id);
        return ResponseEntity.ok().build();
    }
    
    @GetMapping("/cuisines")
    public ResponseEntity<List<String>> getAllCuisines() {
        // Sample cuisines - in a real app, this would be dynamically generated from the database
        List<String> cuisines = Arrays.asList(
            "Italian", "Chinese", "Mexican", "Indian", "Japanese", 
            "Thai", "French", "Mediterranean", "American", "Greek"
        );
        return ResponseEntity.ok(cuisines);
    }
    
    @GetMapping("/dietary-tags")
    public ResponseEntity<List<String>> getAllDietaryTags() {
        // Sample dietary tags
        List<String> tags = Arrays.asList(
            "Vegetarian", "Vegan", "Gluten-Free", "Dairy-Free", 
            "Low-Carb", "Keto", "Paleo", "High-Protein", "Low-Fat"
        );
        return ResponseEntity.ok(tags);
    }
    
    @GetMapping("/difficulties")
    public ResponseEntity<List<String>> getDifficultyLevels() {
        List<String> difficulties = Arrays.asList("Easy", "Medium", "Hard");
        return ResponseEntity.ok(difficulties);
    }
    
    @GetMapping("/user")
    public List<Recipe> getRecipesByUserId(HttpServletRequest request) {
        String token = request.getHeader("Authorization").substring(7); // Remove "Bearer "
        String userId = jwtService.validateToken(token);
        return recipeService.getRecipesByUserId(Long.parseLong(userId)); // Pass Long instead of int
    }
}
