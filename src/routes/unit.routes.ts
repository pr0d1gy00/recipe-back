import { Router } from "express";

import { fetchAllUnits, fetchUnitById, addUnit, editUnit, removeUnit } from "../controllers/unit.controller";
const router = Router();

router.get("/units", fetchAllUnits);
router.get("/units/:id", fetchUnitById);
router.post("/units", addUnit);
router.put("/units/:id", editUnit);
router.delete("/units/:id", removeUnit);
export default router;
