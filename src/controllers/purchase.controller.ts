import { Request,Response } from "express";
import { addPurchase,getAllPurchases } from "../services/purchase.services";


export const fetchAllPurchases = async (req: Request, res: Response) => {
	const purchases = await getAllPurchases();
	res.json(purchases);
};

export const createNewPurchase = async (req: Request, res: Response) => {
	const data = req.body;
	const newRecipe = await addPurchase(data);
	res.status(201).json(newRecipe);
};