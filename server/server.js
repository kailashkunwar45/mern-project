import express from "express";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";



import authRouter from "./routes/auth/auth-routes.js";
import adminProductsRouter from "./routes/admin/products-routes.js";
import adminOrdersRouter from "./routes/admin/order-routes.js"; 
import shopProductsRouter from "./routes/shop/products-routes.js";
import shopCartRouter from "./routes/shop/cart-routes.js";
import shopAddressRouter from "./routes/shop/address-routes.js";
import shopOrderRouter from "./routes/shop/order-routes.js";
import shopSearchRouter from "./routes/shop/search-routes.js";
import stripeRoutes from "./routes/shop/stripe-routes.js";
import commonFeatureRouter from "./routes/common/features-routes.js";


dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;


app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "DELETE", "PUT"],
  allowedHeaders: ["Content-Type", "Authorization", "Cache-Control", "Expires", "Pragma"],
  credentials: true,
}));
app.use(cookieParser());
app.use(express.json());


mongoose.connect(process.env.MONGO_URI || "mongodb+srv://kailashkunwar10:pass10000@clusterk.jo6p2zn.mongodb.net/Shop")
  .then(() => console.log("MongoDB connected"))
  .catch((error) => console.error("MongoDB connection error:", error));


app.use("/api/auth", authRouter);
app.use("/api/admin/products", adminProductsRouter);
app.use("/api/admin/orders", adminOrdersRouter); 
app.use("/api/shop/products", shopProductsRouter);
app.use("/api/shop/cart", shopCartRouter);
app.use("/api/shop/address", shopAddressRouter);
app.use("/api/shop/orders", shopOrderRouter);
app.use("/api/shop/stripe", stripeRoutes),
app.use("/api/shop/search", shopSearchRouter),
app.use("/api/common/feature", commonFeatureRouter)



app.get("/", (req, res) => res.send("Server is running!"));


app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
