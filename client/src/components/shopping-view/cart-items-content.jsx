import { Minus, Plus, Trash } from "lucide-react";
import { Button } from "../ui/button";
import { useDispatch, useSelector } from "react-redux";
import { deleteCartItem, updateCartQuantity } from "@/store/shop/cart-slice";
import { toast } from "sonner";

function UserCartItemsContent({ cartItem }) {
  const dispatch = useDispatch();
  const { cartItems, cartId } = useSelector((state) => state.shopCart);
  const { productList } = useSelector((state) => state.shopProducts);

  const handleUpdateQuantity = (item, actionType) => {
    const product = productList.find((p) => p._id === item.productId || p._id === item._id);
    if (!product) return;

    const newQuantity = actionType === "plus" ? item.quantity + 1 : item.quantity - 1;

    if (newQuantity < 1) return;

    if (actionType === "plus" && newQuantity > product.totalStock) {
      toast.error(`Only ${product.totalStock} quantity can be added`);
      return;
    }

    dispatch(
      updateCartQuantity({
        cartId,
        productId: item.productId || item._id, // Make sure it matches your backend
        quantity: newQuantity,
      })
    ).unwrap()
      .then(() => toast.success("Cart item updated"))
      .catch(() => toast.error("Failed to update cart"));
  };

  const handleCartItemDelete = (item) => {
    if (!cartId) return toast.error("Cart ID missing");

    dispatch(
      deleteCartItem({
        cartId,
        productId: item.productId || item._id,
      })
    ).unwrap()
      .then(() => toast.success("Cart item deleted"))
      .catch(() => toast.error("Failed to delete cart item"));
  };

  return (
    <div className="flex items-center space-x-4 p-3 bg-gray-900 rounded-lg">
      <img
        src={cartItem?.image || "/placeholder.png"}
        alt={cartItem?.title}
        className="w-20 h-20 rounded object-cover border border-gray-700"
      />

      <div className="flex-1 flex flex-col gap-1">
        <h3 className="font-bold text-white text-sm sm:text-base">{cartItem?.title}</h3>
        <div className="flex items-center gap-2 mt-1">
          <Button
            variant="default"
            className="h-8 w-8 rounded-full bg-gray-800 text-white hover:bg-gray-700"
            size="icon"
            disabled={cartItem.quantity === 1}
            onClick={() => handleUpdateQuantity(cartItem, "minus")}
          >
            <Minus className="w-4 h-4" />
          </Button>

          <span className="font-semibold text-white">{cartItem.quantity}</span>

          <Button
            variant="default"
            className="h-8 w-8 rounded-full bg-gray-800 text-white hover:bg-gray-700"
            size="icon"
            onClick={() => handleUpdateQuantity(cartItem, "plus")}
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="flex flex-col items-end gap-2">
        <p className="font-bold text-white text-sm sm:text-base">
          ${(cartItem?.salePrice > 0 ? cartItem.salePrice : cartItem.price) * cartItem.quantity}
        </p>

        <Trash
          onClick={() => handleCartItemDelete(cartItem)}
          className="cursor-pointer text-red-500 hover:text-red-400 transition-all"
          size={20}
        />
      </div>
    </div>
  );
}

export default UserCartItemsContent;
