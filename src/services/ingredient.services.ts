import { PrismaClient } from "@prisma/client";
import { IngredientProps } from "../interfaces/ingredients.interface";

const prisma = new PrismaClient();

export const getAllIngredients = async () => {
	return await prisma.ingredient.findMany(
		{ include: { unit: true } }
	);
}
export const getIngredientById = async (id: number) => {
	return await prisma.ingredient.findUnique({
		where: { id }
	});
}
export const createIngredient = async (data: IngredientProps) => {

	return await prisma.ingredient.create({
		data: { name: data.name, unitId: parseInt(data.unit) }
	});
}
export const updateIngredient = async (data: IngredientProps) => {
	return await prisma.ingredient.update({
		where: { id: data.id },
		data: { name: data.name, unitId: parseInt(data.unit) }
	});
}
export const deleteIngredient = async (id: number) => {
	return await prisma.ingredient.delete({
		where: { id }
	});
}
