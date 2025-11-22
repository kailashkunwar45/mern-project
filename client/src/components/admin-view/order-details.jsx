import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  getOrderDetailsForAdmin,
  updateOrderStatus,
} from "@/store/admin/order-slice";

import CommonForm from "../../components/common-view/form.jsx";
import { Label } from "../ui/label";
import { Separator } from "../ui/separator";
import { Badge } from "../ui/badge";
import { toast } from "sonner";

const initialFormData = { status: "" };

function AdminOrderDetailsView() {
  const { orderId } = useParams();
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.auth);
  const orderDetails = useSelector(
    (state) => state.adminOrders.orderDetails
  );

  const [formData, setFormData] = useState(initialFormData);

  // Fetch order details
  useEffect(() => {
    if (orderId) {
      dispatch(getOrderDetailsForAdmin(orderId));
    }
  }, [dispatch, orderId]);

  const handleUpdateStatus = (event) => {
    event.preventDefault();
    const { status } = formData;

    dispatch(
      updateOrderStatus({
        id: orderDetails?._id,
        orderStatus: status,
      })
    ).then((data) => {
      if (data?.payload?.success) {
        dispatch(getOrderDetailsForAdmin(orderDetails?._id));
        toast.success(data?.payload?.message);
        setFormData(initialFormData);
      } else {
        toast.error("Failed to update order status");
      }
    });
  };

  if (!orderDetails) return <div className="text-white">Loading order details...</div>;

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md">
      <div className="grid gap-6">

        {/* ORDER INFO */}
        <div className="grid gap-2">
          <h2 className="text-xl font-semibold mb-2">Order Details</h2>

          <div className="flex mt-2 items-center justify-between">
            <p className="font-medium">Order ID</p>
            <Label>{orderDetails._id}</Label>
          </div>

          <div className="flex mt-2 items-center justify-between">
            <p className="font-medium">Order Date</p>
            <Label>{orderDetails.orderDate.split("T")[0]}</Label>
          </div>

          <div className="flex mt-2 items-center justify-between">
            <p className="font-medium">Order Price</p>
            <Label>${orderDetails.totalAmount}</Label>
          </div>

          <div className="flex mt-2 items-center justify-between">
            <p className="font-medium">Payment Method</p>
            <Label>{orderDetails.paymentMethod}</Label>
          </div>

          <div className="flex mt-2 items-center justify-between">
            <p className="font-medium">Payment Status</p>
            <Label>{orderDetails.paymentStatus}</Label>
          </div>

          <div className="flex mt-2 items-center justify-between">
            <p className="font-medium">Order Status</p>
            <Badge
              className={`py-1 px-3 text-white ${
                orderDetails.orderStatus === "confirmed"
                  ? "bg-green-500"
                  : orderDetails.orderStatus === "rejected"
                  ? "bg-red-600"
                  : "bg-black"
              }`}
            >
              {orderDetails.orderStatus}
            </Badge>
          </div>
        </div>

        <Separator />

        {/* ORDER ITEMS */}
        <div className="grid gap-4">
          <h3 className="font-medium">Order Items</h3>

          <ul className="grid gap-3">
            {orderDetails.cartItems?.map((item) => (
              <li
                key={item.productId || item.title}
                className="flex items-center justify-between border rounded-lg p-2"
              >
                <span>Title: {item.title}</span>
                <span>Qty: {item.quantity}</span>
                <span>Price: ${item.price}</span>
              </li>
            ))}
          </ul>
        </div>

        <Separator />

        {/* SHIPPING INFO */}
        <div className="grid gap-4">
          <h3 className="font-medium">Shipping Info</h3>
          <div className="grid gap-1 text-muted-foreground">
            <span>{user?.userName}</span>
            <span>{orderDetails.addressInfo?.address}</span>
            <span>{orderDetails.addressInfo?.city}</span>
            <span>{orderDetails.addressInfo?.pincode}</span>
            <span>{orderDetails.addressInfo?.phone}</span>
            <span>{orderDetails.addressInfo?.notes}</span>
          </div>
        </div>

        <Separator />

        {/* UPDATE STATUS FORM */}
        <CommonForm
          formControls={[
            {
              label: "Order Status",
              name: "status",
              componentType: "select",
              options: [
                { id: "pending", label: "Pending" },
                { id: "inProcess", label: "In Process" },
                { id: "inShipping", label: "In Shipping" },
                { id: "delivered", label: "Delivered" },
                { id: "rejected", label: "Rejected" },
              ],
            },
          ]}
          formData={formData}
          setFormData={setFormData}
          buttonText={"Update Order Status"}
          onSubmit={handleUpdateStatus}
        />
      </div>
    </div>
  );
}

export default AdminOrderDetailsView;
