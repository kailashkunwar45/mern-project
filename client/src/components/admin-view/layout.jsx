import { Outlet } from "react-router-dom";
import AdminSideBar from "./sidebar";
import AdminHeader from "./header";
import { useState } from "react";

function AdminLayout() {
  const [openSidebar, setOpenSidebar] = useState(false);

  return (
    <div className="flex min-h-screen w-full bg-gray-50"> {/* soft background */}
      
      {/* sidebar */}
      <AdminSideBar
        open={openSidebar}
        setOpen={setOpenSidebar}
        className="bg-yellow-100 shadow-lg border-r border-gray-200" // light yellow + subtle shadow + border
      />

      <div className="flex flex-1 flex-col">
        {/* header */}
        <AdminHeader
          setOpen={setOpenSidebar}
          className="flex-1 flex-col flex bg-muted/40 p-4 md:p-6" // light yellow + elevation
        />

        {/* main content */}
        <main className="flex-1 p-6 md:p-8 bg-white rounded-tl-2xl shadow-inner">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
