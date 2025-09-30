-- CreateTable
CREATE TABLE `Ingrediente` (
    `id_ingrediente` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(191) NOT NULL,
    `unidad_medida` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`id_ingrediente`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Receta` (
    `id_receta` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(191) NOT NULL,
    `descripcion` VARCHAR(191) NOT NULL,
    `categoria` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`id_receta`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `IngredienteReceta` (
    `id_ingrediente` INTEGER NOT NULL,
    `id_receta` INTEGER NOT NULL,
    `cantidad` DECIMAL(10, 2) NOT NULL,

    PRIMARY KEY (`id_ingrediente`, `id_receta`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Compra` (
    `id_compra` INTEGER NOT NULL AUTO_INCREMENT,
    `id_ingrediente` INTEGER NOT NULL,
    `fecha_compra` DATE NOT NULL,
    `cantidad` DECIMAL(10, 2) NOT NULL,

    PRIMARY KEY (`id_compra`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `IngredienteReceta` ADD CONSTRAINT `IngredienteReceta_id_ingrediente_fkey` FOREIGN KEY (`id_ingrediente`) REFERENCES `Ingrediente`(`id_ingrediente`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `IngredienteReceta` ADD CONSTRAINT `IngredienteReceta_id_receta_fkey` FOREIGN KEY (`id_receta`) REFERENCES `Receta`(`id_receta`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Compra` ADD CONSTRAINT `Compra_id_ingrediente_fkey` FOREIGN KEY (`id_ingrediente`) REFERENCES `Ingrediente`(`id_ingrediente`) ON DELETE RESTRICT ON UPDATE CASCADE;
