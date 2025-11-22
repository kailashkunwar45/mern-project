import ProductFilter from "@/components/shopping-view/filter";
import ProductDetailsDialog from "@/components/shopping-view/product-details";
import ShoppingProductTile from "@/components/shopping-view/product-tile";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import { sortOptions } from "@/config";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";
import {
  fetchAllFilteredProducts,
  fetchProductDetails,
  setProductDetails,
} from "@/store/shop/products-slice";
import { ArrowUpDownIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";

function createSearchParamsHelper(filterParams) {
  const queryParams = [];
  for (const [key, value] of Object.entries(filterParams)) {
    if (Array.isArray(value) && value.length > 0) {
      queryParams.push(`${key}=${encodeURIComponent(value.join(","))}`);
    }
  }
  return queryParams.join("&");
}

function ShoppingListing() {
  const dispatch = useDispatch();

  const shopProducts = useSelector((state) => state.shopProducts) || {};
  const productList = shopProducts.productList || [];
  const productDetails = shopProducts.productDetails || null;

  const shopCart = useSelector((state) => state.shopCart) || {};
  const cartItems = shopCart.cartItems || { items: [] };
  const cartId = shopCart.cartId;

  const auth = useSelector((state) => state.auth) || {};
  const user = auth.user;

  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState("price-lowtohigh");
  const [searchParams, setSearchParams] = useSearchParams();
  const [openDetailsDialog, setOpenDetailsDialog] = useState(false);

  const categorySearchParam = searchParams.get("category");

  // Handle sorting
  function handleSort(value) {
    setSort(value);
  }

  // Handle filter changes
  function handleFilter(getSectionId, getCurrentOption) {
    const cpyFilters = { ...filters };
    const section = cpyFilters[getSectionId] || [];

    if (section.includes(getCurrentOption)) {
      cpyFilters[getSectionId] = section.filter((v) => v !== getCurrentOption);
    } else {
      cpyFilters[getSectionId] = [...section, getCurrentOption];
    }

    setFilters(cpyFilters);
    sessionStorage.setItem("filters", JSON.stringify(cpyFilters));
  }

  // Fetch product details
  function handleGetProductDetails(productId) {
    dispatch(fetchProductDetails(productId));
  }

  // Add product to cart
  function handleAddtoCart(productId, totalStock, e) {
    if (e && e.stopPropagation) e.stopPropagation(); // prevent opening details

    console.log("Add to Cart clicked");
    console.log("User state:", user);
    console.log("CartId:", cartId);
    console.log("ProductId:", productId);

    if (!user || !user.id) {
      toast.error("Please login first");
      return;
    }

    const items = cartItems.items || [];
    const existingItem = items.find((i) => i.productId === productId);

    if (existingItem && existingItem.quantity + 1 > totalStock) {
      toast.error(`Only ${existingItem.quantity} quantity can be added for this item`);
      return;
    }

    dispatch(
      addToCart({
        userId: user.id,
        productId,
        quantity: 1,
        cartId,
      })
    )
      .then((res) => {
        console.log("Add to Cart response:", res);
        // Success if payload is an array of items
        if (res?.payload && Array.isArray(res.payload)) {
          dispatch(fetchCartItems(user.id)); // refresh cart
          toast.success("Product added to cart successfully");
        } else {
          toast.error("Failed to add product to cart");
        }
      })
      .catch((err) => {
        console.error("Add to Cart error:", err);
        toast.error("Failed to add product to cart");
      });
  }

  // Restore filters and scroll
  useEffect(() => {
    const savedFilters = JSON.parse(sessionStorage.getItem("filters")) || {};
    if (categorySearchParam) {
      setFilters({ ...savedFilters, category: [categorySearchParam] });
    } else {
      setFilters(savedFilters);
    }

    const prevScroll = sessionStorage.getItem("prevScroll");
    if (prevScroll) {
      window.scrollTo(0, parseInt(prevScroll));
      sessionStorage.removeItem("prevScroll");
    }

    setSort("price-lowtohigh");
  }, [categorySearchParam]);

  // Update URL search params on filter change
  useEffect(() => {
    if (filters && Object.keys(filters).length > 0) {
      const queryString = createSearchParamsHelper(filters);
      setSearchParams(new URLSearchParams(queryString));
    }
  }, [filters, setSearchParams]);

  // Fetch products whenever filters or sort changes
  useEffect(() => {
    dispatch(
      fetchAllFilteredProducts({ filterParams: filters, sortParams: sort })
    );
  }, [dispatch, filters, sort]);

  // Open product details dialog
  useEffect(() => {
    if (productDetails) setOpenDetailsDialog(true);
  }, [productDetails]);

  function handleDialogClose() {
    setOpenDetailsDialog(false);
    dispatch(setProductDetails());
  }

  // Save scroll position before opening product details
  const handleNavigateToDetails = (productId) => {
    sessionStorage.setItem("prevScroll", window.scrollY);
    handleGetProductDetails(productId);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-6 p-4 md:p-6">
      {/* Filters */}
      <ProductFilter filters={filters} handleFilter={handleFilter} />

      {/* Product Listing */}
      <div className="bg-background w-full rounded-lg shadow-sm">
        <div className="p-4 border-b flex items-center justify-between">
          <h2 className="text-lg font-extrabold">All Products</h2>

          <div className="flex items-center gap-3">
            <span className="text-muted-foreground">
              {productList.length} Products
            </span>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button size="sm" className="flex items-center gap-1 bg-black text-white">
                  <ArrowUpDownIcon className="h-4 w-4" />
                  <span>Sort by</span>
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" className="w-[200px]">
                <DropdownMenuRadioGroup value={sort} onValueChange={handleSort}>
                  {sortOptions.map((sortItem) => (
                    <DropdownMenuRadioItem
                      value={sortItem.id}
                      key={sortItem.id}
                    >
                      {sortItem.label}
                    </DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
          {productList?.length > 0 &&
            productList.map((productItem) => (
              <ShoppingProductTile
                key={productItem._id}
                handleGetProductDetails={() => handleNavigateToDetails(productItem._id)}
                product={productItem}
                handleAddtoCart={(e) => handleAddtoCart(productItem._id, productItem.totalStock, e)}
              />
            ))}
        </div>
      </div>

      {/* Product Details Dialog */}
      <ProductDetailsDialog
        open={openDetailsDialog}
        setOpen={handleDialogClose}
        productDetails={productDetails}
      />
    </div>
  );
}

export default ShoppingListing;
