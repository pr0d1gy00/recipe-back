import { Router } from "express";
import { fetchAllPurchases, createNewPurchase} from "../controllers/purchase.controller";

const router = Router();

router.get("/purchases", fetchAllPurchases);
router.post("/purchases", createNewPurchase);

export default router;