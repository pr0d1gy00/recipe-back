import { Router } from "express";
import { fetchAllIngredients, fetchIngredientById, addIngredient, editIngredient, removeIngredient } from "../controllers/ingredient.controller";

const router = Router();

router.get("/ingredients", fetchAllIngredients);
router.get("/ingredients/:id", fetchIngredientById);
router.post("/ingredients", addIngredient);
router.put("/ingredients/:id", editIngredient);
router.delete("/ingredients/:id", removeIngredient);

export default router;