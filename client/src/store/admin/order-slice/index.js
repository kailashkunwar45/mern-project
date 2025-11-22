import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  orderList: [],
  orderDetails: null,
  isLoading: false,
};

// GET all orders
export const getAllOrdersForAdmin = createAsyncThunk(
  "adminOrders/getAllOrders",
  async () => {
    const response = await axios.get("http://localhost:5000/api/admin/orders/get");
    return response.data;
  }
);

// GET order details
export const getOrderDetailsForAdmin = createAsyncThunk(
  "adminOrders/getOrderDetails",
  async (id) => {
    const response = await axios.get(`http://localhost:5000/api/admin/orders/details/${id}`);
    return response.data;
  }
);

// UPDATE order status
export const updateOrderStatus = createAsyncThunk(
  "adminOrders/updateOrderStatus",
  async ({ id, orderStatus }) => {
    const response = await axios.put(`http://localhost:5000/api/admin/orders/update/${id}`, {
      orderStatus,
    });
    return response.data;
  }
);

// DELETE order
export const deleteOrderForAdmin = createAsyncThunk(
  "adminOrders/deleteOrder",
  async (id) => {
    const response = await axios.delete(`http://localhost:5000/api/admin/orders/delete/${id}`);
    return { id, ...response.data }; // return the id so we can remove it from state
  }
);

const adminOrderSlice = createSlice({
  name: "adminOrderSlice",
  initialState,
  reducers: {
    resetOrderDetails: (state) => {
      state.orderDetails = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // GET all orders
      .addCase(getAllOrdersForAdmin.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getAllOrdersForAdmin.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orderList = action.payload.data;
      })
      .addCase(getAllOrdersForAdmin.rejected, (state) => {
        state.isLoading = false;
        state.orderList = [];
      })
      // GET order details
      .addCase(getOrderDetailsForAdmin.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getOrderDetailsForAdmin.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orderDetails = action.payload.data;
      })
      .addCase(getOrderDetailsForAdmin.rejected, (state) => {
        state.isLoading = false;
        state.orderDetails = null;
      })
      // UPDATE order status
      .addCase(updateOrderStatus.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.orderList.findIndex(order => order._id === action.meta.arg.id);
        if (index !== -1) {
          state.orderList[index].orderStatus = action.meta.arg.orderStatus;
        }
      })
      .addCase(updateOrderStatus.rejected, (state) => {
        state.isLoading = false;
      })
      // DELETE order
      .addCase(deleteOrderForAdmin.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteOrderForAdmin.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orderList = state.orderList.filter(order => order._id !== action.payload.id);
      })
      .addCase(deleteOrderForAdmin.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export const { resetOrderDetails } = adminOrderSlice.actions;

export default adminOrderSlice.reducer;
