import { useMemo, useState } from "react";
import { useParams, useSearchParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  CreditCard,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { carsData } from "../services/cars.js";

const HUBS = [
  "Belagavi Railway Station Hub",
  "CBT Bus Stand Pickup",
  "Sambra Airport Drop-off",
  "Ganeshpur Showroom",
];

function diffDays(pickupDate, returnDate) {
  if (!pickupDate || !returnDate) return 1;
  const start = new Date(pickupDate);
  const end = new Date(returnDate);
  const ms = end.getTime() - start.getTime();
  const days = Math.ceil(ms / (1000 * 60 * 60 * 24));
  return Number.isFinite(days) && days > 0 ? days : 1;
}

export default function Booking({ cars = carsData }) {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const initialCarId = id || searchParams.get("carId") || cars[0]?._id || "";

  const [carId, setCarId] = useState(initialCarId);
  const [pickupHub, setPickupHub] = useState(HUBS[0]);
  const [dropHub, setDropHub] = useState(HUBS[0]);
  const [pickupDate, setPickupDate] = useState("2026-12-24");
  const [returnDate, setReturnDate] = useState("2026-12-26");
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");

  const [isPaying, setIsPaying] = useState(false);
  const [paymentError, setPaymentError] = useState("");
  const [receipt, setReceipt] = useState(null);

  const selectedCar = useMemo(
    () => cars.find((c) => c._id === carId) || cars[0],
    [cars, carId]
  );

  const rentalDays = useMemo(
    () => diffDays(pickupDate, returnDate),
    [pickupDate, returnDate]
  );

  const baseFare = selectedCar ? selectedCar.pricePerDay * rentalDays : 0;
  const deposit = selectedCar ? selectedCar.securityDeposit ?? 3000 : 3000;
  const totalPayableNow = baseFare + deposit;

  const handlePayWithRazorpay = async (e) => {
    e.preventDefault();
    setPaymentError("");

    if (!customerName.trim() || !customerPhone.trim()) {
      setPaymentError("Please enter your name and phone number.");
      return;
    }

    setIsPaying(true);

    try {
      // --- BACKEND HOOKUP (Later) ---
      // 1. Call POST /api/payments/create-order with { carId, pickupDate, returnDate, pickupHub, dropHub }
      // 2. Pass the returned `order_id` and `amount` into `new window.Razorpay(options)`
      // 3. In `handler(response)`, POST to /api/payments/verify with signature

      // Demo simulation while building UI first
      await new Promise((resolve) => setTimeout(resolve, 900));

      setReceipt({
        bookingId: `VD-${Date.now().toString().slice(-6)}`,
        paymentId: `pay_demo_${Math.random().toString(36).slice(2, 10)}`,
        carName: selectedCar.name,
        pickupDate,
        returnDate,
        rentalDays,
        pickupHub,
        dropHub,
        amountPaid: totalPayableNow,
        status: "pending",
      });
    } catch (err) {
      setPaymentError(err.message || "Payment failed. Please try again.");
    } finally {
      setIsPaying(false);
    }
  };

  if (!selectedCar) {
    return (
      <main className="min-h-[70vh] bg-bg px-5 py-16 text-center text-ink">
        <p className="text-ink-muted">No cars available for booking right now.</p>
        <Link
          to="/cars"
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink"
        >
          <ArrowLeft size={16} />
          Back to Fleet
        </Link>
      </main>
    );
  }

  // Confirmation Receipt View
  if (receipt) {
    return (
      <main className="min-h-screen bg-bg px-5 py-12 text-ink lg:px-8">
        <div className="mx-auto max-w-xl rounded-3xl border border-border bg-surface p-6 sm:p-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-500">
            <CheckCircle2 size={26} />
          </div>

          <h1 className="mt-4 text-2xl font-bold tracking-tight">
            Booking Confirmed (Demo)
          </h1>
          <p className="mt-1 text-sm text-ink-muted">
            Your Razorpay test receipt has been generated.
          </p>

          <div className="mt-6 space-y-3 rounded-2xl border border-border bg-bg p-4 text-sm">
            <div className="flex justify-between">
              <span className="text-ink-subtle">Booking ID</span>
              <span className="font-mono font-semibold">{receipt.bookingId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-subtle">Payment ID</span>
              <span className="font-mono text-xs">{receipt.paymentId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-subtle">Vehicle</span>
              <span className="font-medium">{receipt.carName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-subtle">Dates</span>
              <span>
                {receipt.pickupDate} → {receipt.returnDate} ({receipt.rentalDays}d)
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-subtle">Pickup / Drop</span>
              <span className="text-right text-xs">
                {receipt.pickupHub}
                <br />
                {receipt.dropHub}
              </span>
            </div>
            <div className="flex justify-between border-t border-border pt-3 text-base font-bold">
              <span>Amount Paid</span>
              <span className="text-accent">
                ₹{receipt.amountPaid.toLocaleString("en-IN")}
              </span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/cars"
              className="rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition hover:bg-accent-hover"
            >
              Browse More Cars
            </Link>
            <button
              type="button"
              onClick={() => setReceipt(null)}
              className="rounded-xl border border-border bg-bg px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-surface-elevated"
            >
              New Booking
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-bg text-ink transition-colors duration-200">
      <div className="mx-auto max-w-6xl px-5 py-10 lg:px-8 lg:py-12">
        <Link
          to={`/cars/${selectedCar._id}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition hover:text-ink"
        >
          <ArrowLeft size={16} />
          Back to car details
        </Link>

        <div className="mt-6 mb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            Secure Checkout
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">
            Book Your Ride
          </h1>
          <p className="mt-1 text-sm text-ink-muted">
            Review your trip details and pay securely via Razorpay.
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Booking Form */}
          <form
            onSubmit={handlePayWithRazorpay}
            className="space-y-5 rounded-3xl border border-border bg-surface p-6 sm:p-8 lg:col-span-7"
          >
            {paymentError && (
              <p className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-500">
                {paymentError}
              </p>
            )}

            <div>
              <label className="mb-1.5 block text-sm font-medium text-ink">
                Select Vehicle
              </label>
              <select
                value={selectedCar._id}
                onChange={(e) => setCarId(e.target.value)}
                className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-ink outline-none focus:border-accent"
              >
                {cars.map((car) => (
                  <option key={car._id} value={car._id}>
                    {car.name} — ₹{car.pricePerDay.toLocaleString("en-IN")}/day (
                    {car.transmission})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-ink">
                  <CalendarDays size={15} className="text-accent" />
                  Pickup Date
                </label>
                <input
                  type="date"
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                  required
                  className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-ink outline-none focus:border-accent"
                />
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-ink">
                  <CalendarDays size={15} className="text-accent" />
                  Return Date
                </label>
                <input
                  type="date"
                  value={returnDate}
                  min={pickupDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  required
                  className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-ink outline-none focus:border-accent"
                />
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-ink">
                  <MapPin size={15} className="text-accent" />
                  Pickup Hub
                </label>
                <select
                  value={pickupHub}
                  onChange={(e) => setPickupHub(e.target.value)}
                  className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-ink outline-none focus:border-accent"
                >
                  {HUBS.map((hub) => (
                    <option key={hub} value={hub}>
                      {hub}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-ink">
                  <MapPin size={15} className="text-accent" />
                  Drop-off Hub
                </label>
                <select
                  value={dropHub}
                  onChange={(e) => setDropHub(e.target.value)}
                  className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-ink outline-none focus:border-accent"
                >
                  {HUBS.map((hub) => (
                    <option key={hub} value={hub}>
                      {hub}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-ink">
                  Full Name
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Hrushikesh Jadhav"
                  required
                  className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle outline-none focus:border-accent"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-ink">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="9876543210"
                  required
                  className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle outline-none focus:border-accent"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-sm font-medium text-ink">
                  Email (for receipt)
                </label>
                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle outline-none focus:border-accent"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isPaying}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-3.5 text-sm font-semibold text-accent-ink transition hover:bg-accent-hover disabled:opacity-60"
              >
                <CreditCard size={17} />
                {isPaying
                  ? "Processing Razorpay..."
                  : `Pay ₹${totalPayableNow.toLocaleString("en-IN")} with Razorpay`}
              </button>

              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-ink-subtle">
                <ShieldCheck size={14} className="text-accent" />
                UPI, Cards, Netbanking supported • Security deposit is refundable
              </p>
            </div>
          </form>

          {/* Price Summary Sidebar */}
          <aside className="h-fit overflow-hidden rounded-3xl border border-border bg-surface lg:col-span-5">
            <img
              src={selectedCar.imageUrl}
              alt={selectedCar.name}
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="space-y-4 p-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  {selectedCar.category}
                </p>
                <h2 className="mt-1 text-xl font-bold text-ink">
                  {selectedCar.name}
                </h2>
                <p className="mt-0.5 text-xs text-ink-subtle">
                  {selectedCar.transmission} • {selectedCar.fuelType} •{" "}
                  {selectedCar.seats} seats
                </p>
              </div>

              <div className="space-y-2.5 border-t border-border pt-4 text-sm">
                <div className="flex justify-between text-ink-muted">
                  <span>
                    ₹{selectedCar.pricePerDay.toLocaleString("en-IN")} ×{" "}
                    {rentalDays} day{rentalDays > 1 ? "s" : ""}
                  </span>
                  <span>₹{baseFare.toLocaleString("en-IN")}</span>
                </div>

                <div className="flex justify-between text-ink-muted">
                  <span>Refundable security deposit</span>
                  <span>₹{deposit.toLocaleString("en-IN")}</span>
                </div>

                <div className="flex justify-between border-t border-border pt-3 text-base font-bold text-ink">
                  <span>Total Payable</span>
                  <span className="text-accent">
                    ₹{totalPayableNow.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-bg p-3.5 text-xs text-ink-muted">
                <p>
                  <strong className="text-ink">Pickup:</strong> {pickupHub}
                </p>
                <p className="mt-1">
                  <strong className="text-ink">Drop-off:</strong> {dropHub}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
