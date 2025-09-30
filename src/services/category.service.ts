import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const getAllCategories = async () => {
	return await prisma.category.findMany();
}
export const getCategoryById = async (id: number) => {
	return await prisma.category.findUnique({
		where: { id }
	});
}
export const createCategory = async (data: { name: string }) => {
	return await prisma.category.create({
		data: { name: data.name }
	});
}
export const updateCategory = async (data: { id: number, name: string }) => {
	return await prisma.category.update({
		where: { id: data.id },
		data: { name: data.name }
	});
}
export const deleteCategory = async (id: number) => {
	return await prisma.category.delete({
		where: { id }
	});
}