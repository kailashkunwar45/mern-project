// routes/cart-routes.js
import express from "express";
import {
  addToCart,
  fetchCartItems,
  updateCartItemQty,
  deleteCartItem,
  clearCart,
} from "../../controllers/shop/cart-controller.js";

const router = express.Router();

router.post("/add", addToCart);
router.get("/get/:userId", fetchCartItems);
router.put("/update-cart", updateCartItemQty);
router.delete("/:cartId/:productId", deleteCartItem);
router.delete("/clear/:cartId", clearCart);

export default router;
