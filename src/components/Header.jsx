import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Bell, ChevronDown, UserCircle2 } from "lucide-react";

export default function Header({ onLogout }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  // Map routes to titles (edit as per your routes)
  const title = useMemo(() => {
    const p = location.pathname.toLowerCase();

    if (p.startsWith("/admin/dashboard")) return "Dashboard";
    if (p.startsWith("/admin/subscriber")) return "Subscribers";
    if (p.startsWith("/admin/allbooking")) return "All Bookings";
    if (p.startsWith("/admin/allcars")) return "All Cars";
    if (p.startsWith("/admin/fraud")) return "Fraud";
    if (p.startsWith("/admin/reports")) return "Profile";

    if (p === "/admin" || p.startsWith("/admin")) return "Admin";
    return "DriveSphere";
  }, [location.pathname]);

  return (
    <header className="h-16 border-b border-white/10 bg-white/5 backdrop-blur px-6 flex items-center justify-between">
      {/* Page title */}
      <div>
        <div className="text-xs text-slate-300">DriveSphere</div>
        <h1 className="text-lg font-semibold text-white">{title}</h1>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-3">
        {/* Notification */}
        <button
          className="relative h-10 w-10 rounded-xl bg-white/5 ring-1 ring-white/10 grid place-items-center hover:bg-white/10 transition"
          onClick={() => navigate("/admin/notifications")}
          title="Notifications"
        >
          <Bell className="h-5 w-5 text-slate-200" />
          {/* badge */}
          <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-sky-500 text-[11px] font-semibold text-white grid place-items-center">
            3
          </span>
        </button>

        {/* Profile dropdown */}
        <div className="relative">
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex items-center gap-2 rounded-xl bg-white/5 ring-1 ring-white/10 px-3 py-2 hover:bg-white/10 transition"
          >
            <UserCircle2 className="h-6 w-6 text-slate-200" />
            <div className="text-left leading-tight hidden sm:block">
              <div className="text-sm font-semibold text-white">Admin</div>
              <div className="text-xs text-slate-300">admin@drivesphere.com</div>
            </div>
            <ChevronDown className="h-4 w-4 text-slate-300" />
          </button>

          {open && (
            <div
              className="absolute right-0 mt-2 w-52 rounded-2xl border border-white/10 bg-[#0b1628]/95 backdrop-blur shadow-xl overflow-hidden"
              onMouseLeave={() => setOpen(false)}
            >
              <button
                className="w-full px-4 py-3 text-left text-sm text-slate-200 hover:bg-white/5 transition"
                onClick={() => {
                  setOpen(false);
                  navigate("/admin/reports");
                }}
              >
                Profile
              </button>

              <button
                className="w-full px-4 py-3 text-left text-sm text-slate-200 hover:bg-white/5 transition"
                onClick={() => {
                  setOpen(false);
                  onLogout?.();
                }}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
