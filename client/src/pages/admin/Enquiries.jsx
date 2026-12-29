import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ClipboardList } from "lucide-react";
import toast from "react-hot-toast";
import { fetchAllEnquiries, updateEnquiryStatus } from "../../services/api.js";
import { CornerMarks, Eyebrow } from "../../components/common/Blueprint.jsx";

const FILTERS = ["all", "pending", "approved", "rejected", "completed"];

const STATUS_BADGE = {
  pending: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400",
  approved:
    "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  rejected: "border-red-500/30 bg-red-500/10 text-red-600",
  completed: "border-border bg-surface-elevated text-ink-muted",
};

const PAYMENT_BADGE = {
  paid: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  unpaid: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400",
  refunded: "border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-400",
};

const formatINR = (value) => `₹${Number(value || 0).toLocaleString("en-IN")}`;

const formatDate = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

export default function Enquiries() {
  const [enquiries, setEnquiries] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState("");

  // Load enquiries from backend. The selected filter is sent as ?status=...
  useEffect(() => {
    let active = true;

    setLoading(true);
    setError("");

    fetchAllEnquiries(filter)
      .then((data) => {
        if (active) setEnquiries(data.enquiries || []);
      })
      .catch((err) => {
        if (active) setError(err.message || "Unable to load enquiries.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [filter]);

  // PATCH /api/enquiries/:id/status and then refresh the current list.
  const updateStatus = async (id, nextStatus) => {
    setUpdatingId(id);
    try {
      await updateEnquiryStatus(id, { status: nextStatus });
      toast.success(`Booking marked as ${nextStatus}`);

      const data = await fetchAllEnquiries(filter);
      setEnquiries(data.enquiries || []);
    } catch (err) {
      toast.error(err.message || "Could not update booking status");
    } finally {
      setUpdatingId("");
    }
  };

  return (
    <main className="min-h-screen bg-bg text-ink transition-colors duration-200">
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
        <Link
          to="/admin"
          className="inline-flex items-center gap-2 text-base font-medium text-ink-muted transition hover:text-ink"
        >
          <ArrowLeft size={18} />
          Back to dashboard
        </Link>

        <div className="mt-5 border-b border-border pb-7">
          <Eyebrow className="text-sm">Booking Requests</Eyebrow>
          <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Enquiries
          </h1>
          <p className="mt-2 text-base text-ink-muted">
            Review paid booking requests and approve, reject or complete them.
          </p>
        </div>

        {/* Status Filter Pills */}
        <div className="mt-7 flex flex-wrap gap-2">
          {FILTERS.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilter(status)}
              className={`rounded-md border px-4 py-2.5 font-mono text-sm font-medium uppercase tracking-wider transition ${
                filter === status
                  ? "border-accent bg-accent text-accent-ink"
                  : "border-border bg-surface text-ink-muted hover:border-accent/40 hover:text-ink"
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {loading && (
          <div className="mt-6 space-y-4" aria-label="Loading enquiries">
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className="h-40 animate-pulse border border-border bg-surface"
              />
            ))}
          </div>
        )}

        {error && (
          <p className="mt-6 border border-red-500/30 bg-red-500/10 p-5 text-base text-red-500">
            {error}
          </p>
        )}

        {!loading && !error && (
          <div className="mt-6 space-y-4">
            {enquiries.map((item) => {
              const paymentStatus = item.paymentStatus || "unpaid";
              const busy = updatingId === item._id;

              return (
                <article
                  key={item._id}
                  className="relative flex flex-col gap-5 rounded-md border border-border bg-surface p-6 transition hover:border-accent/50 lg:flex-row lg:items-center lg:justify-between"
                >
                  <CornerMarks />

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-sm text-ink-subtle">
                        #{item._id.slice(-8).toUpperCase()}
                      </span>
                      <span
                        className={`rounded-sm border px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider ${
                          STATUS_BADGE[item.status] ||
                          "border-border bg-surface-elevated text-ink-muted"
                        }`}
                      >
                        {item.status}
                      </span>
                      <span
                        className={`rounded-sm border px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider ${
                          PAYMENT_BADGE[paymentStatus] ||
                          "border-border bg-surface-elevated text-ink-muted"
                        }`}
                      >
                        {paymentStatus}
                      </span>
                      <span
                        className={`rounded-sm border px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider ${
                          item.driveType === "driver"
                            ? "border-accent/40 bg-accent/10 text-accent"
                            : "border-border bg-bg text-ink-muted"
                        }`}
                      >
                        {item.driveType === "driver" ? "With driver" : "Self-drive"}
                      </span>
                    </div>

                    <h2 className="mt-2.5 text-lg font-semibold text-ink">
                      {item.customerName || item.user?.name || "Guest"}{" "}
                      <span className="text-base font-normal text-ink-subtle">
                        • {item.customerPhone || item.user?.phone || "No phone"}
                      </span>
                    </h2>

                    <p className="mt-1.5 text-base text-ink-muted">
                      {item.car?.name || "Vehicle"} —{" "}
                      {formatDate(item.pickupDate)} to{" "}
                      {formatDate(item.returnDate)} ({item.rentalDays}d)
                    </p>
                    <p className="mt-1 font-mono text-xs text-ink-subtle">
                      Pickup: {item.pickupHub} → Drop: {item.dropHub}
                    </p>

                    {item.razorpayPaymentId && (
                      <p className="mt-1.5 break-all font-mono text-xs text-ink-subtle">
                        Payment: {item.razorpayPaymentId}
                      </p>
                    )}

                    {(item.customerAadhaar || item.customerDrivingLicense) && (
                      <p className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-ink-subtle">
                        <span>
                          Aadhaar: {item.customerAadhaar || "—"}
                        </span>
                        <span>
                          DL: {item.customerDrivingLicense || "—"}
                        </span>
                      </p>
                    )}

                    {item.adminNote && (
                      <p className="mt-1.5 text-sm text-ink-subtle">
                        <strong className="text-ink">Note:</strong>{" "}
                        {item.adminNote}
                      </p>
                    )}
                  </div>

                  <div className="flex shrink-0 flex-col gap-4 border-t border-border pt-5 lg:items-end lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
                    <div className="lg:text-right">
                      <p className="font-mono text-2xl font-extrabold tracking-tight text-ink">
                        {formatINR(item.estimatedFare)}
                      </p>
                      <p className="mt-0.5 font-mono text-xs text-ink-subtle">
                        + {formatINR(item.securityDeposit)} deposit
                      </p>
                      {Number(item.driverFee || 0) > 0 && (
                        <p className="mt-0.5 font-mono text-[11px] text-ink-subtle">
                          incl. {formatINR(item.driverFee)} driver fee
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {item.status !== "approved" &&
                        item.status !== "completed" && (
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => updateStatus(item._id, "approved")}
                            className="rounded-md border border-emerald-600 bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-emerald-700 hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            Approve
                          </button>
                        )}
                      {item.status !== "rejected" &&
                        item.status !== "completed" && (
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => updateStatus(item._id, "rejected")}
                            className="rounded-md border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm font-semibold text-red-500 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            Reject
                          </button>
                        )}
                      {item.status === "approved" && (
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => updateStatus(item._id, "completed")}
                          className="rounded-md border border-border bg-bg px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-accent/50 hover:bg-surface-elevated disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          Mark Completed
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}

            {enquiries.length === 0 && (
              <div className="flex flex-col items-center border border-border bg-surface px-6 py-14 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-md border border-border bg-bg text-accent">
                  <ClipboardList size={22} />
                </span>
                <p className="mt-3 text-base text-ink-subtle">
                  No enquiries found for this filter.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
