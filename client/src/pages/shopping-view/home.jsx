import bannerOne from "../../assets/images/bannerOne.jpg";
import bannerTwo from "../../assets/images/bannerTwo.jpg";
import bannerThree from "../../assets/images/bannerThree.jpg";
import bannerFour from "../../assets/images/bannerFour.jpg";
import bannerFive from "../../assets/images/bannerFive.jpg";
import bannerSix from "../../assets/images/bannerSix.jpg";

import { Card, CardContent } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllFilteredProducts, fetchProductDetails } from "@/store/shop/products-slice";
import ShoppingProductTile from "@/components/shopping-view/product-tile";
import { useNavigate } from "react-router-dom";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";
import { toast } from "sonner";
import ProductDetailsDialog from "@/components/shopping-view/product-details";
import { getFeatureImages } from "@/store/common-slice"; 
import SearchProducts from "./search.jsx";

import {
  Airplay,
  BabyIcon,
  CloudLightning,
  Heater,
  Images,
  Shirt,
  ShirtIcon,
  ShoppingBasket,
  UmbrellaIcon,
  WashingMachine,
  WatchIcon,
} from "lucide-react";

const categoriesWithIcon = [
  { id: "men", label: "Men", icon: ShirtIcon },
  { id: "women", label: "Women", icon: CloudLightning },
  { id: "kids", label: "Kids", icon: BabyIcon },
  { id: "accessories", label: "Accessories", icon: WatchIcon },
  { id: "footwear", label: "Footwear", icon: UmbrellaIcon },
];

const brandsWithIcon = [
  { id: "nike", label: "Nike", icon: Shirt },
  { id: "adidas", label: "Adidas", icon: WashingMachine },
  { id: "puma", label: "Puma", icon: ShoppingBasket },
  { id: "levi", label: "Levi's", icon: Airplay },
  { id: "zara", label: "Zara", icon: Images },
  { id: "h&m", label: "H&M", icon: Heater },
];

function ShoppingHome() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const { productList, productDetails } = useSelector(state => state.shopProducts);
  const { featureImageList } = useSelector(state => state.commonFeature || { featureImageList: [] });

  // fallback to local banners
  const sliderImages =
    featureImageList.length > 0
      ? featureImageList.map(slide => slide.image)
      : [bannerOne, bannerTwo, bannerThree, bannerFour, bannerFive, bannerSix];

  const [openDetailsDialog, setOpenDetailsDialog] = useState(false);
  const { user } = useSelector(state => state.auth);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleNavigateToListingPage = (item, section) => {
    sessionStorage.removeItem("filters");
    const currentFilter = { [section]: [item.id] };
    sessionStorage.setItem("filters", JSON.stringify(currentFilter));
    navigate(`/shop/listing`);
  };

  const handleGetProductDetails = id => dispatch(fetchProductDetails(id));

  const handleAddtoCart = id => {
    dispatch(addToCart({ userId: user?.id, productId: id, quantity: 1 }))
      .then(data => {
        if (data?.payload?.success) {
          dispatch(fetchCartItems(user?.id));
          toast.success("Product added to cart successfully!");
        }
      });
  };

  useEffect(() => {
    if (productDetails !== null) setOpenDetailsDialog(true);
  }, [productDetails]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % sliderImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [sliderImages.length]);

  useEffect(() => {
    dispatch(fetchAllFilteredProducts({ filterParams: {}, sortParams: "price-lowtohigh" }));
    dispatch(getFeatureImages());
  }, [dispatch]);

  return (

    
  
    <div className="flex flex-col min-h-screen">
          <SearchProducts />

   
      <div className="relative w-full flex justify-center mt-8 mb-12">
        <div
          className="relative w-full max-w-6xl h-[40rem] md:h-[44rem] lg:h-[48rem] flex items-center
            bg-gradient-to-r from-gray-400 via-gray-500 to-gray-700 shadow-lg overflow-hidden"
        >
        
          <div className="absolute left-0 top-0 h-full w-1/4 flex items-center justify-center px-4 text-center md:text-left">
            <h2 className="text-black font-serif text-base md:text-lg lg:text-2xl font-bold leading-snug drop-shadow-md">
              "Style speaks louder than words."
            </h2>
          </div>

    
          <div className="absolute left-1/4 top-0 w-1/2 h-full flex items-center justify-center">
            <img
              src={sliderImages[currentSlide]}
              alt="Hero"
              className="w-full h-full object-cover shadow-lg"
              style={{
                maskImage: "radial-gradient(circle at center, black 90%, rgba(0,0,0,0) 100%)",
                WebkitMaskImage: "radial-gradient(circle at center, black 90%, rgba(0,0,0,0) 100%)",
                maskRepeat: "no-repeat",
                WebkitMaskRepeat: "no-repeat",
                maskSize: "cover",
                WebkitMaskSize: "cover",
              }}
            />
          </div>

          
          <div className="absolute right-0 top-0 h-full w-1/4 flex items-center justify-center px-4 text-center md:text-right">
            <h2 className="text-black font-serif text-base md:text-lg lg:text-2xl font-bold leading-snug drop-shadow-md">
              "Elevate your look, every single day."
            </h2>
          </div>
        </div>
      </div>

  
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {categoriesWithIcon.map(item => (
              <Card
                key={item.id}
                onClick={() => handleNavigateToListingPage(item, "category")}
                className="cursor-pointer hover:shadow-lg transition-shadow"
              >
                <CardContent className="flex flex-col items-center justify-center p-6">
                  <item.icon className="w-12 h-12 mb-4 text-primary" />
                  <span className="font-bold">{item.label}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- BRANDS ---------- */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Shop by Brand</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {brandsWithIcon.map(item => (
              <Card
                key={item.id}
                onClick={() => handleNavigateToListingPage(item, "brand")}
                className="cursor-pointer hover:shadow-lg transition-shadow"
              >
                <CardContent className="flex flex-col items-center justify-center p-6">
                  <item.icon className="w-12 h-12 mb-4 text-primary" />
                  <span className="font-bold">{item.label}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FEATURED PRODUCTS ---------- */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Featured Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {productList && productList.length > 0
              ? productList.map(product => (
                  <ShoppingProductTile
                    key={product._id}
                    handleGetProductDetails={handleGetProductDetails}
                    product={product}
                    handleAddtoCart={handleAddtoCart}
                  />
                ))
              : null}
          </div>
        </div>
      </section>

      {/* ---------- PRODUCT DETAILS DIALOG ---------- */}
      <ProductDetailsDialog
        open={openDetailsDialog}
        setOpen={setOpenDetailsDialog}
        productDetails={productDetails}
      />
    </div>
  );
}

export default ShoppingHome;
