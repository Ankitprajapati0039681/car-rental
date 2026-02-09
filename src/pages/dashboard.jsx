import { useMemo, useState } from "react";

/**
 * DriveSphere - Admin Dashboard (Demo UI)
 * - Booking Requests table (search + status filter)
 * - KPI cards
 * - Quick actions
 * - Recent activity
 *
 * NOTE: Replace DEMO data with Firebase/API later.
 */

const DEMO_STATS = [
  { label: "Total Bookings", value: 128 },
  { label: "Pending Requests", value: 14 },
  { label: "Active Rentals", value: 22 },
  { label: "Revenue (This Month)", value: 186500 },
];

const DEMO_BOOKINGS = [
  {
    id: "BR-3001",
    customerName: "Rohit Sharma",
    phone: "+91 98765 12345",
    carName: "Hyundai Creta",
    carId: "CAR-1001",
    subscriberName: "AutoRentals Inc.",
    pickupDate: "2026-02-03",
    returnDate: "2026-02-06",
    days: 3,
    pricePerDay: 1400,
    status: "pending",
    createdAt: "2026-02-01",
  },
  {
    id: "BR-3002",
    customerName: "Neha Verma",
    phone: "+91 90000 11223",
    carName: "Kia Seltos",
    carId: "CAR-1002",
    subscriberName: "City Car Hire",
    pickupDate: "2026-02-05",
    returnDate: "2026-02-08",
    days: 3,
    pricePerDay: 1800,
    status: "approved",
    createdAt: "2026-02-01",
  },
  {
    id: "BR-3003",
    customerName: "Aman Gupta",
    phone: "+91 99887 66554",
    carName: "Tata Nexon",
    carId: "CAR-1003",
    subscriberName: "Luxury Rides",
    pickupDate: "2026-02-02",
    returnDate: "2026-02-04",
    days: 2,
    pricePerDay: 1600,
    status: "rejected",
    createdAt: "2026-01-31",
  },
  {
    id: "BR-3004",
    customerName: "Sana Khan",
    phone: "+91 97979 22211",
    carName: "Hyundai Creta",
    carId: "CAR-1001",
    subscriberName: "AutoRentals Inc.",
    pickupDate: "2026-02-10",
    returnDate: "2026-02-12",
    days: 2,
    pricePerDay: 1400,
    status: "pending",
    createdAt: "2026-02-01",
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

function calcTotal(days, pricePerDay) {
  const d = Number(days) || 0;
  const p = Number(pricePerDay) || 0;
  return d * p;
}

function StatusBadge({ status }) {
  const map = {
    pending: {
      label: "Pending",
      cls: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    },
    approved: {
      label: "Approved",
      cls: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    },
    rejected: {
      label: "Rejected",
      cls: "bg-rose-500/15 text-rose-300 border-rose-500/30",
    },
    completed: {
      label: "Completed",
      cls: "bg-sky-500/15 text-sky-300 border-sky-500/30",
    },
    cancelled: {
      label: "Cancelled",
      cls: "bg-zinc-500/15 text-zinc-300 border-zinc-500/30",
    },
  };

  const item = map[status] || map.cancelled;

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

function StatCard({ label, value }) {
  const isMoney = String(label).toLowerCase().includes("revenue");
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
      <div className="text-xs text-white/60">{label}</div>
      <div className="mt-2 text-2xl font-semibold">
        {isMoney ? formatINR(value) : value}
      </div>
      <div className="mt-3 h-[1px] w-full bg-white/10" />
      <div className="mt-3 text-xs text-white/50">Updated just now</div>
    </div>
  );
}

export default function AdminDashboardPage() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [rows, setRows] = useState(10);

  const filteredBookings = useMemo(() => {
    const q = query.trim().toLowerCase();

    return DEMO_BOOKINGS.filter((b) => {
      const matchesQ =
        !q ||
        String(b.id).toLowerCase().includes(q) ||
        String(b.customerName).toLowerCase().includes(q) ||
        String(b.phone).toLowerCase().includes(q) ||
        String(b.carName).toLowerCase().includes(q) ||
        String(b.carId).toLowerCase().includes(q) ||
        String(b.subscriberName).toLowerCase().includes(q);

      const matchesStatus = statusFilter === "all" || b.status === statusFilter;

      return matchesQ && matchesStatus;
    });
  }, [query, statusFilter]);

  const visibleRows = filteredBookings.slice(0, rows);

  // Demo handlers
  function approveRequest(id) {
    alert(`Approve booking: ${id} (demo)`);
  }
  function rejectRequest(id) {
    alert(`Reject booking: ${id} (demo)`);
  }
  function viewRequest(id) {
    alert(`View booking details: ${id} (demo)`);
  }

  return (
    <div className="min-h-screen bg-[#0b1220] text-white">
      <div className="mx-auto max-w-7xl px-6 py-6 space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold">Dashboard</h1>
            <p className="mt-1 text-sm text-white/60">
              Overview + latest booking requests.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm hover:bg-white/10">
              + Add New Car
            </button>
            <button className="rounded-2xl bg-sky-500 px-4 py-2 text-sm font-semibold text-black hover:bg-sky-400">
              View Calendar
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {DEMO_STATS.map((s) => (
            <StatCard key={s.label} label={s.label} value={s.value} />
          ))}
        </div>

        {/* Booking Requests Card */}
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-lg font-semibold">Booking Requests</div>
              <div className="mt-1 text-sm text-white/60">
                Review, approve, or reject new bookings.
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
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

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white outline-none"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>

          {/* Search */}
          <div className="mt-5 rounded-2xl border border-white/10 bg-[#0b1220]/60 px-4 py-3 flex items-center gap-3">
            <span className="text-white/50">🔎</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by booking id, customer, car, subscriber..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-white/40"
            />
          </div>

          {/* Table */}
          <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1050px] text-left text-sm">
                <thead className="bg-white/5 text-white/60">
                  <tr>
                    <th className="px-5 py-4 font-medium">Request ID</th>
                    <th className="px-5 py-4 font-medium">Customer</th>
                    <th className="px-5 py-4 font-medium">Car</th>
                    <th className="px-5 py-4 font-medium">Subscriber</th>
                    <th className="px-5 py-4 font-medium">Dates</th>
                    <th className="px-5 py-4 font-medium">Total</th>
                    <th className="px-5 py-4 font-medium">Status</th>
                    <th className="px-5 py-4 text-right font-medium">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-white/10">
                  {visibleRows.map((b) => (
                    <tr key={b.id} className="hover:bg-white/[0.04]">
                      <td className="px-5 py-4 text-white/70">{b.id}</td>

                      <td className="px-5 py-4">
                        <div className="font-semibold">{b.customerName}</div>
                        <div className="text-xs text-white/60">{b.phone}</div>
                      </td>

                      <td className="px-5 py-4">
                        <div className="font-semibold">{b.carName}</div>
                        <div className="text-xs text-white/60">{b.carId}</div>
                      </td>

                      <td className="px-5 py-4 font-medium">{b.subscriberName}</td>

                      <td className="px-5 py-4">
                        <div className="text-white/80">
                          {b.pickupDate} → {b.returnDate}
                        </div>
                        <div className="text-xs text-white/60">
                          {b.days} day(s) × {formatINR(b.pricePerDay)}
                        </div>
                      </td>

                      <td className="px-5 py-4 font-semibold">
                        {formatINR(calcTotal(b.days, b.pricePerDay))}
                      </td>

                      <td className="px-5 py-4">
                        <StatusBadge status={b.status} />
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => viewRequest(b.id)}
                            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 hover:bg-white/10"
                            title="View"
                          >
                            👁
                          </button>

                          {b.status === "pending" && (
                            <>
                              <button
                                onClick={() => approveRequest(b.id)}
                                className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 hover:bg-emerald-500/15"
                                title="Approve"
                              >
                                ✓
                              </button>
                              <button
                                onClick={() => rejectRequest(b.id)}
                                className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 hover:bg-rose-500/15"
                                title="Reject"
                              >
                                ✕
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}

                  {visibleRows.length === 0 && (
                    <tr>
                      <td
                        className="px-5 py-10 text-center text-white/60"
                        colSpan={8}
                      >
                        No booking requests found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-4 text-xs text-white/50">
            Showing {Math.min(rows, filteredBookings.length)} of{" "}
            {filteredBookings.length} results
          </div>
        </div>

        {/* Bottom widgets */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Quick Actions */}
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <div className="text-lg font-semibold">Quick Actions</div>
            <div className="mt-1 text-sm text-white/60">
              Common tasks for admins.
            </div>

            <div className="mt-5 grid gap-3">
              <button className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left hover:bg-white/10">
                <div className="font-semibold">Add New Car</div>
                <div className="text-xs text-white/60">Create a new car listing</div>
              </button>
              <button className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left hover:bg-white/10">
                <div className="font-semibold">Manage Subscribers</div>
                <div className="text-xs text-white/60">View & control subscribers</div>
              </button>
              <button className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left hover:bg-white/10">
                <div className="font-semibold">Open Calendar</div>
                <div className="text-xs text-white/60">Set available booking dates</div>
              </button>
              <button className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left hover:bg-white/10">
                <div className="font-semibold">View Reports</div>
                <div className="text-xs text-white/60">Bookings, revenue, utilization</div>
              </button>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 lg:col-span-2">
            <div className="text-lg font-semibold">Recent Activity</div>
            <div className="mt-1 text-sm text-white/60">
              Latest actions performed in the system.
            </div>

            <div className="mt-5 space-y-3">
              <div className="rounded-2xl border border-white/10 bg-[#0b1220]/40 p-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="font-semibold">Booking BR-3002 approved</div>
                  <div className="text-xs text-white/50">2 min ago</div>
                </div>
                <div className="mt-1 text-sm text-white/60">
                  Neha Verma booked Kia Seltos (CAR-1002)
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#0b1220]/40 p-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="font-semibold">New booking request BR-3004</div>
                  <div className="text-xs text-white/50">10 min ago</div>
                </div>
                <div className="mt-1 text-sm text-white/60">
                  Sana Khan requested Hyundai Creta (CAR-1001)
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#0b1220]/40 p-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="font-semibold">Car CAR-1003 set to maintenance</div>
                  <div className="text-xs text-white/50">Today</div>
                </div>
                <div className="mt-1 text-sm text-white/60">
                  Tata Nexon (Luxury Rides) moved to maintenance status
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
