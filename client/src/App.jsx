import { Routes, Route } from "react-router-dom";
import CheckAuth from "../src/components/common-view/check-auth.jsx";

// Auth
import AuthLayout from "./components/auth/Layout.jsx";
import Login from "./pages/auth/Login.jsx";
import Register from "./pages/auth/Register.jsx";
import { useEffect } from "react";
import { checkAuth } from "./store/authSlice/index.js";

// Admin
import AdminLayout from "./components/admin-view/layout.jsx";
import AdminDashboard from "./pages/admin-view/dashboard.jsx";
import AdminOrders from "./pages/admin-view/orders.jsx";
import AdminOrderDetailsView from "./components/admin-view/order-details.jsx"; // ✅ import details page
import Adminfeatures from "./pages/admin-view/features.jsx";
import AdminProducts from "./pages/admin-view/products.jsx";

// Shopping
import ShoppingLayout from "./components/shopping-view/layout.jsx";
import ShoppingHome from "./pages/shopping-view/home.jsx";
import ShoppingCheckout from "./pages/shopping-view/checkout.jsx";
import Shoppinglisting from "./pages/shopping-view/listing.jsx";
import ShoppingAccount from "./pages/shopping-view/account.jsx";
import StripeReturnPage from "./pages/shopping-view/stripeReturnPage.jsx";
import SearchProducts from "./pages/shopping-view/search.jsx";

import NotFound from "./pages/not-found/index.jsx";
import UnAuth from "./pages/un-auth page/index.jsx";
import { useSelector, useDispatch } from "react-redux";
import { Skeleton } from "@/components/ui/skeleton";

function App() {
  const { user, isAuthenticated, isLoading } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(checkAuth());
  }, [dispatch]);

  if (isLoading) {
    return <Skeleton className="w-full h-[600px]" />;
  }

  return (
    <div className="flex flex-col overflow-hidden bg-black">
      <Routes>
        {/* Auth Routes */}
        <Route element={<CheckAuth isAuthenticated={isAuthenticated} user={user} />}>
          <Route path="/auth" element={<AuthLayout />}>
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
          </Route>

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="dashboard" element={<AdminDashboard />} />

            {/* Orders */}
            <Route path="orders" element={<AdminOrders />} />
            <Route path="order/:orderId" element={<AdminOrderDetailsView />} /> {/* ✅ details page */}

            <Route path="features" element={<Adminfeatures />} />
            <Route path="products" element={<AdminProducts />} />
          </Route>

          {/* Shopping Routes */}
          <Route path="/shop" element={<ShoppingLayout />}>
            <Route path="home" element={<ShoppingHome />} />
            <Route path="checkout" element={<ShoppingCheckout />} />
            <Route path="listing" element={<Shoppinglisting />} />
            <Route path="account" element={<ShoppingAccount />} />
            <Route path="payment-success" element={<StripeReturnPage />} 
            />
            <Route path="search" element={<SearchProducts />} 
            />

          </Route>
        </Route>

        {/* Catch all */}
        <Route path="un-auth" element={<UnAuth />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
