import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  CreditCard,
  Download,
  MapPin,
  ReceiptText,
} from "lucide-react";
import toast from "react-hot-toast";
import { fetchMyEnquiries } from "../services/api.js";
import { downloadInvoicePdf } from "../utils/invoice.js";
import { CornerMarks, Eyebrow } from "../components/common/Blueprint.jsx";

const STATUS_STYLES = {
  pending: "border-amber-500/30 bg-amber-500/10 text-amber-700",
  approved: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700",
  rejected: "border-red-500/30 bg-red-500/10 text-red-600",
  completed: "border-border bg-surface-elevated text-ink-muted",
};

const PAYMENT_STYLES = {
  paid: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700",
  unpaid: "border-amber-500/30 bg-amber-500/10 text-amber-700",
  refunded: "border-blue-500/30 bg-blue-500/10 text-blue-700",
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

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [downloadingId, setDownloadingId] = useState("");

  const handleDownloadInvoice = async (booking) => {
    setDownloadingId(booking._id);
    try {
      await downloadInvoicePdf(booking);
    } catch (err) {
      toast.error(err.message || "Could not generate invoice. Please try again.");
    } finally {
      setDownloadingId("");
    }
  };

  useEffect(() => {
    let active = true;

    fetchMyEnquiries()
      .then((data) => {
        if (active) setBookings(data.enquiries || []);
      })
      .catch((err) => {
        if (active) setError(err.message || "Unable to load your bookings.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="bg-bg mx-4 text-ink sm:mx-8 lg:mx-50">
      <div className="px-5 py-10 sm:px-8 lg:py-12">
        <Link
          to="/cars"
          className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition hover:text-ink"
        >
          <ArrowLeft size={16} />
          Browse cars
        </Link>

        <div className="mt-5 border-b border-border pb-7">
          <Eyebrow>Your Trips</Eyebrow>
          <h1 className="mt-1.5 text-3xl font-bold tracking-tight sm:text-4xl">
            My Bookings
          </h1>
          <p className="mt-2 text-sm text-ink-muted">
            Track your booking requests, payment status and admin decisions.
          </p>
        </div>

        {loading && (
          <div className="mt-8 space-y-5" aria-label="Loading bookings">
            {[0, 1].map((item) => (
              <div
                key={item}
                className="h-44 animate-pulse border border-border bg-surface"
              />
            ))}
          </div>
        )}

        {error && (
          <p className="mt-8 border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-500">
            {error}
          </p>
        )}

        {!loading && !error && bookings.length === 0 && (
          <div className="relative mt-8 border border-dashed border-border bg-surface p-10 text-center bp-grid">
            <CornerMarks />
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-md border border-border bg-bg text-accent">
              <ReceiptText size={24} />
            </span>
            <h2 className="mt-4 text-lg font-semibold">No bookings yet</h2>
            <p className="mt-1 text-sm text-ink-muted">
              Explore our fleet and book your first ride.
            </p>
            <Link
              to="/cars"
              className="mt-5 inline-flex items-center gap-2 rounded-md border border-accent bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition hover:border-accent-hover hover:bg-accent-hover"
            >
              Explore Cars
            </Link>
          </div>
        )}

        {!loading && !error && bookings.length > 0 && (
          <div className="mt-8 space-y-5">
            {bookings.map((booking) => {
              const car = booking.car;
              const total =
                Number(booking.estimatedFare || 0) +
                Number(booking.securityDeposit || 0);

              return (
                <article
                  key={booking._id}
                  className="overflow-hidden rounded-md border border-border bg-surface"
                >
                  <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between sm:p-6">
                    <div className="flex gap-4">
                      {car?.imageUrl && (
                        <img
                          src={car.imageUrl}
                          alt={car.name || "Car"}
                          className="h-24 w-36 shrink-0 rounded-sm border border-border object-cover"
                        />
                      )}
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded-sm border px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wide ${
                              STATUS_STYLES[booking.status] ||
                              "border-border bg-surface-elevated text-ink-muted"
                            }`}
                          >
                            {booking.status}
                          </span>
                          <span
                            className={`rounded-sm border px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wide ${
                              PAYMENT_STYLES[booking.paymentStatus] ||
                              "border-border bg-surface-elevated text-ink-muted"
                            }`}
                          >
                            {booking.paymentStatus}
                          </span>
                          <span
                            className={`rounded-sm border px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wide ${
                              booking.driveType === "driver"
                                ? "border-accent/40 bg-accent/10 text-accent"
                                : "border-border bg-bg text-ink-muted"
                            }`}
                          >
                            {booking.driveType === "driver"
                              ? "With driver"
                              : "Self-drive"}
                          </span>
                        </div>

                        <h2 className="mt-2 text-lg font-semibold text-ink">
                          {car?.name || "Vehicle"}
                        </h2>
                        <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                          {car?.category}
                          {car?.transmission ? ` • ${car.transmission}` : ""}
                          {car?.fuelType ? ` • ${car.fuelType}` : ""}
                        </p>
                        <p className="mt-1 font-mono text-[11px] text-ink-subtle">
                          #{booking._id.slice(-8).toUpperCase()}
                        </p>
                      </div>
                    </div>

                    <div className="sm:text-right">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                        Total paid
                      </p>
                      <p className="mt-0.5 font-mono text-xl font-bold text-ink">
                        {formatINR(total)}
                      </p>
                      <p className="mt-1 font-mono text-[10px] text-ink-subtle">
                        {formatINR(booking.estimatedFare)} fare
                        {Number(booking.driverFee || 0) > 0
                          ? ` (incl. ${formatINR(booking.driverFee)} driver fee)`
                          : ""}{" "}
                        + {formatINR(booking.securityDeposit)} deposit
                      </p>

                      {booking.paymentStatus === "paid" && (
                        <div className="mt-3 flex sm:justify-end">
                          <button
                            type="button"
                            onClick={() => handleDownloadInvoice(booking)}
                            disabled={downloadingId === booking._id}
                            className="inline-flex items-center gap-1.5 rounded-md border border-accent bg-accent px-3.5 py-2 text-xs font-semibold text-accent-ink transition hover:border-accent-hover hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            <Download size={14} />
                            {downloadingId === booking._id
                              ? "Preparing..."
                              : "Download Invoice"}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-3 border-t border-border bg-bg/60 px-5 py-4 text-sm sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
                    <div className="flex items-center gap-2 text-ink-muted">
                      <CalendarDays size={15} className="shrink-0 text-accent" />
                      <span>
                        {formatDate(booking.pickupDate)} →{" "}
                        {formatDate(booking.returnDate)} ({booking.rentalDays}d)
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-ink-muted">
                      <MapPin size={15} className="shrink-0 text-accent" />
                      <span>
                        {booking.pickupHub} → {booking.dropHub}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-ink-muted">
                      <CreditCard size={15} className="shrink-0 text-accent" />
                      <span className="break-all font-mono text-xs">
                        {booking.razorpayPaymentId || "Payment pending"}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-ink-muted">
                      <ReceiptText size={15} className="shrink-0 text-accent" />
                      <Link
                        to={`/cars/${car?._id}`}
                        className="font-medium text-accent hover:text-accent-hover"
                      >
                        View car details
                      </Link>
                    </div>
                  </div>

                  {booking.adminNote && (
                    <div className="border-t border-border px-5 py-3 text-sm text-ink-muted sm:px-6">
                      <strong className="text-ink">Admin note:</strong>{" "}
                      {booking.adminNote}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
