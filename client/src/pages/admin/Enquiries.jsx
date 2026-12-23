import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const INITIAL_ENQUIRIES = [
  {
    id: "VD-4821",
    customer: "Aarav Kulkarni",
    phone: "9876543210",
    car: "Mahindra Thar 4x4 Convertible",
    pickupDate: "2026-12-24",
    returnDate: "2026-12-26",
    pickupHub: "Belagavi Railway Station Hub",
    estimatedFare: 7000,
    deposit: 5000,
    status: "pending",
  },
  {
    id: "VD-4819",
    customer: "Sneha Patil",
    phone: "9822334455",
    car: "Maruti Suzuki Swift ZXi",
    pickupDate: "2026-12-25",
    returnDate: "2026-12-27",
    pickupHub: "Ganeshpur Showroom",
    estimatedFare: 2400,
    deposit: 3000,
    status: "approved",
  },
  {
    id: "VD-4814",
    customer: "Rohan Desai",
    phone: "9744556677",
    car: "Honda City ZX CVT",
    pickupDate: "2026-12-20",
    returnDate: "2026-12-22",
    pickupHub: "Sambra Airport Drop-off",
    estimatedFare: 4400,
    deposit: 3000,
    status: "completed",
  },
];

const FILTERS = ["all", "pending", "approved", "rejected", "completed"];

const STATUS_BADGE = {
  pending: "bg-amber-500/15 text-amber-500",
  approved: "bg-emerald-500/15 text-emerald-500",
  rejected: "bg-red-500/15 text-red-500",
  completed: "bg-surface-elevated text-ink-muted",
};

export default function Enquiries() {
  const [enquiries, setEnquiries] = useState(INITIAL_ENQUIRIES);
  const [filter, setFilter] = useState("all");

  const visibleEnquiries =
    filter === "all"
      ? enquiries
      : enquiries.filter((item) => item.status === filter);

  const updateStatus = (id, nextStatus) => {
    setEnquiries((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: nextStatus } : item
      )
    );
  };

  return (
    <main className="min-h-screen bg-bg text-ink transition-colors duration-200">
      <div className="mx-auto max-w-6xl px-5 py-10 lg:px-8">
        <Link
          to="/admin"
          className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition hover:text-ink"
        >
          <ArrowLeft size={16} />
          Back to dashboard
        </Link>

        <div className="mt-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            Booking Requests
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">Enquiries</h1>
          <p className="mt-1 text-sm text-ink-muted">
            Demo mode — status changes update local state only.
          </p>
        </div>

        {/* Status Filter Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {FILTERS.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilter(status)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium capitalize transition ${
                filter === status
                  ? "bg-accent text-accent-ink"
                  : "border border-border bg-surface text-ink-muted hover:text-ink"
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Enquiries List */}
        <div className="mt-6 space-y-4">
          {visibleEnquiries.map((item) => (
            <article
              key={item.id}
              className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs text-ink-subtle">
                    {item.id}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                      STATUS_BADGE[item.status]
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <h2 className="text-base font-semibold text-ink">
                  {item.customer}{" "}
                  <span className="font-normal text-ink-subtle">
                    • {item.phone}
                  </span>
                </h2>

                <p className="text-sm text-ink-muted">
                  {item.car} — {item.pickupDate} to {item.returnDate}
                </p>
                <p className="text-xs text-ink-subtle">
                  Pickup: {item.pickupHub}
                </p>
              </div>

              <div className="flex flex-col items-start gap-3 sm:items-end">
                <div className="sm:text-right">
                  <p className="text-lg font-bold text-ink">
                    ₹{item.estimatedFare.toLocaleString("en-IN")}
                  </p>
                  <p className="text-xs text-ink-subtle">
                    + ₹{item.deposit.toLocaleString("en-IN")} deposit
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {item.status !== "approved" && (
                    <button
                      type="button"
                      onClick={() => updateStatus(item.id, "approved")}
                      className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
                    >
                      Approve
                    </button>
                  )}
                  {item.status !== "rejected" && (
                    <button
                      type="button"
                      onClick={() => updateStatus(item.id, "rejected")}
                      className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-1.5 text-xs font-semibold text-red-500 transition hover:bg-red-500/20"
                    >
                      Reject
                    </button>
                  )}
                  {item.status === "approved" && (
                    <button
                      type="button"
                      onClick={() => updateStatus(item.id, "completed")}
                      className="rounded-lg border border-border bg-bg px-3 py-1.5 text-xs font-semibold text-ink transition hover:bg-surface-elevated"
                    >
                      Mark Completed
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}

          {visibleEnquiries.length === 0 && (
            <div className="rounded-2xl border border-border bg-surface p-10 text-center text-sm text-ink-subtle">
              No enquiries found for this filter.
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
