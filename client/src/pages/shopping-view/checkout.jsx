import Address from "@/components/shopping-view/address";
import hangers3 from "../../assets/images/hangers3.jpg";
import { useSelector } from "react-redux";
import UserCartItemsContent from "@/components/shopping-view/cart-items-content";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { toast } from "sonner";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function ShoppingCheckout() {
  const { cartItems, cartId } = useSelector((state) => state.shopCart);
  const { user } = useSelector((state) => state.auth);
  const [currentSelectedAddress, setCurrentSelectedAddress] = useState(null);
  const [isPaymentStart, setIsPaymentStart] = useState(false);

  const navigate = useNavigate();

  const totalCartAmount =
    cartItems?.items?.length > 0
      ? cartItems.items.reduce(
          (sum, currentItem) =>
            sum +
            (currentItem.salePrice > 0
              ? currentItem.salePrice
              : currentItem.price) * currentItem.quantity,
          0
        )
      : 0;

  // -------------------------------
  // Stripe Checkout
  // -------------------------------
  async function handleStripeCheckout() {
    if (!cartItems?.items?.length) {
      toast.error("Your cart is empty. Please add items to proceed.");
      return;
    }

    if (!currentSelectedAddress) {
      toast.error("Please select one address to proceed.");
      return;
    }

    setIsPaymentStart(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/shop/stripe/create-session",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: user?.id,
            cartItems: cartItems.items.map((item) => ({
              productId: item?.productId,
              title: item?.title,
              image: item?.image,
              price: item?.salePrice > 0 ? item.salePrice : item.price,
              quantity: item?.quantity,
            })),
            addressInfo: {
              addressId: currentSelectedAddress?._id,
              address: currentSelectedAddress?.address,
              city: currentSelectedAddress?.city,
              pincode: currentSelectedAddress?.pincode,
              phone: currentSelectedAddress?.phone,
              notes: currentSelectedAddress?.notes,
            },
            totalAmount: totalCartAmount,
          }),
        }
      );

      const data = await response.json();

      if (!data?.url) {
        console.error("Stripe session URL missing:", data);
        toast.error("Failed to create Stripe session.");
        setIsPaymentStart(false);
        return;
      }

      window.location.href = data.url;
    } catch (error) {
      console.error("Stripe checkout error:", error);
      toast.error("Payment failed. Please try again.");
      setIsPaymentStart(false);
    }
  }

  // -------------------------------
  // Cash on Delivery
  // -------------------------------
  async function handleCashOnDelivery() {
    if (!cartItems?.items?.length) {
      toast.error("Your cart is empty. Please add items to proceed.");
      return;
    }

    if (!currentSelectedAddress) {
      toast.error("Please select one address to proceed.");
      return;
    }

    if (!cartId) {
      toast.error("Cart ID missing. Please reload the page.");
      return;
    }

    setIsPaymentStart(true);

    try {
      const payload = {
        userId: user?.id || user?._id,
        cartItems: cartItems.items.map((item) => ({
          productId: item.productId,
          title: item.title,
          price: item.salePrice > 0 ? item.salePrice : item.price,
          quantity: item.quantity,
          image: item.image,
        })),
        addressInfo: {
          addressId: currentSelectedAddress._id,
          address: currentSelectedAddress.address,
          city: currentSelectedAddress.city,
          pincode: currentSelectedAddress.pincode,
          phone: currentSelectedAddress.phone,
          notes: currentSelectedAddress.notes,
        },
        totalAmount: totalCartAmount,
        cartId: cartId,
        paymentMethod: "COD",
      };

      console.log("COD Payload:", payload);

      const response = await axios.post(
        "http://localhost:5000/api/shop/orders/cod",
        payload
      );

      if (response.data.success) {
        toast.success("Order placed successfully!");
        // Redirect to ShoppingAccount page and open Orders tab
        navigate("/shop/account?tab=orders");
      } else {
        toast.error("Failed to place COD order");
        console.error("COD checkout error:", response.data);
      }
    } catch (error) {
      console.error("COD checkout error:", error);
      toast.error("Failed to place COD order. Please try again.");
    } finally {
      setIsPaymentStart(false);
    }
  }

  return (
    <div className="flex flex-col">
      <div className="relative h-[300px] w-full overflow-hidden">
        <img
          src={hangers3}
          className="h-full w-full object-cover object-center"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5 p-5">
        {/* LEFT SIDE - ADDRESS */}
        <Address
          selectedId={currentSelectedAddress}
          setCurrentSelectedAddress={setCurrentSelectedAddress}
        />

        {/* RIGHT SIDE - CART + PAYMENT */}
        <div className="flex flex-col gap-4">
          {cartItems?.items?.length > 0 &&
            cartItems.items.map((item) => (
              <UserCartItemsContent key={item.productId} cartItem={item} />
            ))}

          <div className="mt-8 space-y-4">
            <div className="flex justify-between">
              <span className="font-bold">Total</span>
              <span className="font-bold">${totalCartAmount}</span>
            </div>
          </div>

          {/* PAYMENT BUTTONS */}
          <div className="mt-4 w-full flex flex-col gap-4">
            <Button
              onClick={handleStripeCheckout}
              className="w-full py-6 text-lg font-semibold"
            >
              {isPaymentStart ? "Redirecting to Stripe..." : "Pay with Stripe"}
            </Button>

            <Button
              className="w-full py-6 text-lg font-semibold border-2"
              onClick={handleCashOnDelivery}
            >
              {isPaymentStart ? "Placing order..." : "Cash on Delivery"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ShoppingCheckout;
