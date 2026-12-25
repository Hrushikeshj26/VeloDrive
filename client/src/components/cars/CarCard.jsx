import {
  ArrowUpRight,
  Fuel,
  Settings2,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

const formatINR = (value) => `₹${Number(value || 0).toLocaleString("en-IN")}`;

const CarCard = ({ car }) => {
  const isAvailable = Boolean(car?.isAvailable);
  const pricePerDay = car?.pricePerDay ?? 0;
  const deposit = car?.securityDeposit ?? 3000;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-md">
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-surface-elevated">
        <img
          src={car?.imageUrl}
          alt={car?.name || "Car"}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

        <div className="absolute left-2.5 top-2.5 flex flex-wrap items-center gap-1.5">
          {car?.category && (
            <span className="rounded-full bg-white/92 px-2 py-0.5 text-[10px] font-semibold text-zinc-800 shadow-sm backdrop-blur">
              {car.category}
            </span>
          )}
          {car?.featured && (
            <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold text-accent-ink shadow-sm">
              <Sparkles size={10} />
              Featured
            </span>
          )}
        </div>

        <span
          className={`absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold shadow-sm backdrop-blur ${
            isAvailable
              ? "bg-emerald-50/95 text-emerald-700 ring-1 ring-emerald-200/80"
              : "bg-zinc-900/80 text-zinc-100 ring-1 ring-white/10"
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${isAvailable ? "bg-emerald-500" : "bg-zinc-400"}`}
          />
          {isAvailable ? "Available" : "Booked"}
        </span>

        <div className="absolute bottom-2.5 left-2.5 inline-flex items-end gap-1 rounded-lg bg-black/35 px-2 py-1 text-white backdrop-blur-md">
          <span className="text-base font-bold leading-none tracking-tight">
            {formatINR(pricePerDay)}
          </span>
          <span className="pb-px text-[10px] font-medium text-white/80">/ day</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-3">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
            {car?.brand || car?.category || "VeloDrive"} · Self-drive
          </p>
          <h3 className="mt-0.5 truncate text-base font-semibold tracking-tight text-ink" title={car?.name}>
            {car?.name || "Unnamed car"}
          </h3>
        </div>

        {/* Specs */}
        <div className="mt-3 grid grid-cols-3 gap-1.5">
          <div className="flex items-center justify-center gap-1.5 rounded-lg bg-bg px-2 py-1.5 text-[11px] font-medium text-ink ring-1 ring-border/60">
            <Settings2 size={13} className="shrink-0 text-accent" />
            <span className="truncate">{car?.transmission || "—"}</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 rounded-lg bg-bg px-2 py-1.5 text-[11px] font-medium text-ink ring-1 ring-border/60">
            <Fuel size={13} className="shrink-0 text-accent" />
            <span className="truncate">{car?.fuelType || "—"}</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 rounded-lg bg-bg px-2 py-1.5 text-[11px] font-medium text-ink ring-1 ring-border/60">
            <Users size={13} className="shrink-0 text-accent" />
            <span className="truncate">{car?.seats ? `${car.seats} Seats` : "—"}</span>
          </div>
        </div>

        {/* Deposit */}
        <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-border/70 pt-2.5 text-xs">
          <span className="inline-flex items-center gap-1.5 text-ink-muted">
            <ShieldCheck size={13} className="shrink-0 text-accent" />
            Refundable deposit
          </span>
          <span className="font-semibold text-ink">{formatINR(deposit)}</span>
        </div>

        {/* Actions */}
        <div className="mt-3 grid grid-cols-2 gap-2">
          <Link
            to={`/cars/${car?._id}`}
            className="inline-flex items-center justify-center rounded-lg border border-border bg-transparent px-3 py-2 text-sm font-semibold text-ink transition-colors hover:border-accent/40 hover:bg-surface-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring-accent"
          >
            Details
          </Link>

          <Link
            to={`/booking/${car?._id}`}
            aria-disabled={!isAvailable}
            tabIndex={isAvailable ? 0 : -1}
            onClick={(e) => {
              if (!isAvailable) e.preventDefault();
            }}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring-accent ${
              isAvailable
                ? "bg-accent text-accent-ink hover:bg-accent-hover"
                : "pointer-events-none bg-surface-elevated text-ink-subtle ring-1 ring-border"
            }`}
          >
            {isAvailable ? "Book now" : "Unavailable"}
            {isAvailable && <ArrowUpRight size={14} />}
          </Link>
        </div>
      </div>
    </article>
  );
};

export default CarCard;
