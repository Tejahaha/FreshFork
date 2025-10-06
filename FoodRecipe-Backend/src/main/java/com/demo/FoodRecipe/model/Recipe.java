package com.demo.FoodRecipe.model;

import java.util.List;

import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "recipes")
public class Recipe {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    
    @Column(length = 1000)
    private String description;

    @Column(length = 10000)
    private String content; // Formatted recipe content for display

    @ElementCollection
    private List<String> ingredients; // Directly stored as text values for search

    @ElementCollection
    private List<String> steps; // Cooking procedure steps
    
    private String cuisine;

    @ElementCollection
    private List<String> dietaryTags; // Multiple dietary tags
    
    @ElementCollection
    private List<String> categories; // Recipe categories
    
    private Integer cookingTime; // In minutes
    
    private String difficulty; // Easy/Medium/Hard
    
    private Integer calories;
    
    private Integer protein;
    
    private Integer fat;
    
    private Integer carbs;

    @Column(name = "user_id") // Foreign key to associate with User
    private Long userId; // Change from int to Long

    // No-args constructor
    public Recipe() {
    }

    // All-args constructor
    public Recipe(Long id, String title, String description, String content, List<String> ingredients, 
                 List<String> steps, String cuisine, List<String> dietaryTags, List<String> categories,
                 Integer cookingTime, String difficulty, Integer calories, Integer protein, 
                 Integer fat, Integer carbs, Long userId) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.content = content;
        this.ingredients = ingredients;
        this.steps = steps;
        this.cuisine = cuisine;
        this.dietaryTags = dietaryTags;
        this.categories = categories;
        this.cookingTime = cookingTime;
        this.difficulty = difficulty;
        this.calories = calories;
        this.protein = protein;
        this.fat = fat;
        this.carbs = carbs;
        this.userId = userId;
    }

    // Getters and Setters

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }
    
    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }
    
    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public List<String> getIngredients() {
        return ingredients;
    }

    public void setIngredients(List<String> ingredients) {
        this.ingredients = ingredients;
    }
    
    public List<String> getSteps() {
        return steps;
    }

    public void setSteps(List<String> steps) {
        this.steps = steps;
    }

    public String getCuisine() {
        return cuisine;
    }

    public void setCuisine(String cuisine) {
        this.cuisine = cuisine;
    }

    public List<String> getDietaryTags() {
        return dietaryTags;
    }

    public void setDietaryTags(List<String> dietaryTags) {
        this.dietaryTags = dietaryTags;
    }
    
    public List<String> getCategories() {
        return categories;
    }

    public void setCategories(List<String> categories) {
        this.categories = categories;
    }
    
    public Integer getCookingTime() {
        return cookingTime;
    }

    public void setCookingTime(Integer cookingTime) {
        this.cookingTime = cookingTime;
    }
    
    public String getDifficulty() {
        return difficulty;
    }

    public void setDifficulty(String difficulty) {
        this.difficulty = difficulty;
    }
    
    public Integer getCalories() {
        return calories;
    }

    public void setCalories(Integer calories) {
        this.calories = calories;
    }
    
    public Integer getProtein() {
        return protein;
    }

    public void setProtein(Integer protein) {
        this.protein = protein;
    }
    
    public Integer getFat() {
        return fat;
    }

    public void setFat(Integer fat) {
        this.fat = fat;
    }
    
    public Integer getCarbs() {
        return carbs;
    }

    public void setCarbs(Integer carbs) {
        this.carbs = carbs;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }
}
