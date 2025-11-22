import { useSelector } from "react-redux";
import { Badge } from "../ui/badge";
import { DialogContent } from "../ui/dialog";
import { Label } from "../ui/label";
import { Separator } from "../ui/separator";

function ShoppingOrderDetailsView({ orderDetails }) {
  const { user } = useSelector((state) => state.auth);

  const getStatusStyles = (status) => {
    switch (status) {
      case "confirmed":
        return "bg-green-500 text-white";
      case "pending":
        return "bg-yellow-400 text-gray-900";
      case "rejected":
        return "bg-red-600 text-white";
      case "shipped":
        return "bg-blue-500 text-white";
      case "delivered":
        return "bg-purple-600 text-white";
      default:
        return "bg-gray-300 text-gray-900";
    }
  };

  return (
    <DialogContent className="sm:max-w-[600px] max-h-[80vh] bg-white rounded-2xl shadow-2xl p-6 overflow-y-auto">
      {/* Header */}
      <div className="grid gap-6">
        <div className="grid gap-2">
          <div className="flex mt-2 items-center justify-between">
            <p className="font-medium">Order ID</p>
            <Label>{orderDetails?._id}</Label>
          </div>
          <div className="flex mt-2 items-center justify-between">
            <p className="font-medium">Order Date</p>
            <Label>{orderDetails?.orderDate.split("T")[0]}</Label>
          </div>
          <div className="flex mt-2 items-center justify-between">
            <p className="font-medium">Order Price</p>
            <Label>${orderDetails?.totalAmount}</Label>
          </div>
          <div className="flex mt-2 items-center justify-between">
            <p className="font-medium">Payment Method</p>
            <Label>{orderDetails?.paymentMethod}</Label>
          </div>
          <div className="flex mt-2 items-center justify-between">
            <p className="font-medium">Payment Status</p>
            <Label>{orderDetails?.paymentStatus}</Label>
          </div>
          <div className="flex mt-2 items-center justify-between">
            <p className="font-medium">Order Status</p>
            <Badge
              className={`py-2 px-4 rounded-full font-semibold ${getStatusStyles(
                orderDetails?.orderStatus
              )}`}
            >
              {orderDetails?.orderStatus?.toUpperCase() || "UNKNOWN"}
            </Badge>
          </div>
        </div>

        <Separator />

        {/* Order Items */}
        <div className="grid gap-4">
          <div className="font-medium text-lg">Order Items</div>
          <div className="grid gap-3 max-h-60 overflow-y-auto">
            {orderDetails?.cartItems?.length > 0 ? (
              orderDetails.cartItems.map((item) => (
                <div
                  key={item.productId}
                  className="flex justify-between items-center bg-gray-50 p-2 rounded-lg shadow-sm"
                >
                  <span className="font-medium">{item.title}</span>
                  <span>Qty: {item.quantity}</span>
                  <span className="font-semibold">${item.price}</span>
                </div>
              ))
            ) : (
              <p>No items found</p>
            )}
          </div>
        </div>

        <Separator />

        {/* Shipping Info */}
        <div className="grid gap-2">
          <div className="font-medium text-lg">Shipping Info</div>
          <div className="grid gap-1 text-gray-700 bg-gray-50 p-3 rounded-lg shadow-sm">
            <span>Name: {user.userName}</span>
            <span>Address: {orderDetails?.addressInfo?.address}</span>
            <span>City: {orderDetails?.addressInfo?.city}</span>
            <span>Pincode: {orderDetails?.addressInfo?.pincode}</span>
            <span>Phone: {orderDetails?.addressInfo?.phone}</span>
            <span>Notes: {orderDetails?.addressInfo?.notes}</span>
          </div>
        </div>
      </div>
    </DialogContent>
  );
}

export default ShoppingOrderDetailsView;
