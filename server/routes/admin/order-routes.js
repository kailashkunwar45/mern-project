// server/routes/admin/orders-routes.js

import express from "express";
import { 
  getAllOrdersOfAllUsers, 
  getOrderDetailsForAdmin, 
  updateOrderStatus,
  deleteOrder
} from "../../controllers/admin/order-controller.js";

const router = express.Router();

// Get all orders (admin)
router.get("/get", getAllOrdersOfAllUsers);

// Get single order details by ID (admin)
router.get("/details/:id", getOrderDetailsForAdmin);

// Update order status by ID (admin)
router.put("/update/:id", updateOrderStatus);

// Delete order by ID (admin)
router.delete("/delete/:id", deleteOrder);

export default router;
