import { PrismaClient, Prisma } from '@prisma/client';
import { RecipeData } from '../interfaces/recipe.interfaces';

const prisma = new PrismaClient();

// Obtener todas las recetas con su categoría e ingredientes
export const getAllRecipes = async () => {
    return await prisma.recipe.findMany({
        include: {
            category: true,
            ingredients: {
                include: {
                    ingredient: {
                        include: {
                            unit: true,
                        },
                    },
                },
            },
        },
    });
};

// Obtener una receta por su ID con su categoría e ingredientes
export const getRecipeById = async (id: number) => {
    return await prisma.recipe.findUnique({
        where: { id },
        include: {
            category: true,
            ingredients: {
                include: {
                    ingredient: {
                        include: {
                            unit: true,
                        },
                    },
                },
            },
        },
    });
};

// Crear una nueva receta junto con sus ingredientes
export const createRecipe = async (data: RecipeData) => {
    const { name, description, categoryId, ingredients } = data;
    console.log(ingredients)
    return await prisma.recipe.create({
        data: {
            name,
            description,
            categoryId,
            ingredients: {
                create: ingredients.map((ing) => ({
                    ingredientId: ing.ingredientId,
                    quantity: new Prisma.Decimal(ing.quantity),
                    unitId: ing.unitId,
                })),
            },
        },
        include: {
            ingredients: true,
        },
    });
};

// Actualizar una receta, incluyendo sus ingredientes
export const updateRecipe = async (id: number, data: RecipeData) => {
    const { name, description, categoryId, ingredients } = data;

    // Usamos una transacción para asegurar que ambas operaciones (borrar y crear) se completen con éxito
    const [, updatedRecipe] = await prisma.$transaction([
        // 1. Borramos los ingredientes antiguos de la receta
        prisma.ingredientRecipe.deleteMany({
            where: { recipeId: id },
        }),
        // 2. Actualizamos la receta y creamos las nuevas conexiones con los ingredientes
        prisma.recipe.update({
            where: { id },
            data: {
                name,
                description,
                categoryId,
                ingredients: {
                    create: ingredients.map((ing) => ({
                        ingredientId: ing.ingredientId,
                        quantity: new Prisma.Decimal(ing.quantity),
                        unitId: ing.unitId,
                    })),
                },
            },
            include: {
                category: true,
                ingredients: {
                    include: {
                        ingredient: {
                            include: {
                                unit: true,
                            },
                        },
                    },
                },
            },
        }),
    ]);

    return updatedRecipe;
};

// Eliminar una receta
export const deleteRecipe = async (id: number) => {
    // Prisma se encargará de borrar en cascada las entradas en IngredientRecipe
    return await prisma.recipe.delete({
        where: { id },
    });
};