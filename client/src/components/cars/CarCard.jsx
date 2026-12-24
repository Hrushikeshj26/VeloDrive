import { ArrowUpRight, Fuel, Settings2, Sparkles, Users } from "lucide-react";
import { Link } from "react-router-dom";

const CarCard = ({ car }) => {
  const isAvailable = Boolean(car.isAvailable);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-md">
      {/* Image */}
      <div className="relative aspect-[16/9] overflow-hidden bg-surface-elevated">
        <img
          src={car.imageUrl}
          alt={car.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

        {/* Category + Featured */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span className="rounded-md border border-white/20 bg-black/45 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
            {car.category}
          </span>
          {car.featured && (
            <span className="inline-flex items-center gap-1 rounded-md bg-accent/95 px-2 py-1 text-[10px] font-semibold text-accent-ink">
              <Sparkles size={11} />
              Featured
            </span>
          )}
        </div>

        {/* Availability */}
        <span
          className={`absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-semibold backdrop-blur-md ${
            isAvailable
              ? "bg-white/95 text-emerald-700"
              : "bg-black/70 text-white"
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isAvailable ? "bg-emerald-500" : "bg-white"
            }`}
          />
          {isAvailable ? "Available" : "Booked"}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="truncate text-base font-semibold tracking-tight text-ink transition-colors group-hover:text-accent sm:text-lg">
            {car.name}
          </h3>

          <div className="shrink-0 text-right leading-tight">
            <p className="text-lg font-bold tracking-tight text-ink">
              ₹{Number(car.pricePerDay || 0).toLocaleString("en-IN")}
            </p>
            <p className="text-[11px] text-ink-subtle">/ day</p>
          </div>
        </div>

        {/* Specs */}
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-y border-border py-2.5 text-xs font-medium text-ink-muted">
          <span className="inline-flex items-center gap-1.5">
            <Settings2 size={14} className="text-accent" />
            {car.transmission}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Fuel size={14} className="text-accent" />
            {car.fuelType}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Users size={14} className="text-accent" />
            {car.seats} Seats
          </span>
        </div>

        {/* Deposit */}
        <div className="mt-2.5 flex items-center justify-between text-xs">
          <span className="text-ink-subtle">Refundable deposit</span>
          <span className="font-semibold text-ink">
            ₹{Number(car.securityDeposit ?? 3000).toLocaleString("en-IN")}
          </span>
        </div>

        {/* Actions */}
        <div className="mt-auto flex items-center gap-2 pt-3.5">
          <Link
            to={`/cars/${car._id}`}
            className="inline-flex flex-1 items-center justify-center rounded-lg border border-border bg-bg px-3 py-2 text-xs font-semibold text-ink transition hover:border-accent/50 hover:bg-surface-elevated sm:text-sm"
          >
            View details
          </Link>

          <Link
            to={`/booking/${car._id}`}
            aria-disabled={!isAvailable}
            onClick={(e) => {
              if (!isAvailable) e.preventDefault();
            }}
            className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition sm:text-sm ${
              isAvailable
                ? "bg-accent text-accent-ink hover:bg-accent-hover"
                : "cursor-not-allowed bg-surface-elevated text-ink-subtle"
            }`}
          >
            {isAvailable ? "Book now" : "Unavailable"}
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default CarCard;
