import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  clientSecret: null,
  isLoading: false,
  orderId: null,
  orderList: [],
  orderDetails: null,
};

// 1️⃣ Create new order and get Stripe clientSecret
export const createNewOrder = createAsyncThunk(
  "/order/createNewOrder",
  async (orderData) => {
    const response = await axios.post(
      "http://localhost:5000/api/shop/orders/create",
      orderData
    );
    return response.data;
  }
);

// 2️⃣ Capture payment after Stripe confirms
export const capturePayment = createAsyncThunk(
  "/order/capturePayment",
  async ({ paymentIntentId, orderId }) => {
    const response = await axios.post(
      "http://localhost:5000/api/shop/orders/capture",
      {
        paymentIntentId,
        orderId,
      }
    );
    return response.data;
  }
);

// 3️⃣ Get all orders for a user
export const getAllOrdersByUserId = createAsyncThunk(
  "/order/getAllOrdersByUserId",
  async (userId) => {
    const response = await axios.get(
      `http://localhost:5000/api/shop/orders/list/${userId}`
    );
    return response.data;
  }
);

// 4️⃣ Get single order details
export const getOrderDetails = createAsyncThunk(
  "/order/getOrderDetails",
  async (id) => {
    const response = await axios.get(
      `http://localhost:5000/api/shop/orders/details/${id}`
    );
    return response.data;
  }
);

// 5️⃣ Create Cash on Delivery (COD) order
export const createCODOrder = createAsyncThunk(
  "/order/createCODOrder",
  async (orderData, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        "http://localhost:5000/api/shop/orders/cod",
        orderData
      );
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

const shoppingOrderSlice = createSlice({
  name: "shoppingOrderSlice",
  initialState,
  reducers: {
    resetOrderDetails: (state) => {
      state.orderDetails = null;
    },
    resetClientSecret: (state) => {
      state.clientSecret = null;
      state.orderId = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // ----------------------
      // Existing extraReducers
      // ----------------------
      // Create new order
      .addCase(createNewOrder.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createNewOrder.fulfilled, (state, action) => {
        state.isLoading = false;
        state.clientSecret = action.payload.clientSecret;
        state.orderId = action.payload.orderId;
        sessionStorage.setItem(
          "currentOrderId",
          JSON.stringify(action.payload.orderId)
        );
      })
      .addCase(createNewOrder.rejected, (state) => {
        state.isLoading = false;
        state.clientSecret = null;
        state.orderId = null;
      })
      // Capture payment
      .addCase(capturePayment.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(capturePayment.fulfilled, (state) => {
        state.isLoading = false;
        state.clientSecret = null;
        state.orderId = null;
      })
      .addCase(capturePayment.rejected, (state) => {
        state.isLoading = false;
      })
      // Get all orders
      .addCase(getAllOrdersByUserId.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getAllOrdersByUserId.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orderList = action.payload.data;
      })
      .addCase(getAllOrdersByUserId.rejected, (state) => {
        state.isLoading = false;
        state.orderList = [];
      })
      // Get order details
      .addCase(getOrderDetails.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getOrderDetails.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orderDetails = action.payload.data;
      })
      .addCase(getOrderDetails.rejected, (state) => {
        state.isLoading = false;
        state.orderDetails = null;
      })
      // ----------------------
      // COD extraReducers
      // ----------------------
      .addCase(createCODOrder.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createCODOrder.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload.success && action.payload.data) {
          state.orderList.push(action.payload.data);
        }
      })
      .addCase(createCODOrder.rejected, (state, action) => {
        state.isLoading = false;
      });
  },
});

export const { resetOrderDetails, resetClientSecret } = shoppingOrderSlice.actions;
export default shoppingOrderSlice.reducer;
