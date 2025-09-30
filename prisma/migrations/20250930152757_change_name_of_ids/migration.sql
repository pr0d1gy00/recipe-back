/*
  Warnings:

  - The primary key for the `compra` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id_compra` on the `compra` table. All the data in the column will be lost.
  - You are about to drop the column `id_ingrediente` on the `compra` table. All the data in the column will be lost.
  - The primary key for the `ingrediente` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id_ingrediente` on the `ingrediente` table. All the data in the column will be lost.
  - The primary key for the `ingredientereceta` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id_ingrediente` on the `ingredientereceta` table. All the data in the column will be lost.
  - You are about to drop the column `id_receta` on the `ingredientereceta` table. All the data in the column will be lost.
  - The primary key for the `receta` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id_receta` on the `receta` table. All the data in the column will be lost.
  - Added the required column `compraId` to the `Compra` table without a default value. This is not possible if the table is not empty.
  - Added the required column `ingredienteId` to the `Compra` table without a default value. This is not possible if the table is not empty.
  - Added the required column `id` to the `Ingrediente` table without a default value. This is not possible if the table is not empty.
  - Added the required column `ingredienteId` to the `IngredienteReceta` table without a default value. This is not possible if the table is not empty.
  - Added the required column `recetaId` to the `IngredienteReceta` table without a default value. This is not possible if the table is not empty.
  - Added the required column `id` to the `Receta` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `compra` DROP FOREIGN KEY `Compra_id_ingrediente_fkey`;

-- DropForeignKey
ALTER TABLE `ingredientereceta` DROP FOREIGN KEY `IngredienteReceta_id_ingrediente_fkey`;

-- DropForeignKey
ALTER TABLE `ingredientereceta` DROP FOREIGN KEY `IngredienteReceta_id_receta_fkey`;

-- DropIndex
DROP INDEX `Compra_id_ingrediente_fkey` ON `compra`;

-- DropIndex
DROP INDEX `IngredienteReceta_id_receta_fkey` ON `ingredientereceta`;

-- AlterTable
ALTER TABLE `compra` DROP PRIMARY KEY,
    DROP COLUMN `id_compra`,
    DROP COLUMN `id_ingrediente`,
    ADD COLUMN `compraId` INTEGER NOT NULL AUTO_INCREMENT,
    ADD COLUMN `ingredienteId` INTEGER NOT NULL,
    ADD PRIMARY KEY (`compraId`);

-- AlterTable
ALTER TABLE `ingrediente` DROP PRIMARY KEY,
    DROP COLUMN `id_ingrediente`,
    ADD COLUMN `id` INTEGER NOT NULL AUTO_INCREMENT,
    ADD PRIMARY KEY (`id`);

-- AlterTable
ALTER TABLE `ingredientereceta` DROP PRIMARY KEY,
    DROP COLUMN `id_ingrediente`,
    DROP COLUMN `id_receta`,
    ADD COLUMN `ingredienteId` INTEGER NOT NULL,
    ADD COLUMN `recetaId` INTEGER NOT NULL,
    ADD PRIMARY KEY (`ingredienteId`, `recetaId`);

-- AlterTable
ALTER TABLE `receta` DROP PRIMARY KEY,
    DROP COLUMN `id_receta`,
    ADD COLUMN `id` INTEGER NOT NULL AUTO_INCREMENT,
    ADD PRIMARY KEY (`id`);

-- AddForeignKey
ALTER TABLE `IngredienteReceta` ADD CONSTRAINT `IngredienteReceta_ingredienteId_fkey` FOREIGN KEY (`ingredienteId`) REFERENCES `Ingrediente`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `IngredienteReceta` ADD CONSTRAINT `IngredienteReceta_recetaId_fkey` FOREIGN KEY (`recetaId`) REFERENCES `Receta`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Compra` ADD CONSTRAINT `Compra_ingredienteId_fkey` FOREIGN KEY (`ingredienteId`) REFERENCES `Ingrediente`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
