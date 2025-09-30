import { Request,Response } from "express";

import { createRecipe, getAllRecipes, getRecipeById,deleteRecipe,updateRecipe } from "../services/recipes.services";
import { RecipeData } from "../interfaces/recipe.interfaces";

export const fetchAllRecipes = async (req: Request, res: Response) => {
	try {
		const recipes = await getAllRecipes();
		res.json(recipes);
	} catch (error) {
		res.status(500).json({ error: 'Error al obtener las recetas' });
	}

}
export const fetchRecipeById = async (req: Request, res: Response) => {
	const id = parseInt(req.params.id);
	try {
		const recipe = await getRecipeById(id);
		if (recipe) {
			res.json(recipe);
		} else {
			res.status(404).json({ error: 'Receta no encontrada' });
		}
	} catch (error) {
		res.status(500).json({ error: 'Error al obtener la receta' });
	}
}
export const createNewRecipe = async (req: Request, res: Response) => {
	const data: RecipeData = req.body;
	try {
		const newRecipe = await createRecipe(data);
		res.status(201).json(newRecipe);
	} catch (error) {

		res.status(500).json({ error: 'Error al crear la receta' });
	}
}
export const updateExistingRecipe = async (req: Request, res: Response) => {
	const id = parseInt(req.params.id);
	const data: RecipeData = req.body;
	try {
		const updatedRecipe = await updateRecipe(id, data);
		if (updatedRecipe) {
			res.json(updatedRecipe);
		} else {

			res.status(404).json({ error: 'Receta no encontrada' });
		}
	} catch (error) {
		res.status(500).json({ error: 'Error al actualizar la receta' });
	}
}
export const deleteExistingRecipe = async (req: Request, res: Response) => {
	const id = parseInt(req.params.id);
	try {
		const deletedRecipe = await deleteRecipe(id);
		if (deletedRecipe) {
			res.json({ message: 'Receta eliminada correctamente' });
		} else {
			res.status(404).json({ error: 'Receta no encontrada' });
		}
	} catch (error) {
		res.status(500).json({ error: 'Error al eliminar la receta' });
	}
}
