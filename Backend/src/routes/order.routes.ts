import { Router } from "express";
import {
  createOrder,
  averageOrderValue,
  customersWithNoOrders,
  topCustomerByItems,
  top10Customers,
  customersWith5Orders,
  percentageMoreThan1Order,
  earliestOrder
} from "../controllers/order.controller";

import { auth } from "../middleware/auth";

const router = Router();

// Create order
router.post("/", auth, createOrder);

// Analytics
router.get("/avg-value", auth, averageOrderValue);
router.get("/no-orders", auth, customersWithNoOrders);
router.get("/top-items", auth, topCustomerByItems);
router.get("/top-10", auth, top10Customers);
router.get("/5-orders", auth, customersWith5Orders);
router.get("/percentage", auth, percentageMoreThan1Order);
router.get("/earliest", auth, earliestOrder);

export default router;
