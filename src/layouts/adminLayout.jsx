import { Outlet } from "react-router-dom";
import Sidebar from "../components/sideBar/sideBar";
import Logo from "../components/logo/Logo";
import Header from "../components/Header";

export default function AdminLayout() {
  const mainItems = [
    { name: "Dashboard", path: "/admin/Dashboard" },
    { name: "Subscriber", path: "/admin/subscriber" },
    { name: "All Bookings", path: "/admin/all-booking" },
    { name: "All Cars", path: "/admin/all-cars" },
    { name: "Embed", path: "/admin/embed" },
    { name: "Profile", path: "/admin/Reports" },
  ];

  const bottomItems = [{ name: "Logout", path: "/logout" }];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 z-50 h-screen w-64 bg-gray-800 border-r border-white/10">
        <div className="p-6">
          <Logo />
        </div>
        <Sidebar mainItems={mainItems} bottomItems={bottomItems} />
      </aside>

      {/* Main Content (push right using margin-left) */}
      <div className="ml-64 min-h-screen flex flex-col">
        {/* Header */}
        <div className="sticky top-0 z-40 bg-gray-800/80 backdrop-blur border-b border-white/10">
          <div className="p-4">
            <Header
              onLogout={() => {
                console.log("Logged out");
              }}
            />
          </div>
        </div>

        {/* Page Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="rounded-2xl border border-white/10 bg-gray-800/50 p-5">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
