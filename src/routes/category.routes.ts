import { Router } from "express"
import { fetchAllCategories, fetchCategoryById, addCategory, editCategory, removeCategory } from "../controllers/category.controller"
const router = Router();

router.get("/categories", fetchAllCategories);
router.get("/categories/:id", fetchCategoryById);
router.post("/categories/", addCategory);
router.put("/categories/:id", editCategory);
router.delete("/categories/:id", removeCategory);

export default router;