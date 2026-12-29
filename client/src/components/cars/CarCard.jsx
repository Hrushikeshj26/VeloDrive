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
    <article className="group relative flex h-full flex-col border border-border bg-surface transition-colors duration-200 hover:border-accent/60">
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-surface-elevated">
        <img
          src={car?.imageUrl}
          alt={car?.name || "Car"}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

        <div className="absolute top-2.5 left-2.5 flex flex-wrap items-center gap-1.5">
          {car?.category && (
            <span className="rounded-sm border border-border bg-surface/95 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-ink backdrop-blur">
              {car.category}
            </span>
          )}
          {car?.featured && (
            <span className="inline-flex items-center gap-1 rounded-sm border border-accent bg-accent px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-accent-ink">
              <Sparkles size={10} />
              Featured
            </span>
          )}
        </div>

        <span
          className={`absolute top-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider backdrop-blur ${
            isAvailable
              ? "border-emerald-500/30 bg-surface/95 text-emerald-700"
              : "border-border bg-ink/85 text-bg"
          }`}
        >
          <span
            className={`h-1.5 w-1.5 ${isAvailable ? "bg-emerald-500" : "bg-bg/60"}`}
          />
          {isAvailable ? "Available" : "Booked"}
        </span>

        <div className="absolute bottom-2.5 left-2.5 inline-flex items-end gap-1 rounded-sm border border-border bg-surface/95 px-2 py-1 text-ink shadow-sm backdrop-blur">
          <span className="font-mono text-base font-semibold leading-none tracking-tight">
            {formatINR(pricePerDay)}
          </span>
          <span className="pb-px font-mono text-[10px] font-medium text-ink-subtle">
            / day
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        <div className="min-w-0">
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-ink-subtle">
            {car?.brand || car?.category || "VeloDrive"} · Self-drive or driver
          </p>
          <h3
            className="mt-1 truncate text-base font-semibold tracking-tight text-ink"
            title={car?.name}
          >
            {car?.name || "Unnamed car"}
          </h3>
        </div>

        {/* Specs */}
        <div className="mt-3 grid grid-cols-3 divide-x divide-border border border-border">
          <div className="flex items-center justify-center gap-1.5 px-2 py-2 text-[11px] font-medium text-ink">
            <Settings2 size={13} className="shrink-0 text-accent" />
            <span className="truncate">{car?.transmission || "—"}</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 px-2 py-2 text-[11px] font-medium text-ink">
            <Fuel size={13} className="shrink-0 text-accent" />
            <span className="truncate">{car?.fuelType || "—"}</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 px-2 py-2 text-[11px] font-medium text-ink">
            <Users size={13} className="shrink-0 text-accent" />
            <span className="truncate">
              {car?.seats ? `${car.seats} Seats` : "—"}
            </span>
          </div>
        </div>

        {/* Deposit */}
        <div className="mt-3 flex items-center justify-between gap-2 border-t border-border pt-2.5 text-xs">
          <span className="inline-flex items-center gap-1.5 text-ink-muted">
            <ShieldCheck size={13} className="shrink-0 text-accent" />
            Refundable deposit
          </span>
          <span className="font-mono font-semibold text-ink">
            {formatINR(deposit)}
          </span>
        </div>

        {/* Actions */}
        <div className="mt-3 grid grid-cols-2 gap-2">
          <Link
            to={`/cars/${car?._id}`}
            className="inline-flex items-center justify-center rounded-md border border-border bg-transparent px-3 py-2 text-sm font-semibold text-ink transition-colors hover:border-accent/50 hover:bg-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring-accent"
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
            className={`inline-flex items-center justify-center gap-1.5 rounded-md border px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring-accent ${
              isAvailable
                ? "border-accent bg-accent text-accent-ink hover:border-accent-hover hover:bg-accent-hover"
                : "pointer-events-none border-border bg-surface-elevated text-ink-subtle"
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
