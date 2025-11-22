import express from "express";
import Stripe from "stripe";

const router = express.Router();
const stripe = new Stripe(
  process.env.STRIPE_SECRET_KEY 
);

router.post("/create-session", async (req, res) => {
  const { cartItems, userId, totalAmount, addressInfo } = req.body;

  if (!cartItems?.length || !userId || !addressInfo?.addressId || !totalAmount) {
    return res.status(400).json({ success: false, message: "Missing required fields" });
  }

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: cartItems.map(item => ({
        price_data: {
          currency: "usd",
          product_data: { name: item.title },
          unit_amount: Math.round((item.salePrice || item.price) * 100),
        },
        quantity: item.quantity,
      })),
      mode: "payment",
      success_url: `http://localhost:5173/shop/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `http://localhost:5173/shop/checkout`,
    });

    // ✅ Return session URL instead of ID
    res.status(201).json({ success: true, url: session.url });
  } catch (err) {
    console.error("Stripe checkout session error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
});

export default router;
