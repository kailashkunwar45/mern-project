// import express from "express";
// import {
  
//   getAllOrdersByUser,
//   getOrderDetails,
//   capturePayment,
//   createStripeCheckoutSession,
//   createOrder, // <-- new import
// } from "../../controllers/shop/order-controller.js";

// const router = express.Router();

// router.post("/create", createOrder);
// router.post("/capture", capturePayment);
// router.get("/list/:userId", getAllOrdersByUser);
// router.get("/details/:id", getOrderDetails);

// // NEW: Stripe hosted checkout session
// router.post("/stripe-checkout-session", createStripeCheckoutSession);

// export default router;



import express from "express";
import {
  createOrder,
  capturePayment,
  getAllOrdersByUser,
  getOrderDetails,
  createStripeCheckoutSession,
  createCODOrder,
} from "../../controllers/shop/order-controller.js"; // ✅ corrected file name

const router = express.Router();

// Stripe PaymentIntent
router.post("/create", createOrder);

// Capture payment
router.post("/capture", capturePayment);

// Get all orders for user
router.get("/list/:userId", getAllOrdersByUser);

// Get single order
router.get("/details/:id", getOrderDetails);

// Stripe Checkout session
router.post("/stripe-checkout-session", createStripeCheckoutSession);

// Cash on Delivery
router.post("/cod", createCODOrder);

export default router;
