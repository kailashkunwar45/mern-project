import express from "express";
import {
  getFilteredProducts,
  getProductDetails,
} from "../../controllers/shop/products-controller.js";

const router = express.Router();

// Get filtered products
router.get("/get", getFilteredProducts);

// Get product details by ID
router.get("/get/:id", getProductDetails);

export default router;
