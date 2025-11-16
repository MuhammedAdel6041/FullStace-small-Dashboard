import { Router } from "express";
import { addProduct, revenueByCategory, itemsSold, getAllProducts } from "../controllers/product.controller";
import { auth } from "../middleware/auth";

const router = Router();

// Only logged in users can access product endpoints
router.post("/", auth, addProduct);
router.get("/revenue", auth, revenueByCategory);
router.get("/items-sold", auth, itemsSold);
router.get("/allProducts", auth, getAllProducts)
export default router;
