import { Outlet } from "react-router-dom";

function AuthLayout() {
  return (
    <div className="flex min-h-screen w-full">
      
      {/* Left half */}
      <div className="hidden lg:flex w-1/2 bg-black items-center justify-center px-12">
        <div className="text-center space-y-6">
          <h1 className="text-5xl font-extrabold text-white">
            Welcome to ECommerce Shopping
          </h1>
          <p className="text-gray-300 text-lg">
            Shop the best products at amazing prices.
          </p>
        </div>
      </div>

      {/* Right half */}
      <div className="flex flex-1 items-center justify-center bg-white px-4 py-12 sm:px-6 lg:px-8">
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </div>

    </div>
  );
}

export default AuthLayout;
