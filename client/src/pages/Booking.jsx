import { useMemo, useState } from "react";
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

export default function Booking({
  cars = carsData,
  selectedCarId,
  whatsappNumber = "919876543210",
  onBackToFleet,
}) {
  const availableCars = cars.filter((c) => c.isAvailable !== false);
  const fallbackCars = availableCars.length ? availableCars : cars;

  const [carId, setCarId] = useState(
    selectedCarId || fallbackCars[0]?._id || "",
  );
  const [pickupHub, setPickupHub] = useState(HUBS[0]);
  const [dropHub, setDropHub] = useState(HUBS[0]);
  const [pickupDate, setPickupDate] = useState("2026-12-24");
  const [returnDate, setReturnDate] = useState("2026-12-26");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const selectedCar = useMemo(
    () => cars.find((c) => c._id === carId) || fallbackCars[0],
    [cars, fallbackCars, carId],
  );

  const rentalDays = useMemo(
    () => diffDays(pickupDate, returnDate),
    [pickupDate, returnDate],
  );

  const baseFare = selectedCar ? selectedCar.pricePerDay * rentalDays : 0;
  const deposit = selectedCar ? selectedCar.securityDeposit || 3000 : 3000;
  const totalPayableNow = baseFare + deposit;

  const whatsappUrl = useMemo(() => {
    if (!selectedCar) return "#";
    const message = [
      `Hi VeloDrive, I want to book a car:`,
      `• Car: ${selectedCar.name} (${selectedCar.transmission})`,
      `• Dates: ${pickupDate} to ${returnDate} (${rentalDays} day${rentalDays > 1 ? "s" : ""})`,
      `• Pickup: ${pickupHub}`,
      `• Drop-off: ${dropHub}`,
      `• Est. Fare: ₹${baseFare} (+ ₹${deposit} refundable deposit)`,
      customerName ? `• Name: ${customerName}` : null,
      customerPhone ? `• Phone: ${customerPhone}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  }, [
    selectedCar,
    pickupDate,
    returnDate,
    rentalDays,
    pickupHub,
    dropHub,
    baseFare,
    deposit,
    customerName,
    customerPhone,
    whatsappNumber,
  ]);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (!selectedCar) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-10 text-center">
        <p className="text-zinc-600">
          No cars available for booking right now.
        </p>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Book Your Ride</h1>
          <p className="text-sm text-zinc-600">
            Estimate your rental fare and send an instant WhatsApp enquiry.
          </p>
        </div>
        {onBackToFleet && (
          <button
            type="button"
            onClick={onBackToFleet}
            className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-sm font-medium text-zinc-700 hover:bg-zinc-100"
          >
            Back to Fleet
          </button>
        )}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm lg:col-span-2"
        >
          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700">
              Select Vehicle
            </label>
            <select
              value={selectedCar._id}
              onChange={(e) => {
                setCarId(e.target.value);
                setSubmitted(false);
              }}
              className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-900"
            >
              {cars.map((car) => (
                <option key={car._id} value={car._id}>
                  {car.name} — ₹{car.pricePerDay}/day ({car.transmission})
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700">
                Pickup Date
              </label>
              <input
                type="date"
                value={pickupDate}
                onChange={(e) => {
                  setPickupDate(e.target.value);
                  setSubmitted(false);
                }}
                required
                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700">
                Return Date
              </label>
              <input
                type="date"
                value={returnDate}
                min={pickupDate}
                onChange={(e) => {
                  setReturnDate(e.target.value);
                  setSubmitted(false);
                }}
                required
                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700">
                Pickup Hub
              </label>
              <select
                value={pickupHub}
                onChange={(e) => setPickupHub(e.target.value)}
                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
              >
                {HUBS.map((hub) => (
                  <option key={hub} value={hub}>
                    {hub}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700">
                Drop-off Hub
              </label>
              <select
                value={dropHub}
                onChange={(e) => setDropHub(e.target.value)}
                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
              >
                {HUBS.map((hub) => (
                  <option key={hub} value={hub}>
                    {hub}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700">
                Your Name
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Hrushikesh Jadhav"
                required
                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700">
                Phone / WhatsApp Number
              </label>
              <input
                type="tel"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="9876543210"
                required
                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="submit"
              className="rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800"
            >
              Lock Summary
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              Book via WhatsApp
            </a>
          </div>

          {submitted && (
            <p className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800">
              Demo summary ready for <strong>{customerName}</strong> — click{" "}
              <strong>Book via WhatsApp</strong> to send your pre-filled
              enquiry.
            </p>
          )}
        </form>

        <aside className="h-fit overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
          <img
            src={selectedCar.imageUrl}
            alt={selectedCar.name}
            className="h-44 w-full object-cover"
          />
          <div className="space-y-3 p-5">
            <div>
              <h2 className="text-lg font-bold text-zinc-900">
                {selectedCar.name}
              </h2>
              <p className="text-xs text-zinc-500">
                {selectedCar.category} • {selectedCar.transmission} •{" "}
                {selectedCar.seats} seats
              </p>
            </div>

            <div className="space-y-2 border-t border-zinc-100 pt-3 text-sm">
              <div className="flex justify-between text-zinc-600">
                <span>
                  ₹{selectedCar.pricePerDay} × {rentalDays} day
                  {rentalDays > 1 ? "s" : ""}
                </span>
                <span>₹{baseFare}</span>
              </div>
              <div className="flex justify-between text-zinc-600">
                <span>Refundable deposit</span>
                <span>₹{deposit}</span>
              </div>
              <div className="flex justify-between border-t border-zinc-100 pt-2 font-bold text-zinc-900">
                <span>Estimated total</span>
                <span>₹{totalPayableNow}</span>
              </div>
            </div>

            <p className="text-xs text-zinc-500">
              Pickup: {pickupHub}
              <br />
              Drop-off: {dropHub}
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
