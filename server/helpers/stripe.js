// helpers/stripe.js
import Stripe from "stripe";

// ⚠️ Hardcoded secret key (for testing only)
const stripe = new Stripe(
process.env.STRIPE_SECRET_KEY 
);

export const createPaymentIntent = async (amount) => {
  // amount is in USD, convert to cents
  try {
    return await stripe.paymentIntents.create({
      amount: Math.round(amount * 100),
      currency: "usd",
      payment_method_types: ["card"],
    });
  } catch (error) {
    console.error("Stripe createPaymentIntent error:", error);
    throw error;
  }
};

export const retrievePaymentIntent = async (paymentIntentId) => {
  try {
    return await stripe.paymentIntents.retrieve(paymentIntentId);
  } catch (error) {
    console.error("Stripe retrievePaymentIntent error:", error);
    throw error;
  }
};
