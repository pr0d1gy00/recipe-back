import { Request, Response } from "express";
import {
	getAllCategories,
	getCategoryById,
	createCategory,
	deleteCategory,
	updateCategory,
} from "../services/category.service";

export const fetchAllCategories = async (
	req: Request,
	res: Response
) => {
	try {
		const categories = await getAllCategories();
		res.status(200).json({
			status: "Success",
			categories,
		});
	} catch (error) {
		res.status(500).json({ message: "Internal server error" });
	}
};
export const fetchCategoryById = async (
	req: Request,
	res: Response
) => {
	const id = parseInt(req.params.id);
	try {
		const category = await getCategoryById(id);
		if (category) {
			res.status(200).json({
				status: "Success",
				category,
			});
		} else {
			res.status(404).json({ message: "Category not found" });
		}
	} catch (error) {
		res.status(500).json({ message: "Internal server error" });
	}
};
export const addCategory = async (req: Request, res: Response) => {
	const data: { name: string } = req.body;
	try {
		const newCategory = await createCategory(data);
		res.status(201).json({
			status: "Success",
			data: newCategory,
		});
	} catch (error) {
		res.status(500).json({ message: "Internal server error" });
	}
};
export const editCategory = async (req: Request, res: Response) => {
	const id = parseInt(req.params.id);

	const data: { id: number; name: string } = req.body;
	data.id = id;
	try {
		const updatedCategory = await updateCategory(data);
		if (updatedCategory) {
			res.status(200).json({
				status: "Success",
				data: updatedCategory,
			});
		} else {
			res.status(404).json({ message: "Category not found" });
		}
	} catch (error) {
		res.status(500).json({ message: "Internal server error" });
	}
};
export const removeCategory = async (req: Request, res: Response) => {
	const id = parseInt(req.params.id);
	try {
		const deletedCategory = await deleteCategory(id);
		if (deletedCategory) {
			res.status(200).json({
				status: "Success",
				data: deletedCategory,
			});
		} else {
			res.status(404).json({ message: "Category not found" });
		}
	} catch (error) {
		res.status(500).json({ message: "Internal server error" });
	}
};
