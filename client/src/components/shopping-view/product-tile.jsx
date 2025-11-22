import { Card, CardContent, CardFooter } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { brandOptionsMap, categoryOptionsMap } from "@/config";

function ShoppingProductTile({ product, handleGetProductDetails, handleAddtoCart }) {
  const isSale = product?.salePrice > 0;
  const isOutOfStock = product?.totalStock === 0;

  return (
    <Card
      className="w-full max-w-[230px] mx-auto overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-lg hover:scale-[1.02] cursor-pointer p-0"
      onClick={() => handleGetProductDetails(product?._id)}
    >
      {/* Product Image */}
      <div className="relative w-full h-[220px]">
        <img
          src={product?.image}
          alt={product?.title}
          className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
        />

        {/* Badge */}
        {isOutOfStock ? (
          <Badge className="absolute top-2 left-2 bg-red-500 text-white text-xs">
            Out Of Stock
          </Badge>
        ) : product?.totalStock < 10 ? (
          <Badge className="absolute top-2 left-2 bg-yellow-500 text-white text-xs">
            {`Only ${product?.totalStock} left`}
          </Badge>
        ) : isSale ? (
          <Badge className="absolute top-2 left-2 bg-emerald-500 text-white text-xs">
            On Sale
          </Badge>
        ) : (
          <Badge className="absolute top-2 left-2 bg-slate-700 text-white text-xs">
            Available
          </Badge>
        )}
      </div>

      {/* Product Info */}
      <CardContent className="flex-1 p-3 space-y-1">
        <h2 className="text-sm font-semibold tracking-tight leading-snug line-clamp-2">
          {product?.title}
        </h2>

        <div className="flex justify-between text-xs text-muted-foreground">
          <span>{categoryOptionsMap[product?.category]}</span>
          <span>{brandOptionsMap[product?.brand]}</span>
        </div>

        <div className="mt-1">
          <div className="flex flex-col">
            <span
              className={`${
                isSale
                  ? "line-through text-muted-foreground text-xs"
                  : "text-primary text-sm font-bold"
              }`}
            >
              ${product?.price}
            </span>
            {isSale && (
              <span className="text-sm font-bold text-primary">
                ${product?.salePrice}
              </span>
            )}
          </div>
        </div>
      </CardContent>

      {/* Add to Cart */}
      <CardFooter className="p-3 pt-0 mt-auto">
        {isOutOfStock ? (
          <Button
            disabled
            variant="secondary"
            className="w-full opacity-60 cursor-not-allowed text-xs"
          >
            Out of Stock
          </Button>
        ) : (
          <Button
            onClick={(e) => {
              e.stopPropagation(); // prevent opening details
              handleAddtoCart(product?._id, product?.totalStock);
            }}
            className="w-full font-semibold text-xs hover:bg-primary/90 transition-colors"
          >
            Add to Cart
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}

export default ShoppingProductTile;
