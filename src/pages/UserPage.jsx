import { useMemo, useState } from "react";

const demoRows = [
  {
    id: "1",
    name: "AutoRentals Inc.",
    email: "contact@autorentals.com",
    role: "Subscriber",
    status: "active",
  },
  {
    id: "2",
    name: "City Car Hire",
    email: "support@citycarhire.com",
    role: "Subscriber",
    status: "active",
  },
  {
    id: "3",
    name: "Luxury Rides",
    email: "bookings@luxuryrides.co",
    role: "Admin",
    status: "inactive",
  },
  {
    id: "4",
    name: "Economy Wheels",
    email: "help@economywheels.io",
    role: "Subscriber",
    status: "active",
  },
  {
    id: "5",
    name: "Exotic Car Rentals",
    email: "service@exoticcars.com",
    role: "Subscriber",
    status: "inactive",
  },
  {
    id: "6",
    name: "John Doe",
    email: "john.doe@example.com",
    role: "User",
    status: "active",
  },
];

function clsx(...parts) {
  return parts.filter(Boolean).join(" ");
}

function Avatar({ name, avatarUrl }) {
  const initials = useMemo(() => {
    const p = name.trim().split(" ").filter(Boolean);
    const a = p[0]?.[0] ?? "U";
    const b = p.length > 1 ? p[p.length - 1][0] : "";
    return (a + b).toUpperCase();
  }, [name]);

  return (
    <div className="h-10 w-10 overflow-hidden rounded-full bg-slate-700/60 ring-1 ring-white/10 flex items-center justify-center">
      {avatarUrl ? (
        <img src={avatarUrl} alt={name} className="h-full w-full object-cover" />
      ) : (
        <span className="text-sm font-semibold text-slate-200">{initials}</span>
      )}
    </div>
  );
}

function StatusPill({ status }) {
  const isActive = status === "active";
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1",
        isActive
          ? "bg-emerald-500/15 text-emerald-300 ring-emerald-500/30"
          : "bg-slate-500/15 text-slate-200 ring-white/10"
      )}
    >
      {isActive ? "Active" : "Inactive"}
    </span>
  );
}

function RoleSelect({ value, onChange }) {
  return (
    <div className="relative inline-flex">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 min-w-[160px] cursor-pointer appearance-none rounded-xl bg-slate-800/60 px-4 pr-10 text-sm text-slate-100 ring-1 ring-white/10 outline-none transition focus:ring-2 focus:ring-sky-500/40"
      >
        <option value="Subscriber">Subscriber</option>
        <option value="Admin">Admin</option>
        <option value="User">User</option>
      </select>

      <svg
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 opacity-70"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="M7 10l5 5 5-5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-slate-200"
        />
      </svg>
    </div>
  );
}

function Tabs({ value, onChange }) {
  const items = [
    { key: "all", label: "All" },
    { key: "active", label: "Active" },
    { key: "inactive", label: "Inactive" },
  ];

  return (
    <div className="inline-flex rounded-2xl bg-slate-900/30 p-1 ring-1 ring-white/10">
      {items.map((t) => (
        <button
          key={t.key}
          onClick={() => onChange(t.key)}
          className={clsx(
            "h-10 rounded-xl px-4 text-sm font-semibold transition",
            value === t.key
              ? "bg-slate-800/70 text-white ring-1 ring-white/10"
              : "text-slate-300 hover:bg-slate-800/40 hover:text-white"
          )}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

function KebabMenu({ onView, onEdit, onDelete }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((s) => !s)}
        className="h-10 w-10 rounded-xl bg-slate-800/50 text-slate-200 ring-1 ring-white/10 hover:bg-slate-800/70"
        aria-label="Actions"
      >
        <span className="text-lg leading-none">⋯</span>
      </button>

      {open && (
        <>
          <button
            className="fixed inset-0 z-40 cursor-default"
            onClick={() => setOpen(false)}
            aria-label="Close menu overlay"
          />
          <div className="absolute right-0 top-12 z-50 w-56 overflow-hidden rounded-2xl bg-slate-900/95 shadow-xl ring-1 ring-white/10 backdrop-blur">
            <div className="px-4 py-3 text-xs font-semibold text-slate-400">
              Actions
            </div>
            <button
              onClick={() => {
                setOpen(false);
                onView();
              }}
              className="flex w-full items-center gap-3 px-4 py-3 text-sm text-slate-200 hover:bg-white/5"
            >
              <span className="text-base">👁️</span>
              View Details
            </button>
            <button
              onClick={() => {
                setOpen(false);
                onEdit();
              }}
              className="flex w-full items-center gap-3 px-4 py-3 text-sm text-slate-200 hover:bg-white/5"
            >
              <span className="text-base">✏️</span>
              Edit User
            </button>
            <button
              onClick={() => {
                setOpen(false);
                onDelete();
              }}
              className="flex w-full items-center gap-3 px-4 py-3 text-sm text-rose-300 hover:bg-rose-500/10"
            >
              <span className="text-base">🗑️</span>
              Delete User
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default function SubscriberPage() {
  const [tab, setTab] = useState("all");
  const [q, setQ] = useState("");
  const [rows, setRows] = useState(demoRows);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();

    return rows.filter((r) => {
      const byTab =
        tab === "all"
          ? true
          : tab === "active"
          ? r.status === "active"
          : r.status === "inactive";

      const byQuery = !query
        ? true
        : r.name.toLowerCase().includes(query) ||
          r.email.toLowerCase().includes(query);

      return byTab && byQuery;
    });
  }, [rows, tab, q]);

  const onChangeRole = (id, role) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, role } : r)));
  };

  const onAddNewUser = () => {
    alert("Open Add New User modal/page");
  };

  return (
    <div className="w-full">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            Subscriber
          </h1>
          <p className="text-sm text-slate-300">
            Manage all users and their assigned roles on the platform.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Tabs value={tab} onChange={setTab} />

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Filter by name..."
                className="h-11 w-full min-w-[240px] rounded-2xl bg-slate-800/40 px-4 text-sm text-slate-100 ring-1 ring-white/10 outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-sky-500/40"
              />
            </div>

            <button
              onClick={onAddNewUser}
              className="h-11 rounded-2xl bg-sky-500/90 px-5 text-sm font-bold text-white shadow-lg shadow-sky-500/10 ring-1 ring-white/10 hover:bg-sky-500"
            >
              + Add New User
            </button>
          </div>
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl bg-slate-900/30 ring-1 ring-white/10">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-slate-900/40">
              <tr className="text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right"> </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/5">
              {filtered.map((r) => (
                <tr key={r.id} className="hover:bg-white/3">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-4">
                      <Avatar name={r.name} avatarUrl={r.avatarUrl} />
                      <div className="leading-tight">
                        <div className="font-bold text-slate-100">{r.name}</div>
                        <div className="text-sm text-slate-400">{r.email}</div>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-5">
                    <RoleSelect value={r.role} onChange={(v) => onChangeRole(r.id, v)} />
                  </td>

                  <td className="px-6 py-5">
                    <StatusPill status={r.status} />
                  </td>

                  <td className="px-6 py-5">
                    <div className="flex justify-end">
                      <KebabMenu
                        onView={() => alert(`View: ${r.name}`)}
                        onEdit={() => alert(`Edit: ${r.name}`)}
                        onDelete={() => alert(`Delete: ${r.name}`)}
                      />
                    </div>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td className="px-6 py-10 text-center text-sm text-slate-400" colSpan={4}>
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/5 px-6 py-4 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <div>
            Showing <span className="text-slate-200">{filtered.length}</span> of{" "}
            <span className="text-slate-200">{rows.length}</span>
          </div>
          <div className="text-xs text-slate-500">
            Tip: connect this with your API + pagination later.
          </div>
        </div>
      </div>
    </div>
  );
}
