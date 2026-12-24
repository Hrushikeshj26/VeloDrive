import {
  ArrowUpRight,
  Fuel,
  Settings2,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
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
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

        {/* Top Left: Category + Featured */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span className="rounded-full border border-white/15 bg-zinc-950/65 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-md">
            {car.category}
          </span>

          {car.featured && (
            <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-semibold text-accent-ink shadow-xs">
              <Sparkles size={11} />
              Featured
            </span>
          )}
        </div>

        {/* Top Right: Availability */}
        <span
          className={`absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold backdrop-blur-md ${
            isAvailable
              ? "bg-white/95 text-emerald-700"
              : "bg-zinc-950/80 text-zinc-200"
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isAvailable ? "bg-emerald-500" : "bg-zinc-400"
            }`}
          />
          {isAvailable ? "Available" : "Booked"}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        {/* Title & Daily Rate */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-lg font-bold tracking-tight text-ink transition-colors group-hover:text-accent">
              {car.name}
            </h3>
            <p className="text-xs text-ink-muted">
              {car.brand || car.category} · Self-drive
            </p>
          </div>

          <div className="shrink-0 text-right leading-tight">
            <p className="text-xl font-bold tracking-tight text-ink">
              ₹{Number(car.pricePerDay || 0).toLocaleString("en-IN")}
            </p>
            <p className="text-[11px] font-medium text-ink-subtle">/ day</p>
          </div>
        </div>

        {/* Compact 3-Column Spec Grid */}
        <div className="mt-3 grid grid-cols-3 gap-2 border-y border-border/70 py-2.5">
          <div className="flex items-center justify-center gap-1.5 rounded-lg bg-bg px-2 py-1.5 text-xs font-semibold text-ink">
            <Settings2 size={14} className="shrink-0 text-accent" />
            <span className="truncate">{car.transmission}</span>
          </div>

          <div className="flex items-center justify-center gap-1.5 rounded-lg bg-bg px-2 py-1.5 text-xs font-semibold text-ink">
            <Fuel size={14} className="shrink-0 text-accent" />
            <span className="truncate">{car.fuelType}</span>
          </div>

          <div className="flex items-center justify-center gap-1.5 rounded-lg bg-bg px-2 py-1.5 text-xs font-semibold text-ink">
            <Users size={14} className="shrink-0 text-accent" />
            <span className="truncate">{car.seats} Seats</span>
          </div>
        </div>

        {/* Deposit */}
        <div className="mt-2.5 flex items-center justify-between text-xs">
          <span className="inline-flex items-center gap-1.5 text-ink-muted">
            <ShieldCheck size={14} className="text-accent" />
            Refundable deposit
          </span>
          <span className="font-semibold text-ink">
            ₹{Number(car.securityDeposit ?? 3000).toLocaleString("en-IN")}
          </span>
        </div>

        {/* Actions */}
        <div className="mt-auto flex items-center gap-2 pt-3.5">
          <Link
            to={`/cars/${car._id}`}
            className="inline-flex flex-1 items-center justify-center rounded-xl border border-border bg-bg px-3 py-2 text-sm font-semibold text-ink transition hover:border-accent/50 hover:bg-surface-elevated"
          >
            Details
          </Link>

          <Link
            to={`/booking/${car._id}`}
            aria-disabled={!isAvailable}
            onClick={(e) => {
              if (!isAvailable) e.preventDefault();
            }}
            className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold transition ${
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
