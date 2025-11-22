
import { Outlet } from "react-router-dom";
import ShoppingHeader from "../shopping-view/header";


function ShoppingLayout() {
  return (
    <div className="flex flex-col bg-amber-50 overflow-hidden">
<ShoppingHeader />
   <main className="flex flex-col w-full">
<Outlet />
   </main>

    </div>
  )
}

export default ShoppingLayout;