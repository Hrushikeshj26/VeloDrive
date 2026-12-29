import { useEffect, useMemo, useState } from "react";
import { useParams, useSearchParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  CarFront,
  CheckCircle2,
  CreditCard,
  Download,
  MapPin,
  ShieldCheck,
  User,
} from "lucide-react";
import toast from "react-hot-toast";
import {
  fetchCars,
  createPaymentOrder,
  verifyPayment,
} from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";
import { loadRazorpayScript } from "../utils/razorpay.js";
import { downloadInvoicePdf } from "../utils/invoice.js";
import {
  normalizeAadhaar,
  isValidAadhaar,
  normalizeDrivingLicense,
  isValidDrivingLicense,
  formatAadhaarInput,
  formatDrivingLicenseInput,
} from "../utils/kyc.js";
import { CornerMarks, Eyebrow } from "../components/common/Blueprint.jsx";

const HUBS = [
  "Belagavi Railway Station Hub",
  "CBT Bus Stand Pickup",
  "Sambra Airport Drop-off",
  "KLE Hospital Hub",
  "Tilakwadi Hub",
  "Shahapur Hub",
  "Hanuman Nagar Hub",
  "Udyambag Hub",
  "Fort Road Hub",
  "Hindalga Hub",
  "Kanbargi Hub",
  "Angol Hub",
];

// Display-only driver fee per day. The backend recalculates the real amount
// in paymentController.js and is the source of truth.
const DRIVER_FEE_PER_DAY = 500;

// Convert a Date to "YYYY-MM-DD" in local time (needed for <input type="date">)
function toDateInputValue(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function diffDays(pickupDate, returnDate) {
  if (!pickupDate || !returnDate) return 1;
  const start = new Date(`${pickupDate}T00:00:00`);
  const end = new Date(`${returnDate}T00:00:00`);
  const ms = end.getTime() - start.getTime();
  const days = Math.ceil(ms / (1000 * 60 * 60 * 24));
  return Number.isFinite(days) && days > 0 ? days : 1;
}

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

const formatINR = (value) => `₹${Number(value || 0).toLocaleString("en-IN")}`;

export default function Booking() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();

  const todayStr = toDateInputValue(new Date());

  // ---- Cars loaded from backend ----
  const [cars, setCars] = useState([]);
  const [loadingCars, setLoadingCars] = useState(true);
  const [loadError, setLoadError] = useState("");

  const initialCarId = id || searchParams.get("carId") || "";
  const [carId, setCarId] = useState(initialCarId);

  // ---- Booking form state ----
  const [pickupHub, setPickupHub] = useState(HUBS[0]);
  const [dropHub, setDropHub] = useState(HUBS[0]);
  const [driveType, setDriveType] = useState("self");
  const [pickupDate, setPickupDate] = useState(todayStr);
  const [returnDate, setReturnDate] = useState(
    toDateInputValue(addDays(new Date(), 2))
  );
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [aadhaarNumber, setAadhaarNumber] = useState("");
  const [drivingLicenseNumber, setDrivingLicenseNumber] = useState("");

  const [isPaying, setIsPaying] = useState(false);
  const [paymentError, setPaymentError] = useState("");
  const [receipt, setReceipt] = useState(null);

  // 1) Fetch available fleet from backend.
  useEffect(() => {
    let active = true;

    fetchCars()
      .then((data) => {
        if (!active) return;
        const list = Array.isArray(data) ? data : data.cars || data.data || [];
        setCars(list);

        // No car in URL -> preselect the first available car.
        if (!initialCarId) {
          const firstAvailable = list.find((c) => c.isAvailable) || list[0];
          if (firstAvailable) setCarId(firstAvailable._id);
        }
      })
      .catch((err) => {
        if (active) setLoadError(err.message || "Unable to load cars.");
      })
      .finally(() => {
        if (active) setLoadingCars(false);
      });

    return () => {
      active = false;
    };
  }, [initialCarId]);

  // 2) Prefill contact + KYC fields from the logged-in customer's profile.
  useEffect(() => {
    if (!user) return;
    setCustomerName((prev) => prev || user.name || "");
    setCustomerPhone((prev) => prev || user.phone || "");
    setCustomerEmail((prev) => prev || user.email || "");
    setAadhaarNumber((prev) => prev || user.aadhaarNumber || "");
    setDrivingLicenseNumber(
      (prev) => prev || user.drivingLicenseNumber || ""
    );
  }, [user]);

  const selectedCar = useMemo(
    () => cars.find((c) => c._id === carId) || null,
    [cars, carId]
  );

  const rentalDays = useMemo(
    () => diffDays(pickupDate, returnDate),
    [pickupDate, returnDate]
  );

  const baseFare = selectedCar ? Number(selectedCar.pricePerDay) * rentalDays : 0;
  const driverFee =
    driveType === "driver" ? DRIVER_FEE_PER_DAY * rentalDays : 0;
  const estimatedFare = baseFare + driverFee;
  const deposit = selectedCar ? Number(selectedCar.securityDeposit ?? 3000) : 3000;
  const totalPayableNow = estimatedFare + deposit;

  const handlePickupDateChange = (value) => {
    setPickupDate(value);
    // Keep return date valid (at least one day after pickup).
    if (value && returnDate <= value) {
      setReturnDate(toDateInputValue(addDays(new Date(`${value}T00:00:00`), 1)));
    }
  };

  // Main payment flow: backend creates order -> Razorpay checkout -> backend verifies signature.
  const handlePayWithRazorpay = async (e) => {
    e.preventDefault();
    setPaymentError("");

    if (!selectedCar) {
      setPaymentError("Please select a car to continue.");
      return;
    }
    if (!selectedCar.isAvailable) {
      setPaymentError("This car is currently unavailable. Please choose another car.");
      return;
    }
    if (!customerName.trim() || !customerPhone.trim() || !customerEmail.trim()) {
      setPaymentError("Please enter your name, phone number and email.");
      return;
    }

    const normalizedAadhaar = normalizeAadhaar(aadhaarNumber);
    if (!normalizedAadhaar || !isValidAadhaar(normalizedAadhaar)) {
      setPaymentError(
        "Please enter a valid 12-digit Aadhaar number (cannot start with 0 or 1)."
      );
      return;
    }

    const normalizedLicense = normalizeDrivingLicense(drivingLicenseNumber);
    if (!normalizedLicense || !isValidDrivingLicense(normalizedLicense)) {
      setPaymentError(
        "Please enter a valid 15-character driving licence number, e.g. KA0120230001234."
      );
      return;
    }

    const applyVerifiedPayment = (enquiry, paymentId, { demo = false } = {}) => {
      setReceipt({
        bookingId: enquiry._id,
        paymentId: enquiry.razorpayPaymentId || paymentId,
        carName: enquiry.car?.name || selectedCar.name,
        pickupDate: enquiry.pickupDate || pickupDate,
        returnDate: enquiry.returnDate || returnDate,
        rentalDays: enquiry.rentalDays || rentalDays,
        pickupHub: enquiry.pickupHub || pickupHub,
        dropHub: enquiry.dropHub || dropHub,
        driveType: enquiry.driveType || driveType,
        driverFee: Number(enquiry.driverFee || driverFee || 0),
        estimatedFare: Number(enquiry.estimatedFare || baseFare + driverFee),
        amountPaid: Number(enquiry.estimatedFare) + Number(enquiry.securityDeposit),
        securityDeposit: Number(enquiry.securityDeposit),
        paymentStatus: enquiry.paymentStatus || "paid",
        paidAt: enquiry.paidAt || new Date().toISOString(),
        createdAt: enquiry.createdAt || new Date().toISOString(),
        customerName: enquiry.customerName || customerName.trim(),
        customerEmail: enquiry.customerEmail || customerEmail.trim(),
        customerPhone: enquiry.customerPhone || customerPhone.trim(),
        status: enquiry.status,
        demoMode: demo,
      });

      toast.success(
        demo
          ? "Demo payment successful! Booking marked as paid."
          : "Payment successful! Your booking is pending approval."
      );
    };

    setIsPaying(true);

    try {
      // STEP 1: Create Razorpay order + unpaid booking record on the server.
      const orderData = await createPaymentOrder({
        carId: selectedCar._id,
        pickupDate,
        returnDate,
        pickupHub,
        dropHub,
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        customerEmail: customerEmail.trim(),
        driveType,
        aadhaarNumber: normalizedAadhaar,
        drivingLicenseNumber: normalizedLicense,
      });

      // DEV DEMO MODE: backend returns demoMode when Razorpay keys are missing.
      // Skip the Razorpay modal and immediately confirm the payment via the
      // same verify endpoint (server validates the demo signature).
      if (orderData.demoMode) {
        const verified = await verifyPayment({
          razorpay_order_id: orderData.order.id,
          razorpay_payment_id: `pay_demo_${Date.now()}`,
          razorpay_signature: "demo_signature",
          enquiryId: orderData.enquiry.id,
        });
        applyVerifiedPayment(
          verified.enquiry,
          verified.enquiry.razorpayPaymentId,
          { demo: true }
        );
        return;
      }

      // STEP 2: Load Razorpay checkout script.
      await loadRazorpayScript();

      // STEP 3: Open Razorpay checkout and wait until it succeeds, fails or is dismissed.
      await new Promise((resolve, reject) => {
        let paymentHandled = false;
        let failureMessage = "";

        const razorpay = new window.Razorpay({
          key: orderData.keyId,
          amount: orderData.order.amount,
          currency: orderData.order.currency,
          order_id: orderData.order.id,
          name: "VeloDrive",
          description: `${selectedCar.name} • ${rentalDays} day${rentalDays > 1 ? "s" : ""}`,
          prefill: {
            name: customerName.trim(),
            email: customerEmail.trim(),
            contact: customerPhone.trim(),
          },
          theme: { color: "#1e4fd8" },

          // Called by Razorpay after a successful payment.
          handler: async (response) => {
            paymentHandled = true;
            try {
              // STEP 4: Send the payment signature to backend for verification.
              const verified = await verifyPayment({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                enquiryId: orderData.enquiry.id,
              });

              applyVerifiedPayment(
                verified.enquiry,
                response.razorpay_payment_id
              );
              resolve();
            } catch (err) {
              reject(err);
            }
          },

          modal: {
            ondismiss: () => {
              // Only treat this as a cancel if payment was not already handled.
              if (!paymentHandled) {
                reject(new Error(failureMessage || "Payment cancelled."));
              }
            },
          },
        });

        // Razorpay fires this when a payment attempt fails (user may retry in modal).
        razorpay.on("payment.failed", (response) => {
          failureMessage =
            response?.error?.description || "Payment failed. Please try again.";
          setPaymentError(failureMessage);
        });

        razorpay.open();
      });
    } catch (err) {
      setPaymentError(err.message || "Payment failed. Please try again.");
    } finally {
      setIsPaying(false);
    }
  };

  // ---- Loading / error states for car list ----
  if (loadingCars) {
    return (
      <main className="bg-bg mx-4 text-ink sm:mx-8 lg:mx-50">
        <div className="flex min-h-[60vh] items-center justify-center px-5 py-16">
          <div className="flex items-center gap-3 border border-border bg-surface px-5 py-4 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
            <span className="h-2 w-2 animate-pulse bg-accent" />
            Loading booking form...
          </div>
        </div>
      </main>
    );
  }

  if (loadError) {
    return (
      <main className="bg-bg mx-4 text-ink sm:mx-8 lg:mx-50">
        <div className="flex min-h-[60vh] flex-col items-center justify-center px-5 py-16 text-center">
          <p className="border border-red-500/30 bg-red-500/10 px-5 py-3 text-sm text-red-500">
            {loadError}
          </p>
          <Link
            to="/cars"
            className="mt-4 inline-flex items-center gap-2 rounded-md border border-accent bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition hover:bg-accent-hover"
          >
            <ArrowLeft size={16} />
            Back to Fleet
          </Link>
        </div>
      </main>
    );
  }

  if (!selectedCar) {
    return (
      <main className="bg-bg mx-4 text-ink sm:mx-8 lg:mx-50">
        <div className="flex min-h-[60vh] flex-col items-center justify-center px-5 py-16 text-center">
          <p className="text-sm text-ink-muted">
            {cars.length === 0
              ? "No cars available for booking right now."
              : "The selected car could not be found."}
          </p>
          <Link
            to="/cars"
            className="mt-4 inline-flex items-center gap-2 rounded-md border border-accent bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition hover:bg-accent-hover"
          >
            <ArrowLeft size={16} />
            Back to Fleet
          </Link>
        </div>
      </main>
    );
  }

  // ---- Payment success receipt ----
  if (receipt) {
    return (
      <main className="bg-bg mx-4 px-5 py-12 text-ink sm:mx-8 sm:px-8 lg:mx-50 lg:py-16">
        <div className="relative mx-auto max-w-xl border border-border bg-surface p-6 bp-grid sm:p-8">
          <CornerMarks />

          <div className="relative">
            <div className="flex h-12 w-12 items-center justify-center rounded-md border border-emerald-500/30 bg-emerald-500/10 text-emerald-600">
              <CheckCircle2 size={26} />
            </div>

            <Eyebrow className="mt-4">Booking confirmed</Eyebrow>
            <h1 className="mt-1.5 text-2xl font-bold tracking-tight">
              Payment successful
            </h1>
            <p className="mt-1 text-sm text-ink-muted">
              Your booking request has been submitted and is pending admin
              approval.
            </p>

            {receipt.demoMode && (
              <p className="mt-3 rounded-md border border-amber-500/30 bg-amber-500/10 px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-amber-700">
                Demo mode — Razorpay keys not configured, payment simulated
              </p>
            )}

            <div className="mt-6 divide-y divide-border border border-border bg-bg text-sm">
              <div className="flex justify-between gap-4 px-4 py-3">
                <span className="text-ink-subtle">Booking ID</span>
                <span className="break-all text-right font-mono text-xs font-semibold">
                  {receipt.bookingId}
                </span>
              </div>
              <div className="flex justify-between gap-4 px-4 py-3">
                <span className="text-ink-subtle">Payment ID</span>
                <span className="break-all font-mono text-xs">
                  {receipt.paymentId}
                </span>
              </div>
              <div className="flex justify-between gap-4 px-4 py-3">
                <span className="text-ink-subtle">Vehicle</span>
                <span className="text-right font-medium">{receipt.carName}</span>
              </div>
              <div className="flex justify-between gap-4 px-4 py-3">
                <span className="text-ink-subtle">Dates</span>
                <span className="text-right">
                  {formatDate(receipt.pickupDate)} →{" "}
                  {formatDate(receipt.returnDate)} ({receipt.rentalDays}d)
                </span>
              </div>
              <div className="flex justify-between gap-4 px-4 py-3">
                <span className="text-ink-subtle">Pickup / Drop</span>
                <span className="text-right text-xs">
                  {receipt.pickupHub}
                  <br />
                  {receipt.dropHub}
                </span>
              </div>
              <div className="flex justify-between gap-4 px-4 py-3">
                <span className="text-ink-subtle">Drive option</span>
                <span className="text-right font-medium">
                  {receipt.driveType === "driver" ? "With driver" : "Self-drive"}
                  {receipt.driverFee > 0 && (
                    <span className="block font-mono text-[10px] font-normal text-ink-subtle">
                      Driver fee {formatINR(receipt.driverFee)} included
                    </span>
                  )}
                </span>
              </div>
              <div className="flex justify-between gap-4 px-4 py-3">
                <span className="text-ink-subtle">Booking status</span>
                <span className="rounded-sm border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-700">
                  {receipt.status}
                </span>
              </div>
              <div className="flex justify-between gap-4 bg-surface px-4 py-3 text-base font-bold">
                <span>Amount Paid</span>
                <span className="font-mono text-accent">
                  {formatINR(receipt.amountPaid)}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={async () => {
                  try {
                    await downloadInvoicePdf(receipt);
                  } catch {
                    toast.error("Could not generate invoice. Please try again.");
                  }
                }}
                className="inline-flex items-center gap-2 rounded-md border border-accent bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition hover:bg-accent-hover"
              >
                <Download size={16} />
                Download Invoice
              </button>
              <Link
                to="/my-bookings"
                className="rounded-md border border-border bg-bg px-5 py-2.5 text-sm font-medium text-ink transition hover:border-accent/50"
              >
                View My Bookings
              </Link>
              <Link
                to="/cars"
                className="rounded-md border border-border bg-bg px-5 py-2.5 text-sm font-medium text-ink transition hover:border-accent/50"
              >
                Browse More Cars
              </Link>
              <button
                type="button"
                onClick={() => setReceipt(null)}
                className="rounded-md border border-border bg-bg px-5 py-2.5 text-sm font-medium text-ink transition hover:border-accent/50"
              >
                New Booking
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-bg mx-4 text-ink sm:mx-8 lg:mx-50">
      <div className="px-5 py-10 sm:px-8 lg:py-12">
        <Link
          to={`/cars/${selectedCar._id}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition hover:text-ink"
        >
          <ArrowLeft size={16} />
          Back to car details
        </Link>

        <div className="relative mt-6 border border-border bg-surface p-6 bp-grid sm:p-8">
          <CornerMarks />
          <div className="relative">
            <Eyebrow>Secure Checkout</Eyebrow>
            <h1 className="mt-1.5 text-3xl font-bold tracking-tight sm:text-4xl">
              Book Your Ride
            </h1>
            <p className="mt-2 text-sm text-ink-muted">
              Review your trip details, choose self-drive or a driver, and pay
              securely via Razorpay.
            </p>
          </div>
        </div>

        <div className="mt-6 grid items-start gap-8 lg:grid-cols-12">
          {/* Booking Form */}
          <form
            onSubmit={handlePayWithRazorpay}
            className="relative space-y-5 border border-border bg-surface p-6 shadow-sm sm:p-8 lg:col-span-7"
          >
            <div className="border-b border-border pb-4">
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-ink-subtle">
                Step 01
              </p>
              <h2 className="mt-1 text-lg font-semibold tracking-tight text-ink">
                Trip & contact details
              </h2>
            </div>

            {paymentError && (
              <p className="rounded-md border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-500">
                {paymentError}
              </p>
            )}

            {!selectedCar.isAvailable && (
              <p className="rounded-md border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-700">
                This car is currently unavailable. Please select another car.
              </p>
            )}

            <div>
              <label className="mb-1.5 block text-sm font-medium text-ink">
                Select Vehicle
              </label>
              <select
                value={carId}
                onChange={(e) => setCarId(e.target.value)}
                className="w-full rounded-md border border-border bg-bg px-3.5 py-2.5 text-sm text-ink outline-none focus:border-accent"
              >
                {cars.map((car) => (
                  <option key={car._id} value={car._id}>
                    {car.name} — {formatINR(car.pricePerDay)}/day ({car.transmission})
                    {!car.isAvailable ? " • Unavailable" : ""}
                  </option>
                ))}
              </select>
            </div>

            {/* Drive option: self-drive or with a professional driver */}
            <div>
              <span className="mb-1.5 block text-sm font-medium text-ink">
                Drive option
              </span>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  {
                    value: "self",
                    icon: CarFront,
                    title: "Self-drive",
                    description: "You drive the car. No extra charges.",
                  },
                  {
                    value: "driver",
                    icon: User,
                    title: "With driver",
                    description: `Professional chauffeur · +${formatINR(DRIVER_FEE_PER_DAY)}/day`,
                  },
                ].map(({ value, icon: Icon, title, description }) => {
                  const selected = driveType === value;

                  return (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setDriveType(value)}
                      className={`flex items-start gap-3 rounded-md border p-3.5 text-left transition ${
                        selected
                          ? "border-accent bg-accent/5 ring-1 ring-accent/30"
                          : "border-border bg-bg hover:border-accent/50"
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md border ${
                          selected
                            ? "border-accent bg-accent text-accent-ink"
                            : "border-border bg-surface text-accent"
                        }`}
                      >
                        <Icon size={17} />
                      </span>
                      <span className="min-w-0">
                        <span className="flex items-center gap-2 text-sm font-semibold text-ink">
                          {title}
                          {selected && (
                            <CheckCircle2 size={14} className="shrink-0 text-accent" />
                          )}
                        </span>
                        <span className="mt-0.5 block text-xs leading-5 text-ink-muted">
                          {description}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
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
                  min={todayStr}
                  onChange={(e) => handlePickupDateChange(e.target.value)}
                  required
                  className="w-full rounded-md border border-border bg-bg px-3.5 py-2.5 text-sm text-ink outline-none focus:border-accent"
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
                  min={pickupDate || todayStr}
                  onChange={(e) => setReturnDate(e.target.value)}
                  required
                  className="w-full rounded-md border border-border bg-bg px-3.5 py-2.5 text-sm text-ink outline-none focus:border-accent"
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
                  className="w-full rounded-md border border-border bg-bg px-3.5 py-2.5 text-sm text-ink outline-none focus:border-accent"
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
                  className="w-full rounded-md border border-border bg-bg px-3.5 py-2.5 text-sm text-ink outline-none focus:border-accent"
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
                  className="w-full rounded-md border border-border bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle outline-none focus:border-accent"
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
                  className="w-full rounded-md border border-border bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle outline-none focus:border-accent"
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
                  className="w-full rounded-md border border-border bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle outline-none focus:border-accent"
                />
              </div>
            </div>

            {/* KYC: Aadhaar + driving licence required for rental verification */}
            <div className="border-t border-border pt-5">
              <div className="mb-4">
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-ink-subtle">
                  Identity verification
                </p>
                <h3 className="mt-1 text-base font-semibold tracking-tight text-ink">
                  Aadhaar &amp; driving licence
                </h3>
                <p className="mt-1 text-xs leading-5 text-ink-muted">
                  Required for rental verification. These details are saved to
                  your profile for future bookings.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-aadhaar"
                    className="mb-1.5 block text-sm font-medium text-ink"
                  >
                    Aadhaar Number
                  </label>
                  <input
                    id="booking-aadhaar"
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    value={aadhaarNumber}
                    onChange={(e) =>
                      setAadhaarNumber(formatAadhaarInput(e.target.value))
                    }
                    placeholder="123456789012"
                    maxLength={12}
                    required
                    className="w-full rounded-md border border-border bg-bg px-3.5 py-2.5 font-mono tracking-wider text-sm text-ink placeholder:tracking-normal placeholder:text-ink-subtle outline-none focus:border-accent"
                  />
                  <p className="mt-1.5 font-mono text-[10px] text-ink-subtle">
                    12 digits, cannot start with 0 or 1
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="booking-license"
                    className="mb-1.5 block text-sm font-medium text-ink"
                  >
                    Driving Licence Number
                  </label>
                  <input
                    id="booking-license"
                    type="text"
                    autoComplete="off"
                    value={drivingLicenseNumber}
                    onChange={(e) =>
                      setDrivingLicenseNumber(
                        formatDrivingLicenseInput(e.target.value)
                      )
                    }
                    placeholder="KA0120230001234"
                    maxLength={15}
                    required
                    className="w-full rounded-md border border-border bg-bg px-3.5 py-2.5 font-mono text-sm text-ink placeholder:text-ink-subtle outline-none focus:border-accent"
                  />
                  <p className="mt-1.5 font-mono text-[10px] text-ink-subtle">
                    15 characters, e.g. KA0120230001234
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-border pt-5">
              <button
                type="submit"
                disabled={isPaying || !selectedCar.isAvailable}
                className="flex w-full items-center justify-center gap-2 rounded-md border border-accent bg-accent py-3.5 text-sm font-semibold text-accent-ink transition hover:border-accent-hover hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
              >
                <CreditCard size={17} />
                {isPaying
                  ? "Opening Razorpay..."
                  : `Pay ${formatINR(totalPayableNow)} with Razorpay`}
              </button>

              <p className="mt-3 flex items-center justify-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                <ShieldCheck size={14} className="text-accent" />
                UPI, Cards, Netbanking supported • Deposit is refundable
              </p>
            </div>
          </form>

          {/* Price Summary Sidebar */}
          <aside className="relative h-fit rounded-md border border-border bg-surface lg:col-span-5">
            <CornerMarks />

            <img
              src={selectedCar.imageUrl}
              alt={selectedCar.name}
              className="aspect-[16/10] w-full rounded-t-md border-b border-border object-cover"
            />
            <div className="space-y-4 p-6">
              <div>
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-accent">
                  {selectedCar.category}
                </p>
                <h2 className="mt-1 text-xl font-bold text-ink">
                  {selectedCar.name}
                </h2>
                <p className="mt-1 font-mono text-[11px] text-ink-subtle">
                  {selectedCar.transmission} • {selectedCar.fuelType} •{" "}
                  {selectedCar.seats} seats
                </p>
              </div>

              <div className="space-y-2.5 border-t border-border pt-4 text-sm">
                <div className="flex justify-between gap-4 text-ink-muted">
                  <span>
                    {formatINR(selectedCar.pricePerDay)} × {rentalDays} day
                    {rentalDays > 1 ? "s" : ""}
                  </span>
                  <span className="font-mono">{formatINR(baseFare)}</span>
                </div>

                <div className="flex justify-between gap-4 text-ink-muted">
                  <span>Drive option</span>
                  <span className="font-mono">
                    {driveType === "driver" ? "With driver" : "Self-drive"}
                  </span>
                </div>

                {driveType === "driver" && (
                  <div className="flex justify-between gap-4 text-ink-muted">
                    <span>
                      Driver service ({formatINR(DRIVER_FEE_PER_DAY)} × {rentalDays}d)
                    </span>
                    <span className="font-mono">{formatINR(driverFee)}</span>
                  </div>
                )}

                <div className="flex justify-between gap-4 text-ink-muted">
                  <span>Refundable security deposit</span>
                  <span className="font-mono">{formatINR(deposit)}</span>
                </div>

                <div className="flex justify-between gap-4 border-t border-border pt-3 text-base font-bold text-ink">
                  <span>Total Payable</span>
                  <span className="font-mono text-accent">
                    {formatINR(totalPayableNow)}
                  </span>
                </div>
              </div>

              <div className="rounded-md border border-border bg-bg p-3.5 text-xs text-ink-muted">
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
