import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const getAllUnits = async () => {
	return await prisma.unit.findMany();
}
export const getUnitById = async (id
: number) => {
	return await prisma.unit.findUnique({
		where: { id }
	});
}
export const createUnit = async (data: { name: string, abbreviation: string }) => {
	return await prisma.unit.create({
		data: { name: data.name,
			abbreviation: data.abbreviation
		 }
	});
}
export const updateUnit = async (data: { id: number, name: string, abbreviation: string }) => {
	return await prisma.unit.update({
		where: { id: data.id },
		data: { name: data.name,
			abbreviation: data.abbreviation
		}
	});
}
export const deleteUnit = async (id: number) => {
	return await prisma.unit.delete({
		where: { id }
	});
}
