import { useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { SheetContent, SheetHeader, SheetTitle } from "../ui/sheet";
import UserCartItemsContent from "./cart-items-content";

function UserCartWrapper({ cartItems, setOpenCartSheet }) {
  const navigate = useNavigate();

  const totalCartAmount =
    cartItems && cartItems.length > 0
      ? cartItems.reduce(
          (sum, currentItem) =>
            sum +
            (currentItem?.salePrice > 0
              ? currentItem?.salePrice
              : currentItem?.price) *
              currentItem?.quantity,
          0
        )
      : 0;

  return (
    <SheetContent className="sm:max-w-md bg-white text-black p-6 rounded-lg shadow-lg">
      {/* Header */}
      <SheetHeader>
        <SheetTitle className="text-black font-bold text-lg">Your Cart</SheetTitle>
      </SheetHeader>

      {/* Cart Items */}
      <div className="mt-6 space-y-4">
        {cartItems && cartItems.length > 0
          ? cartItems.map((item) => <UserCartItemsContent key={item.productId} cartItem={item} />)
          : <p className="text-black">Your cart is empty.</p>}
      </div>

      {/* Total */}
      <div className="mt-6 border-t border-gray-200 pt-4 flex justify-between">
        <span className="font-bold text-black text-lg">Total</span>
        <span className="font-bold text-black text-lg">${totalCartAmount.toFixed(2)}</span>
      </div>

      {/* Checkout Button */}
      <Button
        onClick={() => {
          navigate("/shop/checkout");
          setOpenCartSheet(false);
        }}
        className="w-full mt-6 bg-black text-white hover:bg-gray-900"
      >
        Checkout
      </Button>
    </SheetContent>
  );
}

export default UserCartWrapper;
