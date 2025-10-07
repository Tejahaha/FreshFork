import React, { useState } from "react";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  CardActions,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  CircularProgress,
} from "@mui/material";

const RecipeCard = ({ recipe }) => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [recipeDetails, setRecipeDetails] = useState(null);

  const handleViewRecipe = async () => {
    setOpen(true);
    setLoading(true);
    try {
      // Simulate fetching recipe details
      const fetchedDetails = await new Promise((resolve) =>
        setTimeout(() => resolve({ ...recipe, steps: ["Step 1", "Step 2"] }), 1000)
      );
      setRecipeDetails(fetchedDetails);
    } catch (error) {
      console.error("Error fetching recipe details:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setOpen(false);
    setRecipeDetails(null);
  };

  return (
    <>
      <Card elevation={3} style={{ maxWidth: 345, margin: "auto" }}>
        <CardMedia
          component="img"
          height="140"
          image={recipe.image}
          alt={recipe.title}
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {recipe.title}
          </Typography>
          <Typography variant="body2" color="textSecondary">
            {recipe.description}
          </Typography>
        </CardContent>
        <CardActions>
          <Button size="small" color="primary" onClick={handleViewRecipe}>
            View Recipe
          </Button>
          <Button size="small" color="secondary">
            Edit
          </Button>
        </CardActions>
      </Card>

      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle>{recipe.title}</DialogTitle>
        <DialogContent>
          {loading ? (
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "200px" }}>
              <CircularProgress />
            </div>
          ) : (
            <div>
              <Typography variant="h6">Description</Typography>
              <Typography variant="body1" gutterBottom>
                {recipeDetails?.description}
              </Typography>
              <Typography variant="h6">Steps</Typography>
              <ul>
                {recipeDetails?.steps.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ul>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default RecipeCard;