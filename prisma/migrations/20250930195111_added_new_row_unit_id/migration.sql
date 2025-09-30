/*
  Warnings:

  - Added the required column `unitId` to the `IngredientRecipe` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `ingredientrecipe` ADD COLUMN `unitId` INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE `IngredientRecipe` ADD CONSTRAINT `IngredientRecipe_unitId_fkey` FOREIGN KEY (`unitId`) REFERENCES `unit`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
