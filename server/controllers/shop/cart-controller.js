// controllers/shop/cart-controller.js
import Cart from "../../models/Cart.js";
import Product from "../../models/Product.js";

// -----------------------------
// Add to cart
// -----------------------------
export const addToCart = async (req, res) => {
  console.log("Add to cart request body:", req.body);
  try {
    const { cartId, userId, productId, quantity } = req.body;

    if (!userId || !productId || quantity <= 0)
      return res.status(400).json({ success: false, message: "Invalid data" });

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });

    let cart;
    if (cartId) {
      cart = await Cart.findById(cartId);
    }
    if (!cart) {
      cart = await Cart.findOne({ userId });
      if (!cart) cart = new Cart({ userId, items: [] });
    }

    const index = cart.items.findIndex((item) => item.productId.toString() === productId);
    if (index === -1) cart.items.push({ productId, quantity });
    else cart.items[index].quantity += quantity;

    await cart.save();
    await cart.populate({ path: "items.productId", select: "image title price salePrice" });

    const items = cart.items.map((item) => ({
      productId: item.productId._id,
      image: item.productId.image,
      title: item.productId.title,
      price: item.productId.price,
      salePrice: item.productId.salePrice,
      quantity: item.quantity,
      cartId: cart._id, // send cartId for frontend
    }));

    res.status(200).json({ success: true, message: "Product added", data: items });
  } catch (err) {
    console.error("Add to cart error:", err);
    res.status(500).json({ success: false, message: "Server error adding cart" });
  }
};

// -----------------------------
// Fetch cart items
// -----------------------------
export const fetchCartItems = async (req, res) => {
  try {
    const { userId } = req.params;
    const cart = await Cart.findOne({ userId }).populate({
      path: "items.productId",
      select: "image title price salePrice",
    });

    if (!cart) return res.status(200).json({ success: true, data: [] });

    const items = cart.items.map((item) => ({
      productId: item.productId._id,
      image: item.productId.image,
      title: item.productId.title,
      price: item.productId.price,
      salePrice: item.productId.salePrice,
      quantity: item.quantity,
      cartId: cart._id,
    }));

    res.status(200).json({ success: true, data: items });
  } catch (err) {
    console.error("Fetch cart error:", err);
    res.status(500).json({ success: false, message: "Server error fetching cart" });
  }
};

// -----------------------------
// Update cart item quantity
// -----------------------------
export const updateCartItemQty = async (req, res) => {
  try {
    const { cartId, productId, quantity } = req.body;
    if (!cartId || !productId || quantity <= 0)
      return res.status(400).json({ success: false, message: "Invalid data" });

    const cart = await Cart.findById(cartId);
    if (!cart) return res.status(404).json({ success: false, message: "Cart not found" });

    const index = cart.items.findIndex((item) => item.productId.toString() === productId);
    if (index === -1) return res.status(404).json({ success: false, message: "Cart item not present" });

    cart.items[index].quantity = quantity;
    await cart.save();

    await cart.populate({ path: "items.productId", select: "image title price salePrice" });
    const items = cart.items.map((item) => ({
      productId: item.productId._id,
      image: item.productId.image,
      title: item.productId.title,
      price: item.productId.price,
      salePrice: item.productId.salePrice,
      quantity: item.quantity,
      cartId: cart._id,
    }));

    res.status(200).json({ success: true, data: items });
  } catch (err) {
    console.error("Update cart error:", err);
    res.status(500).json({ success: false, message: "Server error updating cart" });
  }
};

// -----------------------------
// Delete specific cart item
// -----------------------------
export const deleteCartItem = async (req, res) => {
  try {
    const { cartId, productId } = req.params;
    const cart = await Cart.findById(cartId).populate({ path: "items.productId", select: "image title price salePrice" });
    if (!cart) return res.status(404).json({ success: false, message: "Cart not found" });

    cart.items = cart.items.filter((item) => item.productId._id.toString() !== productId);
    await cart.save();

    const items = cart.items.map((item) => ({
      productId: item.productId._id,
      image: item.productId.image,
      title: item.productId.title,
      price: item.productId.price,
      salePrice: item.productId.salePrice,
      quantity: item.quantity,
      cartId: cart._id,
    }));

    res.status(200).json({ success: true, data: items });
  } catch (err) {
    console.error("Delete cart item error:", err);
    res.status(500).json({ success: false, message: "Server error deleting item" });
  }
};

// -----------------------------
// Clear cart by cartId
// -----------------------------
export const clearCart = async (req, res) => {
  try {
    const { cartId } = req.params;
    if (!cartId) return res.status(400).json({ success: false, message: "Cart ID required" });

    const cart = await Cart.findById(cartId);
    if (!cart) return res.status(404).json({ success: false, message: "Cart not found" });

    cart.items = [];
    await cart.save();

    res.status(200).json({ success: true, message: "Cart cleared", data: [] });
  } catch (err) {
    console.error("Clear cart error:", err);
    res.status(500).json({ success: false, message: "Server error clearing cart" });
  }
};
