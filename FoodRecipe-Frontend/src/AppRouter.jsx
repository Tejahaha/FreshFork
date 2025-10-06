import { Routes, Route } from "react-router-dom";
import LandingPage from "./LandingPage";
import LoginForm from "./LoginForm";
import SignupForm from "./SignupForm";

// Import recipe components
import RecipeWizard from "./components/RecipeWizard/RecipeWizard";
import RecipeBrowser from "./components/RecipeBrowser/RecipeBrowser";
import RecipeDetail from "./components/RecipeDetail/RecipeDetail";
import MyRecipes from "./components/MyRecipes/MyRecipes"; // Import MyRecipes component

export default function AppRoutes() {
  return (
    <Routes>
      <Route index element={<LandingPage />} />
      <Route path="/login" element={<LoginForm />} />
      <Route path="/signup" element={<SignupForm />} />

      {/* Recipe routes */}
      <Route path="/recipes/create" element={<RecipeWizard />} />
      <Route path="/recipes/browse" element={<RecipeBrowser />} />
      <Route path="/recipe/:id" element={<RecipeDetail />} />
      <Route path="/recipes/my" element={<MyRecipes />} />
    </Routes>
  );
}
