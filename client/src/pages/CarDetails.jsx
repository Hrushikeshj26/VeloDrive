import { useParams, Link } from "react-router-dom";
import { carsData } from "../services/cars.js";
import {
  ArrowLeft,
  ArrowUpRight,
  Users,
  Fuel,
  Settings2,
  ShieldCheck,
} from "lucide-react";

function CarDetails() {
  const { id } = useParams();

  // Find the car matching the URL ID
  const car = carsData.find((item) => item._id === id);

  // Not found state
  if (!car) {
    return (
      <main className="flex min-h-[70vh] flex-col items-center justify-center bg-bg px-5 text-center text-ink">
        <h1 className="text-2xl font-bold tracking-tight">Car not found</h1>
        <p className="mt-2 text-sm text-ink-muted">
          The vehicle you are looking for does not exist or was removed.
        </p>
        <Link
          to="/cars"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition hover:bg-accent-hover"
        >
          <ArrowLeft size={16} />
          Back to fleet
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-bg text-ink transition-colors duration-200">
      <div className="mx-auto max-w-6xl px-5 py-10 lg:px-8 lg:py-14">
        <Link
          to="/cars"
          className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition hover:text-ink"
        >
          <ArrowLeft size={16} />
          Back to cars
        </Link>

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-12">
          {/* Car Image */}
          <div className="relative overflow-hidden rounded-3xl border border-border bg-surface lg:col-span-7">
            <img
              src={car.imageUrl}
              alt={car.name}
              className="aspect-[16/10] w-full object-cover"
            />

            <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
              <span className="rounded-full border border-border/60 bg-surface/90 px-3 py-1 text-xs font-medium text-ink backdrop-blur">
                {car.category}
              </span>

              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold backdrop-blur ${
                  car.isAvailable
                    ? "bg-emerald-500/90 text-white"
                    : "bg-ink/80 text-bg"
                }`}
              >
                {car.isAvailable ? "Available" : "Booked"}
              </span>
            </div>
          </div>

          {/* Car Information */}
          <div className="rounded-3xl border border-border bg-surface p-6 sm:p-8 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              {car.category}
            </p>

            <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-ink">
              {car.name}
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              A comfortable, well-maintained ride ready for city trips and
              highway getaways.
            </p>

            {/* Specs Grid */}
            <div className="mt-7 grid grid-cols-2 gap-3">
              <div className="flex items-center gap-3 rounded-2xl border border-border bg-bg p-3.5">
                <Users size={18} className="shrink-0 text-accent" />
                <div>
                  <p className="text-xs text-ink-subtle">Seats</p>
                  <p className="text-sm font-semibold">{car.seats} People</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-border bg-bg p-3.5">
                <Fuel size={18} className="shrink-0 text-accent" />
                <div>
                  <p className="text-xs text-ink-subtle">Fuel</p>
                  <p className="text-sm font-semibold">{car.fuelType}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-border bg-bg p-3.5">
                <Settings2 size={18} className="shrink-0 text-accent" />
                <div>
                  <p className="text-xs text-ink-subtle">Transmission</p>
                  <p className="text-sm font-semibold">{car.transmission}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-border bg-bg p-3.5">
                <ShieldCheck size={18} className="shrink-0 text-accent" />
                <div>
                  <p className="text-xs text-ink-subtle">Availability</p>
                  <p className="text-sm font-semibold">
                    {car.isAvailable ? "Available" : "Unavailable"}
                  </p>
                </div>
              </div>
            </div>

            {/* Pricing & CTA */}
            <div className="mt-7 border-t border-border pt-6">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs text-ink-subtle">Rental price</p>
                  <p className="text-3xl font-bold text-ink">
                    ₹{car.pricePerDay.toLocaleString("en-IN")}
                    <span className="text-sm font-normal text-ink-subtle">
                      {" "}
                      / day
                    </span>
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-xs text-ink-subtle">Refundable deposit</p>
                  <p className="text-base font-semibold text-ink">
                    ₹{(car.securityDeposit ?? 3000).toLocaleString("en-IN")}
                  </p>
                </div>
              </div>

              <Link
                to={`/booking/${car._id}`}
                aria-disabled={!car.isAvailable}
                className={`mt-6 flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-semibold transition ${
                  car.isAvailable
                    ? "bg-accent text-accent-ink hover:bg-accent-hover"
                    : "pointer-events-none bg-surface-elevated text-ink-subtle"
                }`}
              >
                {car.isAvailable ? (
                  <>
                    Book this car
                    <ArrowUpRight size={17} />
                  </>
                ) : (
                  "Currently unavailable"
                )}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default CarDetails;
