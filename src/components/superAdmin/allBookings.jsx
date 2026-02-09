import { useMemo, useState } from "react";
import { Search, Eye, ChevronLeft, ChevronRight } from "lucide-react";

const DEMO_BOOKINGS = [
  { id: "BK-10021", customer: "Rahul Sharma", car: "Hyundai Creta", pickup: "2026-01-26", drop: "2026-01-29", amount: 4200, status: "Confirmed" },
  { id: "BK-10022", customer: "Ankit Patel",  car: "Kia Seltos",    pickup: "2026-01-27", drop: "2026-01-29", amount: 5100, status: "Confirmed" },
  { id: "BK-10023", customer: "Arjun Verma",  car: "Toyota Innova", pickup: "2026-01-27", drop: "2026-01-29", amount: 7600, status: "Pending" },
  { id: "BK-10024", customer: "Vinay Gupta",  car: "Maruti Swift",  pickup: "2026-01-28", drop: "2026-01-29", amount: 3800, status: "Confirmed" },
  { id: "BK-10025", customer: "Sneha Iyer",   car: "Tata Nexon",    pickup: "2026-01-28", drop: "2026-01-29", amount: 5700, status: "Pending" },

  // extra dummy rows (to see pagination)
  { id: "BK-10026", customer: "Rohit Mehta",  car: "Honda City",    pickup: "2026-01-29", drop: "2026-01-31", amount: 6400, status: "Cancelled" },
  { id: "BK-10027", customer: "Neha Singh",   car: "Baleno",        pickup: "2026-01-30", drop: "2026-02-01", amount: 3200, status: "Confirmed" },
  { id: "BK-10028", customer: "Aman Khan",    car: "XUV700",        pickup: "2026-02-01", drop: "2026-02-04", amount: 9800, status: "Pending" },
  { id: "BK-10029", customer: "Pooja Nair",   car: "i20",           pickup: "2026-02-02", drop: "2026-02-03", amount: 2900, status: "Confirmed" },
  { id: "BK-10030", customer: "Kunal Jain",   car: "Thar",          pickup: "2026-02-03", drop: "2026-02-05", amount: 8900, status: "Confirmed" },
  { id: "BK-10031", customer: "Sagar Patel",  car: "Scorpio-N",     pickup: "2026-02-04", drop: "2026-02-06", amount: 9300, status: "Pending" },
];

function StatusPill({ status }) {
  const s = String(status || "").toLowerCase();

  let cls =
    "inline-flex items-center justify-center rounded-full px-3 py-1 text-xs font-semibold ring-1";

  if (s === "confirmed") cls += " bg-emerald-500/10 text-emerald-200 ring-emerald-400/20";
  else if (s === "pending") cls += " bg-amber-500/10 text-amber-200 ring-amber-400/20";
  else if (s === "cancelled") cls += " bg-rose-500/10 text-rose-200 ring-rose-400/20";
  else cls += " bg-slate-500/10 text-slate-200 ring-slate-400/20";

  return <span className={cls}>{status}</span>;
}

export default function AllBookings() {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DEMO_BOOKINGS;

    return DEMO_BOOKINGS.filter((b) => {
      return (
        b.id.toLowerCase().includes(q) ||
        b.customer.toLowerCase().includes(q) ||
        b.car.toLowerCase().includes(q) ||
        String(b.status).toLowerCase().includes(q)
      );
    });
  }, [query]);

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  // keep page in range after filtering/pageSize change
  useMemo(() => {
    if (page > totalPages) setPage(totalPages);
    if (page < 1) setPage(1);
  }, [page, totalPages]);

  const startIndex = (page - 1) * pageSize;
  const currentRows = filtered.slice(startIndex, startIndex + pageSize);

  const showingFrom = total === 0 ? 0 : startIndex + 1;
  const showingTo = Math.min(startIndex + pageSize, total);

  const goPrev = () => setPage((p) => Math.max(1, p - 1));
  const goNext = () => setPage((p) => Math.min(totalPages, p + 1));

  const onView = (row) => {
    // you can navigate to details page later
    // navigate(`/hr/AllBooking/${row.id}`)
    alert(`View booking: ${row.id}`);
  };

  return (
    <div className="space-y-5">
      {/* Top Search Bar (like your design) */}
      <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-white/5 ring-1 ring-white/10 grid place-items-center">
            <Search className="h-5 w-5 text-slate-200" />
          </div>

          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search bookings..."
            className="w-full bg-transparent outline-none text-slate-100 placeholder:text-slate-400"
          />
        </div>
      </div>

      {/* Card */}
      <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur">
        {/* Title row */}
        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
          <div>
            <div className="text-lg font-semibold text-white">All Bookings</div>
            <div className="text-xs text-slate-300">
              Manage all booking requests in one place
            </div>
          </div>

          {/* Page size */}
          <div className="flex items-center gap-2 text-sm text-slate-300">
            <span>Rows:</span>
            <select
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setPage(1);
              }}
              className="rounded-xl bg-white/5 ring-1 ring-white/10 px-3 py-2 text-slate-200 outline-none"
            >
              <option value={5}>5</option>
              <option value={8}>8</option>
              <option value={10}>10</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="px-5 py-4">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px]">
              <thead>
                <tr className="text-left text-xs text-slate-300">
                  <th className="pb-3 font-medium">Booking ID</th>
                  <th className="pb-3 font-medium">Customer</th>
                  <th className="pb-3 font-medium">Car</th>
                  <th className="pb-3 font-medium">Pickup Date</th>
                  <th className="pb-3 font-medium">Drop Date</th>
                  <th className="pb-3 font-medium">Amount</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium text-right">Action</th>
                </tr>
              </thead>

              <tbody className="text-sm">
                {currentRows.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-10 text-center text-slate-300">
                      No bookings found.
                    </td>
                  </tr>
                ) : (
                  currentRows.map((row) => (
                    <tr
                      key={row.id}
                      className="border-t border-white/10 text-slate-100"
                    >
                      <td className="py-4">{row.id}</td>
                      <td className="py-4 font-semibold">{row.customer}</td>
                      <td className="py-4 text-slate-200">{row.car}</td>
                      <td className="py-4 text-slate-200">{row.pickup}</td>
                      <td className="py-4 text-slate-200">{row.drop}</td>
                      <td className="py-4 font-semibold">₹ {row.amount}</td>
                      <td className="py-4">
                        <StatusPill status={row.status} />
                      </td>
                      <td className="py-4">
                        <div className="flex justify-end">
                          <button
                            onClick={() => onView(row)}
                            className="h-10 w-12 rounded-xl bg-white/5 ring-1 ring-white/10 hover:bg-white/10 transition grid place-items-center"
                            title="View"
                          >
                            <Eye className="h-5 w-5 text-slate-200" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Footer / Pagination */}
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm text-slate-300">
              Showing <span className="text-slate-100 font-semibold">{showingFrom}</span>–
              <span className="text-slate-100 font-semibold">{showingTo}</span> of{" "}
              <span className="text-slate-100 font-semibold">{total}</span> results
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-3">
              <button
                onClick={goPrev}
                disabled={page === 1}
                className={[
                  "h-10 w-10 rounded-xl grid place-items-center ring-1 ring-white/10 transition",
                  page === 1
                    ? "bg-white/5 text-slate-500 cursor-not-allowed"
                    : "bg-white/5 hover:bg-white/10 text-slate-200",
                ].join(" ")}
                title="Previous"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="min-w-[44px] h-10 px-4 rounded-xl bg-white/5 ring-1 ring-white/10 grid place-items-center text-slate-100 font-semibold">
                {page}
              </div>

              <button
                onClick={goNext}
                disabled={page === totalPages}
                className={[
                  "h-10 w-10 rounded-xl grid place-items-center ring-1 ring-white/10 transition",
                  page === totalPages
                    ? "bg-white/5 text-slate-500 cursor-not-allowed"
                    : "bg-white/5 hover:bg-white/10 text-slate-200",
                ].join(" ")}
                title="Next"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
