package com.demo.FoodRecipe.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.demo.FoodRecipe.model.Recipe;

@Repository
public interface RecipeRepository extends JpaRepository<Recipe, Long>{

    // Find recipes where any ingredient matches
    List<Recipe> findByIngredientsIn(List<String> ingredients);
    
    // Find by cuisine
    List<Recipe> findByCuisineIgnoreCase(String cuisine);

    // Find by dietary tags (any match)
    List<Recipe> findByDietaryTagsIn(List<String> dietaryTags);
    
    // Find by cooking time less than or equal to specified minutes
    List<Recipe> findByCookingTimeLessThanEqual(Integer cookingTime);
    
    // Find by difficulty level
    List<Recipe> findByDifficultyIgnoreCase(String difficulty);
    
    // Find by categories (any match)
    List<Recipe> findByCategoriesIn(List<String> categories);
    
    // Find by title containing keyword
    List<Recipe> findByTitleContainingIgnoreCase(String keyword);
    
    // Find by description containing keyword
    List<Recipe> findByDescriptionContainingIgnoreCase(String keyword);
    
    // Complex query to find recipes by multiple criteria
    @Query("SELECT r FROM Recipe r WHERE " +
           "(:title IS NULL OR LOWER(r.title) LIKE LOWER(CONCAT('%', :title, '%'))) AND " +
           "(:cuisine IS NULL OR LOWER(r.cuisine) = LOWER(:cuisine)) AND " +
           "(:difficulty IS NULL OR LOWER(r.difficulty) = LOWER(:difficulty)) AND " +
           "(:maxTime IS NULL OR r.cookingTime <= :maxTime)")
    List<Recipe> findRecipesByFilters(
        @Param("title") String title,
        @Param("cuisine") String cuisine,
        @Param("difficulty") String difficulty,
        @Param("maxTime") Integer maxTime
    );

    List<Recipe> findByUserId(Long userId); // Fetch recipes by user ID
}
