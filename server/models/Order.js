import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  cartId: { type: String, required: true },

  cartItems: [
    {
      productId: { type: String, required: true },
      title: { type: String, required: true },
      image: { type: String, required: true },
      price: { type: String, required: true },
      quantity: { type: Number, required: true },
    },
  ],

  addressInfo: {
    addressId: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    pincode: { type: String, required: true },
    phone: { type: String, required: true },
    notes: { type: String },
  },

  orderStatus: { type: String, default: "Pending" },
  paymentMethod: { type: String, required: true },
  paymentStatus: { type: String, default: "Pending" },
  totalAmount: { type: Number, required: true },

  orderDate: { type: Date, default: Date.now },
  orderUpdateDate: { type: Date, default: Date.now },

  paymentId: { type: String },
  payerId: { type: String },
});

// Auto-update orderUpdateDate on save
OrderSchema.pre("save", function (next) {
  this.orderUpdateDate = new Date();
  next();
});

const Order = mongoose.model("Order", OrderSchema);

export default Order;
