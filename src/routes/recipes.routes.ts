import { Router } from "express";
import { fetchAllRecipes, fetchRecipeById, createNewRecipe, updateExistingRecipe, deleteExistingRecipe } from "../controllers/recipes.controller";
const router = Router();
router.get("/recipes", fetchAllRecipes);
router.get("/recipes/:id", fetchRecipeById);
router.post("/recipes", createNewRecipe);
router.put("/recipes/:id", updateExistingRecipe);
router.delete("/recipes/:id", deleteExistingRecipe);
export default router;