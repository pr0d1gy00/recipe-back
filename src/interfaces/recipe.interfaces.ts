export interface RecipeData {
    name: string;
    description: string;
    categoryId: number;
    ingredients: IngredientAmount[];
}

export interface IngredientAmount {
    ingredientId: number;
    quantity: number | string;
    unitId: number;
}