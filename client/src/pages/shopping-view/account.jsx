import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import hangers from "../../assets/images/hangers.jpg";
import Address from "@/components/shopping-view/address";
import ShoppingOrders from "@/components/shopping-view/orders";

function ShoppingAccount() {
  return (
    <div className="flex flex-col items-center min-h-screen"
         style={{
           background: "linear-gradient(135deg, #e5e5e5, #c8c8c8)" // slightly stronger platinum-gray gradient
         }}
    >
      {/* Banner Image with Rounded & Detached Top */}
      <div className="relative w-4/5 h-[320px] overflow-hidden rounded-xl shadow-md mt-8">
        <img
          src={hangers}
          alt="Shopping Banner"
          className="h-full w-full object-cover object-center"
        />
        {/* Overlay Gradient for soft luxurious vibe */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/10"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto grid grid-cols-1 gap-8 py-8 w-4/5">
        <div className="flex flex-col rounded-lg border bg-background p-6 shadow-sm">
          <Tabs defaultValue="orders">
            <TabsList>
              <TabsTrigger value="orders">Orders</TabsTrigger>
              <TabsTrigger value="address">Address</TabsTrigger>
            </TabsList>

            <TabsContent value="orders">
              <ShoppingOrders />
            </TabsContent>

            <TabsContent value="address">
              <Address />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

export default ShoppingAccount;
