import { useMemo, useState } from "react";

const DEMO_CARS = [
  {
    id: "CAR-1001",
    carName: "Hyundai Creta",
    carModel: "SX (O)",
    subscriberName: "AutoRentals Inc.",
    pricePerDay: 1400,
    status: "available",
    plateNo: "DL 01 AB 1234",
    createdAt: "2026-01-15",
  },
  {
    id: "CAR-1002",
    carName: "Kia Seltos",
    carModel: "HTX",
    subscriberName: "City Car Hire",
    pricePerDay: 1800,
    status: "booked",
    plateNo: "MH 12 CD 4567",
    createdAt: "2026-01-18",
  },
  {
    id: "CAR-1003",
    carName: "Tata Nexon",
    carModel: "XZA+",
    subscriberName: "Luxury Rides",
    pricePerDay: 1600,
    status: "maintenance",
    plateNo: "GJ 01 EF 8899",
    createdAt: "2026-01-20",
  },
];

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function formatINR(amount) {
  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `₹ ${amount}`;
  }
}

function StatusBadge({ status }) {
  const map = {
    available: {
      label: "Available",
      cls: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    },
    booked: {
      label: "Booked",
      cls: "bg-sky-500/15 text-sky-300 border-sky-500/30",
    },
    maintenance: {
      label: "Maintenance",
      cls: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    },
    hidden: {
      label: "Hidden",
      cls: "bg-zinc-500/15 text-zinc-300 border-zinc-500/30",
    },
  };

  const item = map[status] || map.hidden;

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold",
        item.cls
      )}
    >
      {item.label}
    </span>
  );
}

export default function AllCarsPage() {
  const [query, setQuery] = useState("");
  const [rows, setRows] = useState(5);
  const [statusFilter, setStatusFilter] = useState("all");
  const [isAddOpen, setIsAddOpen] = useState(false);

  // Add form state (demo)
  const [newCar, setNewCar] = useState({
    carName: "",
    subscriberName: "",
    pricePerDay: "",
    status: "available",
    plateNo: "",
  });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return DEMO_CARS.filter((c) => {
      const matchesQ =
        !q ||
        String(c.id).toLowerCase().includes(q) ||
        String(c.carName).toLowerCase().includes(q) ||
        String(c.carModel || "").toLowerCase().includes(q) ||
        String(c.subscriberName).toLowerCase().includes(q) ||
        String(c.plateNo || "").toLowerCase().includes(q);

      const matchesStatus = statusFilter === "all" || c.status === statusFilter;

      return matchesQ && matchesStatus;
    });
  }, [query, statusFilter]);

  const visibleRows = filtered.slice(0, rows);

  function onAddCarSubmit(e) {
    e.preventDefault();

    // TODO: Replace with Firebase/API call
    // Example: await addDoc(collection(db, "cars"), {...newCar})

    setIsAddOpen(false);
    setNewCar({
      carName: "",
      subscriberName: "",
      pricePerDay: "",
      status: "available",
      plateNo: "",
    });
  }

  return (
    <div className="">
      {/* Content */}
      <div className="mx-auto max-w-7xl">
        {/* Search bar row */}
        <div className="mb-6 rounded-3xl border border-white/10 bg-white/5 p-4">
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0b1220]/60 px-4 py-3">
            <span className="text-white/50">🔎</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search cars..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-white/40"
            />
          </div>
        </div>

        {/* Main card */}
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold">All Cars</h1>
              <p className="mt-1 text-sm text-white/60">
                Manage all cars listed for rent in one place
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsAddOpen(true)}
                className="rounded-2xl bg-sky-500 px-4 py-2 text-sm font-semibold text-black hover:bg-sky-400"
              >
                + Add New Car
              </button>

              <div className="flex items-center gap-2 text-sm text-white/70">
                <span>Rows:</span>
                <select
                  value={rows}
                  onChange={(e) => setRows(Number(e.target.value))}
                  className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none"
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                  <option value={50}>50</option>
                </select>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="text-sm text-white/60">Filter:</div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white outline-none"
            >
              <option value="all">All Status</option>
              <option value="available">Available</option>
              <option value="booked">Booked</option>
              <option value="maintenance">Maintenance</option>
              <option value="hidden">Hidden</option>
            </select>
          </div>

          {/* Table */}
          <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-left text-sm">
                <thead className="bg-white/5 text-white/60">
                  <tr>
                    <th className="px-5 py-4 font-medium">Car ID</th>
                    <th className="px-5 py-4 font-medium">Car</th>
                    <th className="px-5 py-4 font-medium">Subscriber</th>
                    <th className="px-5 py-4 font-medium">Price/day</th>
                    <th className="px-5 py-4 font-medium">Status</th>
                    <th className="px-5 py-4 font-medium">Created</th>
                    <th className="px-5 py-4 text-right font-medium">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-white/10">
                  {visibleRows.map((c) => (
                    <tr key={c.id} className="hover:bg-white/[0.04]">
                      <td className="px-5 py-4 text-white/70">{c.id}</td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-12 rounded-xl bg-white/10" />
                          <div>
                            <div className="font-semibold">{c.carName}</div>
                            <div className="text-xs text-white/60">
                              {(c.carModel ? c.carModel + " • " : "")}
                              {c.plateNo || "—"}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4 font-medium">{c.subscriberName}</td>

                      <td className="px-5 py-4 font-semibold">
                        {formatINR(c.pricePerDay)}
                      </td>

                      <td className="px-5 py-4">
                        <StatusBadge status={c.status} />
                      </td>

                      <td className="px-5 py-4 text-white/70">{c.createdAt}</td>

                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-2">
                          <button className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 hover:bg-white/10">
                            👁
                          </button>
                          <button className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 hover:bg-white/10">
                            ✎
                          </button>
                          <button className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 hover:bg-white/10">
                            🗑
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {visibleRows.length === 0 && (
                    <tr>
                      <td className="px-5 py-10 text-center text-white/60" colSpan={7}>
                        No cars found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-4 text-xs text-white/50">
            Showing {Math.min(rows, filtered.length)} of {filtered.length} results
          </div>
        </div>
      </div>

      {/* Add New Car Modal */}
      {isAddOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-[#0b1220] p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-lg font-semibold">Add New Car</div>
                <div className="text-sm text-white/60">
                  Add a car that will be available for rent.
                </div>
              </div>
              <button
                onClick={() => setIsAddOpen(false)}
                className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 hover:bg-white/10"
              >
                ✕
              </button>
            </div>

            <form onSubmit={onAddCarSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className="text-xs text-white/60">Car Name</label>
                  <input
                    value={newCar.carName}
                    onChange={(e) =>
                      setNewCar((p) => ({ ...p, carName: e.target.value }))
                    }
                    required
                    className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none"
                    placeholder="e.g. Hyundai Creta"
                  />
                </div>

                <div>
                  <label className="text-xs text-white/60">Subscriber</label>
                  <input
                    value={newCar.subscriberName}
                    onChange={(e) =>
                      setNewCar((p) => ({ ...p, subscriberName: e.target.value }))
                    }
                    required
                    className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none"
                    placeholder="e.g. AutoRentals Inc."
                  />
                </div>

                <div>
                  <label className="text-xs text-white/60">Price / Day (₹)</label>
                  <input
                    value={newCar.pricePerDay}
                    onChange={(e) =>
                      setNewCar((p) => ({ ...p, pricePerDay: e.target.value }))
                    }
                    required
                    inputMode="numeric"
                    className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none"
                    placeholder="e.g. 1500"
                  />
                </div>

                <div>
                  <label className="text-xs text-white/60">Status</label>
                  <select
                    value={newCar.status}
                    onChange={(e) =>
                      setNewCar((p) => ({ ...p, status: e.target.value }))
                    }
                    className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none"
                  >
                    <option value="available">Available</option>
                    <option value="booked">Booked</option>
                    <option value="maintenance">Maintenance</option>
                    <option value="hidden">Hidden</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="text-xs text-white/60">Plate Number</label>
                  <input
                    value={newCar.plateNo}
                    onChange={(e) =>
                      setNewCar((p) => ({ ...p, plateNo: e.target.value }))
                    }
                    className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none"
                    placeholder="e.g. DL 01 AB 1234"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm hover:bg-white/10"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-2xl bg-sky-500 px-4 py-2 text-sm font-semibold text-black hover:bg-sky-400"
                >
                  Save Car
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
