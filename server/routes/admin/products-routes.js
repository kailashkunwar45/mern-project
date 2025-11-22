import express from "express";
import {
  handleImageUpload,
  addProduct,
  editProduct,
  fetchAllProducts,
  deleteProduct,
} from "../../controllers/admin/products-controller.js";
import { upload } from "../../helpers/cloudinary.js";

const router = express.Router();

// Upload image
router.post("/upload-image", upload.single("image"), handleImageUpload);

// Add product (use FormData for image upload)
router.post("/add", upload.single("image"), addProduct);

// Edit product
router.put("/edit/:id", editProduct);

// Delete product
router.delete("/delete/:id", deleteProduct);

// Get all products
router.get("/get", fetchAllProducts);

export default router;
