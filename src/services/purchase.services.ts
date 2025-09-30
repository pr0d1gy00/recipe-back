import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const getAllPurchases = async () => {
	return await prisma.purchase.findMany()
}
export const addPurchase = async (data: { ingredientId: number, quantity: number, date: string }) => {
	console.log(data)
	return await prisma.purchase.create({
		data: { ingredientId: data.ingredientId, quantity: data.quantity, date: new Date(data.date) }
	});
}
