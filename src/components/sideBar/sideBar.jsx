import { useEffect, useMemo, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  CalendarCheck2,
  Car,
  ShieldAlert,
  User,
  LogOut,
  ChevronDown,
} from "lucide-react";

export default function Sidebar({ mainItems = [], bottomItems = [] }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState(null);

  const iconMap = useMemo(
    () => ({
      Dashboard: LayoutDashboard,
      Subscriber: Users,
      "All Bookings": CalendarCheck2,
      Bookings: CalendarCheck2,
      "All Cars": Car,
      Cars: Car,
      Fraud: ShieldAlert,
      Profile: User,
      Logout: LogOut,
    }),
    []
  );

  const isActive = (path) => {
    if (!path) return false;
    return location.pathname === path || location.pathname.startsWith(path);
  };

  useEffect(() => {
    for (const item of mainItems) {
      if (Array.isArray(item.children)) {
        const matched = item.children.some(
          (child) => child.path && location.pathname.startsWith(child.path)
        );
        if (matched) {
          setOpenMenu(item.name);
          break;
        }
      }
    }
  }, [location.pathname, mainItems]);

  const itemBase =
    "flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition";
  const itemIdle =
    "text-slate-300 hover:bg-white/5 hover:text-white";
  const itemActive =
    "bg-white/10 text-white ring-1 ring-white/10";

  const iconClassIdle = "h-5 w-5 text-slate-300";
  const iconClassActive = "h-5 w-5 text-sky-300";

  return (
    <div className="flex h-[calc(100vh-88px)] flex-col justify-between px-3 pb-4">
      {/* Main nav */}
      <div className="space-y-2">
        {mainItems.map((item, idx) => {
          const hasChildren = Array.isArray(item.children) && item.children.length > 0;
          const menuOpen = openMenu === item.name;

          const itemIsActive = hasChildren
            ? item.children.some((c) => c.path && isActive(c.path))
            : isActive(item.path);

          const Icon = iconMap[item.name];

          return (
            <div key={idx}>
              {/* Parent */}
              <button
                type="button"
                onClick={() => {
                  if (hasChildren) setOpenMenu(menuOpen ? null : item.name);
                  else if (item.path) navigate(item.path);
                  else if (item.action) item.action();
                }}
                className={[
                  itemBase,
                  itemIsActive ? itemActive : itemIdle,
                ].join(" ")}
              >
                <span className="flex items-center gap-3">
                  {Icon ? (
                    <Icon className={itemIsActive ? iconClassActive : iconClassIdle} />
                  ) : (
                    <span className="h-5 w-5" />
                  )}
                  <span>{item.name}</span>
                </span>

                {hasChildren ? (
                  <ChevronDown
                    className={[
                      "h-4 w-4 text-slate-300 transition",
                      menuOpen ? "rotate-180" : "",
                    ].join(" ")}
                  />
                ) : null}
              </button>

              {/* Children */}
              {hasChildren && menuOpen ? (
                <div className="ml-10 mt-2 space-y-1">
                  {item.children.map((sub, subIdx) => {
                    const subActive = isActive(sub.path);
                    return (
                      <NavLink
                        key={subIdx}
                        to={sub.path}
                        className={[
                          "block rounded-lg px-3 py-2 text-sm transition",
                          subActive
                            ? "bg-white/10 text-white ring-1 ring-white/10"
                            : "text-slate-300 hover:bg-white/5 hover:text-white",
                        ].join(" ")}
                      >
                        {sub.name}
                      </NavLink>
                    );
                  })}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      {/* Bottom nav */}
      <div className="space-y-2 pt-3">
        {bottomItems.map((item, idx) => {
          const active = item.path && isActive(item.path);
          const Icon = iconMap[item.name];

          return (
            <button
              key={idx}
              type="button"
              onClick={() =>
                item.action ? item.action() : item.path && navigate(item.path)
              }
              className={[
                itemBase,
                active ? itemActive : itemIdle,
              ].join(" ")}
            >
              <span className="flex items-center gap-3">
                {Icon ? (
                  <Icon className={active ? iconClassActive : iconClassIdle} />
                ) : (
                  <span className="h-5 w-5" />
                )}
                <span>{item.name}</span>
              </span>
              <span />
            </button>
          );
        })}
      </div>
    </div>
  );
}
