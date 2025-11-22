import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

// Routing
import { BrowserRouter } from "react-router-dom";

// Redux
import { Provider } from "react-redux";
import store from "./store/store.js";

// Toast notifications
import { Toaster } from "sonner";

// Stripe (optional global setup if needed)
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";

// Stripe public key (test)
const stripePromise = loadStripe(
  "pk_test_51STHaePBKDvtxB2xWWuzGPywsgbpvA1EKZjRjFsJ6qnCj7g4XgRtu90m9TajgEh69Yo4CuPtNL4c2nOxEBRUzGpd00DF8lqymp"
);

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Provider store={store}>
      <Elements stripe={stripePromise}>
        <App />
        <Toaster /> {/* Sonner toast container */}
      </Elements>
    </Provider>
  </BrowserRouter>
);
