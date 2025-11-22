import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Load cart from localStorage
const persistedCartItems = localStorage.getItem("cartItems")
  ? JSON.parse(localStorage.getItem("cartItems"))
  : [];

const initialState = {
  cartItems: { items: persistedCartItems }, // wrap array in items object
  cartId: persistedCartItems.length ? persistedCartItems[0]?.cartId || null : null, // fix cartId
  isLoading: false,
};

// ------------------------
// Async Thunks
// ------------------------
export const addToCart = createAsyncThunk(
  "cart/addToCart",
  async ({ userId, productId, quantity, cartId }) => {
    const response = await axios.post("http://localhost:5000/api/shop/cart/add", {
      userId,
      productId,
      quantity,
      cartId,
    });
    return response.data.data; // array of items
  }
);

export const fetchCartItems = createAsyncThunk(
  "cart/fetchCartItems",
  async (userId) => {
    const response = await axios.get(`http://localhost:5000/api/shop/cart/get/${userId}`);
    return response.data.data; // array of items
  }
);

export const deleteCartItem = createAsyncThunk(
  "cart/deleteCartItem",
  async ({ cartId, productId }) => {
    const response = await axios.delete(`http://localhost:5000/api/shop/cart/${cartId}/${productId}`);
    return response.data.data;
  }
);

export const updateCartQuantity = createAsyncThunk(
  "cart/updateCartQuantity",
  async ({ cartId, productId, quantity }) => {
    const response = await axios.put("http://localhost:5000/api/shop/cart/update-cart", {
      cartId,
      productId,
      quantity,
    });
    return response.data.data;
  }
);

export const clearCartById = createAsyncThunk(
  "cart/clearCartById",
  async ({ cartId }) => {
    const response = await axios.delete(`http://localhost:5000/api/shop/cart/clear/${cartId}`);
    return response.data.data;
  }
);

// ------------------------
// Slice
// ------------------------
const shoppingCartSlice = createSlice({
  name: "shoppingCart",
  initialState,
  reducers: {
    resetCart: (state) => {
      state.cartItems = { items: [] };
      state.cartId = null;
      localStorage.removeItem("cartItems");
      state.isLoading = false;
    },
  },
  extraReducers: (builder) => {
    const handlePending = (state) => { state.isLoading = true; };
    const handleRejected = (state) => { state.isLoading = false; };

    const handleFulfilled = (state, action) => {
      state.isLoading = false;

      // Make sure cartItems is always an array
      state.cartItems.items = action.payload || [];

      // Always set cartId from the first item or keep existing
      state.cartId = action.payload?.[0]?.cartId || state.cartId || null;

      // Persist updated cart in localStorage
      localStorage.setItem("cartItems", JSON.stringify(state.cartItems.items));
    };

    builder
      .addCase(addToCart.pending, handlePending)
      .addCase(addToCart.fulfilled, handleFulfilled)
      .addCase(addToCart.rejected, handleRejected)

      .addCase(fetchCartItems.pending, handlePending)
      .addCase(fetchCartItems.fulfilled, handleFulfilled)
      .addCase(fetchCartItems.rejected, handleRejected)

      .addCase(updateCartQuantity.pending, handlePending)
      .addCase(updateCartQuantity.fulfilled, handleFulfilled)
      .addCase(updateCartQuantity.rejected, handleRejected)

      .addCase(deleteCartItem.pending, handlePending)
      .addCase(deleteCartItem.fulfilled, handleFulfilled)
      .addCase(deleteCartItem.rejected, handleRejected)

      .addCase(clearCartById.pending, handlePending)
      .addCase(clearCartById.fulfilled, (state) => {
        state.cartItems.items = [];
        state.cartId = null;
        localStorage.removeItem("cartItems");
        state.isLoading = false;
      })
      .addCase(clearCartById.rejected, handleRejected);
  },
});

export const { resetCart } = shoppingCartSlice.actions;

export default shoppingCartSlice.reducer;
