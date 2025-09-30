import { Request,Response } from "express";
import { IngredientProps } from "../interfaces/ingredients.interface";
import { getAllIngredients, getIngredientById, createIngredient, updateIngredient, deleteIngredient } from "../services/ingredient.services";
import { stat } from "fs";

export const fetchAllIngredients = async (req: Request, res: Response) => {
	try {
		const ingredients = await getAllIngredients();
		res.status(200).json({
			status: 'Success',
			ingredients
		});
	}
	catch (error) {
		res.status(500).json({ message: "Internal server error" });
	}
}
export const fetchIngredientById = async (req: Request, res: Response) => {
	const id = parseInt(req.params.id);
	try {
		const ingredient = await getIngredientById(id);
		if (ingredient) {
			res.status(200).json({
				status: 'Success',
				ingredient
			});

			;
		} else {
			res.status(404).json({ message: "Ingredient not found" });
		}
	}
	catch (error) {
		res.status(500).json({ message: "Internal server error" });
	}
}
export const 	addIngredient = async (req: Request, res: Response) => {
	const data: IngredientProps = req.body;
	console.log(data)
	try {
		const newIngredient = await createIngredient({ ...data });
		res.status(201).json({
			status: 'Success',
			data: newIngredient
		});
	}
	catch (error) {
		console.log(error)
		res.status(500).json({ message: "Internal server error" });
	}
}
export const editIngredient = async (req: Request, res: Response) => {
	const id = parseInt(req.params.id);
	const data: IngredientProps = req.body;
	data.id = id;
	try {
		const updatedIngredient = await updateIngredient(data);
		if (updatedIngredient) {
			res.status(200).json({
				status: 'Success',
				data: updatedIngredient
			});
		} else {
			res.status(404).json({ message: "Ingredient not found" });
		}
	}
	catch (error) {
		res.status(500).json({ message: "Internal server error" });
	}
}
export const removeIngredient = async (req: Request, res: Response) => {
	const id = parseInt(req.params.id);
	try {
		const deletedIngredient = await deleteIngredient(id);
		if (deletedIngredient) {
			res.status(200).json({
				status: 'Success',
				data: deletedIngredient
			});
		}
		else {
			res.status(404).json({ message: "Ingredient not found" });
		}
	}
	catch (error) {
		res.status(500).json({ message: "Internal server error" });
	}
}