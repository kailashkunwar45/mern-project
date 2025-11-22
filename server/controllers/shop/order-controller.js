// // controllers/shop/orders-controller.js
// import Stripe from "stripe";
// import Order from "../../models/Order.js";
// import Cart from "../../models/Cart.js";
// import Product from "../../models/Product.js";

// // ----------------------
// // Stripe instance
// // ----------------------
// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "REMOVED");

// // ----------------------
// // 1️⃣ Create PaymentIntent-based order
// // ----------------------
// export const createOrder = async (req, res) => {
//   try {
//     console.log("===== CREATE ORDER REQUEST BODY =====");
//     console.log(req.body);

//     const { userId, cartItems, addressInfo, cartId, totalAmount, paymentMethod } = req.body;

//     // Validate required fields
//     if (!userId || !cartId || !cartItems?.length || !totalAmount || !addressInfo?.addressId) {
//       console.log("Missing required fields!");
//       return res.status(400).json({
//         success: false,
//         message: "Missing required fields: userId, cartId, cartItems, totalAmount, or addressInfo.addressId",
//         body: req.body
//       });
//     }

//     console.log("Creating Stripe PaymentIntent...");
//     const paymentIntent = await stripe.paymentIntents.create({
//       amount: Math.round(totalAmount * 100),
//       currency: "usd",
//       payment_method_types: ["card"],
//     });
//     console.log("PaymentIntent created:", paymentIntent.id);

//     const newlyCreatedOrder = new Order({
//       userId,
//       cartId,
//       cartItems,
//       addressInfo,
//       orderStatus: "pending",
//       paymentMethod,
//       paymentStatus: "pending",
//       totalAmount,
//       orderDate: new Date(),
//       orderUpdateDate: new Date(),
//       paymentId: paymentIntent.id,
//     });

//     await newlyCreatedOrder.save();
//     console.log("Order saved:", newlyCreatedOrder._id);

//     res.status(201).json({
//       success: true,
//       clientSecret: paymentIntent.client_secret,
//       orderId: newlyCreatedOrder._id,
//     });
//   } catch (err) {
//     console.error("===== CREATE ORDER ERROR =====");
//     console.error(err);
//     const errorMessage = err.raw?.message || err.message || "Unknown error";
//     res.status(500).json({ success: false, message: "Some error occurred!", error: errorMessage });
//   }
// };

// // ----------------------
// // 2️⃣ Stripe-hosted Checkout session
// // ----------------------
// export const createStripeCheckoutSession = async (req, res) => {
//   try {
//     const { userId, cartItems, addressInfo, totalAmount } = req.body;

//     if (!userId || !cartItems?.length || !totalAmount || !addressInfo?.addressId) {
//       return res.status(400).json({
//         success: false,
//         message: "Missing required fields",
//         body: req.body
//       });
//     }

//     const newlyCreatedOrder = new Order({
//       userId,
//       cartItems,
//       addressInfo,
//       orderStatus: "pending",
//       paymentMethod: "stripe",
//       paymentStatus: "pending",
//       totalAmount,
//       orderDate: new Date(),
//       orderUpdateDate: new Date(),
//     });

//     await newlyCreatedOrder.save();

//     const session = await stripe.checkout.sessions.create({
//       payment_method_types: ["card"],
//       line_items: cartItems.map((item) => ({
//         price_data: {
//           currency: "usd",
//           product_data: { name: item.title },
//           unit_amount: Math.round((item.salePrice || item.price) * 100),
//         },
//         quantity: item.quantity,
//       })),
//       mode: "payment",
//    success_url: `http://localhost:5173/payment-success?session_id={CHECKOUT_SESSION_ID}&redirect_status=succeeded`,
//   cancel_url: `http://localhost:5173/shop/checkout`,
//     });

//     res.status(201).json({ url: session.url, orderId: newlyCreatedOrder._id });
//   } catch (err) {
//     console.error("Stripe checkout session error:", err);
//     const errorMessage = err.raw?.message || err.message || "Unknown error";
//     res.status(500).json({ success: false, message: "Failed to create Stripe session", error: errorMessage });
//   }
// };

// // ----------------------
// // 3️⃣ Capture payment
// // ----------------------
// export const capturePayment = async (req, res) => {
//   try {
//     const { paymentIntentId, orderId } = req.body;

//     const order = await Order.findById(orderId);
//     if (!order) return res.status(404).json({ success: false, message: "Order not found" });

//     if (paymentIntentId) {
//       const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
//       if (paymentIntent.status !== "succeeded") {
//         return res.status(400).json({ success: false, message: "Payment not completed" });
//       }
//     }

//     order.paymentStatus = "paid";
//     order.orderStatus = "confirmed";

//     for (let item of order.cartItems) {
//       const product = await Product.findById(item.productId);
//       if (!product) return res.status(404).json({ success: false, message: `Product not found: ${item.title}` });
//       if (product.totalStock < item.quantity) return res.status(400).json({ success: false, message: `Not enough stock for product ${product.title}` });
//       product.totalStock -= item.quantity;
//       await product.save();
//     }

//     await Cart.findByIdAndDelete(order.cartId);
//     await order.save();

//     res.status(200).json({ success: true, message: "Order confirmed", data: order });
//   } catch (err) {
//     console.error("capturePayment error:", err);
//     const errorMessage = err.raw?.message || err.message || "Unknown error";
//     res.status(500).json({ success: false, message: "Some error occurred!", error: errorMessage });
//   }
// };

// // ----------------------
// // 4️⃣ Get all orders by user
// // ----------------------
// export const getAllOrdersByUser = async (req, res) => {
//   try {
//     const { userId } = req.params;
//     const orders = await Order.find({ userId });
//     if (!orders.length) return res.status(404).json({ success: false, message: "No orders found!" });
//     res.status(200).json({ success: true, data: orders });
//   } catch (err) {
//     console.error("getAllOrdersByUser error:", err);
//     const errorMessage = err.raw?.message || err.message || "Unknown error";
//     res.status(500).json({ success: false, message: "Some error occurred!", error: errorMessage });
//   }
// };

// // ----------------------
// // 5️⃣ Get single order details
// // ----------------------
// export const getOrderDetails = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const order = await Order.findById(id);
//     if (!order) return res.status(404).json({ success: false, message: "Order not found!" });
//     res.status(200).json({ success: true, data: order });
//   } catch (err) {
//     console.error("getOrderDetails error:", err);
//     const errorMessage = err.raw?.message || err.message || "Unknown error";
//     res.status(500).json({ success: false, message: "Some error occurred!", error: errorMessage });
//   }
// };


import Stripe from "stripe";
import Order from "../../models/Order.js";
import Cart from "../../models/Cart.js";
import Product from "../../models/Product.js";

// ----------------------
// Stripe instance
// ----------------------
const stripe = new Stripe(
  process.env.STRIPE_SECRET_KEY 
   
);

// ----------------------
// 1️⃣ Create PaymentIntent-based order
// ----------------------
export const createOrder = async (req, res) => {
  try {
    const { userId, cartItems, addressInfo, cartId, totalAmount, paymentMethod } =
      req.body;

    if (!userId || !cartId || !cartItems?.length || !totalAmount || !addressInfo?.addressId) {
      return res.status(400).json({
        success: false,
        message:
          "Missing required fields: userId, cartId, cartItems, totalAmount, or addressInfo.addressId",
      });
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(totalAmount * 100),
      currency: "usd",
      payment_method_types: ["card"],
    });

    const newlyCreatedOrder = new Order({
      userId,
      cartId,
      cartItems,
      addressInfo,
      orderStatus: "pending",
      paymentMethod,
      paymentStatus: "pending",
      totalAmount,
      orderDate: new Date(),
      orderUpdateDate: new Date(),
      paymentId: paymentIntent.id,
    });

    await newlyCreatedOrder.save();

    res.status(201).json({
      success: true,
      clientSecret: paymentIntent.client_secret,
      orderId: newlyCreatedOrder._id,
    });
  } catch (err) {
    console.error("createOrder error:", err);
    const errorMessage = err.raw?.message || err.message || "Unknown error";
    res.status(500).json({ success: false, message: "Some error occurred!", error: errorMessage });
  }
};

// ----------------------
// 2️⃣ Stripe-hosted Checkout session
// ----------------------
export const createStripeCheckoutSession = async (req, res) => {
  try {
    const { userId, cartItems, addressInfo, totalAmount } = req.body;

    if (!userId || !cartItems?.length || !totalAmount || !addressInfo?.addressId) {
      return res.status(400).json({ success: false, message: "Missing required fields" });
    }

    const newlyCreatedOrder = new Order({
      userId,
      cartItems,
      addressInfo,
      orderStatus: "pending",
      paymentMethod: "stripe",
      paymentStatus: "pending",
      totalAmount,
      orderDate: new Date(),
      orderUpdateDate: new Date(),
    });

    await newlyCreatedOrder.save();

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: cartItems.map((item) => ({
        price_data: {
          currency: "usd",
          product_data: { name: item.title },
          unit_amount: Math.round((item.salePrice || item.price) * 100),
        },
        quantity: item.quantity,
      })),
      mode: "payment",
      success_url: `http://localhost:5173/payment-success?session_id={CHECKOUT_SESSION_ID}&redirect_status=succeeded`,
      cancel_url: `http://localhost:5173/shop/checkout`,
    });

    res.status(201).json({ url: session.url, orderId: newlyCreatedOrder._id });
  } catch (err) {
    console.error("createStripeCheckoutSession error:", err);
    const errorMessage = err.raw?.message || err.message || "Unknown error";
    res.status(500).json({ success: false, message: "Failed to create Stripe session", error: errorMessage });
  }
};

// ----------------------
// 3️⃣ Capture payment
// ----------------------
export const capturePayment = async (req, res) => {
  try {
    const { paymentIntentId, orderId } = req.body;

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });

    if (paymentIntentId) {
      const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
      if (paymentIntent.status !== "succeeded") {
        return res.status(400).json({ success: false, message: "Payment not completed" });
      }
    }

    order.paymentStatus = "paid";
    order.orderStatus = "confirmed";

    for (let item of order.cartItems) {
      const product = await Product.findById(item.productId);
      if (!product) return res.status(404).json({ success: false, message: `Product not found: ${item.title}` });
      if (product.totalStock < item.quantity) return res.status(400).json({ success: false, message: `Not enough stock for product ${product.title}` });
      product.totalStock -= item.quantity;
      await product.save();
    }

    await Cart.findByIdAndDelete(order.cartId);
    await order.save();

    res.status(200).json({ success: true, message: "Order confirmed", data: order });
  } catch (err) {
    console.error("capturePayment error:", err);
    const errorMessage = err.raw?.message || err.message || "Unknown error";
    res.status(500).json({ success: false, message: "Some error occurred!", error: errorMessage });
  }
};

// ----------------------
// 4️⃣ Get all orders by user
// ----------------------
export const getAllOrdersByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const orders = await Order.find({ userId });
    if (!orders.length) return res.status(404).json({ success: false, message: "No orders found!" });
    res.status(200).json({ success: true, data: orders });
  } catch (err) {
    console.error("getAllOrdersByUser error:", err);
    const errorMessage = err.raw?.message || err.message || "Unknown error";
    res.status(500).json({ success: false, message: "Some error occurred!", error: errorMessage });
  }
};

// ----------------------
// 5️⃣ Get single order details
// ----------------------
export const getOrderDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const order = await Order.findById(id);
    if (!order) return res.status(404).json({ success: false, message: "Order not found!" });
    res.status(200).json({ success: true, data: order });
  } catch (err) {
    console.error("getOrderDetails error:", err);
    const errorMessage = err.raw?.message || err.message || "Unknown error";
    res.status(500).json({ success: false, message: "Some error occurred!", error: errorMessage });
  }
};

// ----------------------
// 6️⃣ Cash on Delivery Order
// ----------------------
export const createCODOrder = async (req, res) => {
  try {
    const { userId, cartItems, addressInfo, totalAmount, cartId } = req.body;

    if (!userId || !cartItems?.length || !totalAmount || !addressInfo?.addressId) {
      return res.status(400).json({ success: false, message: "Missing required fields" });
    }

    const newOrder = new Order({
      userId,
      cartId,
      cartItems,
      addressInfo,
      orderStatus: "processing",
      paymentMethod: "COD",
      paymentStatus: "pending",
      totalAmount,
      orderDate: new Date(),
      orderUpdateDate: new Date(),
    });

    await newOrder.save();

    // Delete cart items
    await Cart.findByIdAndDelete(cartId);

    res.status(201).json({ success: true, message: "COD order placed", order: newOrder });
  } catch (err) {
    console.error("createCODOrder error:", err);
    const errorMessage = err.raw?.message || err.message || "Unknown error";
    res.status(500).json({ success: false, message: "Failed to place COD order", error: errorMessage });
  }
};
