import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { clearCartById, fetchCartItems } from "@/store/shop/cart-slice";
import { toast } from "sonner";

export default function StripeReturnPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const cartId = useSelector((state) => state.shopCart.cartId);
  const cartItems = useSelector((state) => state.shopCart.cartItems);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const session_id = params.get("session_id");

    const handlePaymentReturn = async () => {
      try {
        console.log("StripeReturnPage: cartId =", cartId);
        console.log("StripeReturnPage: cartItems before clearing =", cartItems);

        if (session_id) {
          toast.success("Payment Successful!");

          // Clear cart if cartId exists
          if (cartId) {
            const result = await dispatch(clearCartById({ cartId })).unwrap();
            console.log("Clear cart API result:", result);
          }

          // Also reset cart in Redux if still not cleared
          dispatch({ type: "shoppingCart/resetCart" });

          // Refetch cart items to sync with backend
          if (user?.id) {
            await dispatch(fetchCartItems(user.id)).unwrap();
          }
        } else {
          toast.error("Payment failed");
        }
      } catch (err) {
        console.error("StripeReturnPage error:", err);
        toast.error("Error processing payment");
      } finally {
        navigate("/shop/home", { replace: true });
      }
    };

    handlePaymentReturn();
  }, [dispatch, navigate, location.search, cartId, cartItems, user?.id]);

  return null;
}
