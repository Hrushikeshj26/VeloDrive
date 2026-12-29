import { ChevronDown, RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import { CornerMarks } from "../common/Blueprint.jsx";

const CarFilters = ({
  filters,
  onChange,
  onReset,
  options = {},
  totalCount = 0,
  filteredCount = 0,
}) => {
  const {
    categories = [],
    transmissions = [],
    fuelTypes = [],
    maxPrice = 10000,
  } = options;

  const updateField = (key, value) => {
    onChange({ ...filters, [key]: value });
  };

  const hasActiveFilters =
    Boolean(filters.search?.trim()) ||
    filters.category !== "all" ||
    filters.transmission !== "all" ||
    filters.fuelType !== "all" ||
    filters.onlyAvailable ||
    Number(filters.maxPrice) < maxPrice;

  const currentMaxPrice = Math.min(Number(filters.maxPrice || maxPrice), maxPrice);

  return (
    <section
      aria-label="Filter vehicles"
      className="relative border border-border bg-surface p-5 sm:p-6"
    >
      <CornerMarks />

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-bg text-accent">
            <SlidersHorizontal size={17} />
          </span>
          <div>
            <h2 className="text-sm font-semibold text-ink">Filters</h2>
            <p className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
              Refine your search
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-md border border-border bg-bg px-3 py-1.5 font-mono text-[11px] font-medium text-ink-muted">
            <strong className="font-semibold text-ink">{filteredCount}</strong> of{" "}
            {totalCount} cars
          </span>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-bg px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink transition hover:border-accent/60 hover:text-accent"
            >
              <RotateCcw size={13} />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Search */}
      <div className="relative mt-5">
        <Search
          size={17}
          className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-ink-subtle"
        />
        <input
          type="text"
          value={filters.search}
          onChange={(e) => updateField("search", e.target.value)}
          placeholder="Search cars by model, type, or transmission..."
          className="w-full rounded-md border border-border bg-bg py-3 pr-4 pl-11 text-sm text-ink placeholder:text-ink-subtle outline-none transition focus:border-accent focus:ring-2 focus:ring-ring-accent/25"
        />
      </div>

      {/* Category Chips */}
      {categories.length > 0 && (
        <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1">
          {["all", ...categories].map((cat) => {
            const active = filters.category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => updateField("category", cat)}
                className={`shrink-0 rounded-md border px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-wider transition ${
                  active
                    ? "border-accent bg-accent text-accent-ink"
                    : "border-border bg-bg text-ink-muted hover:border-accent/50 hover:text-ink"
                }`}
              >
                {cat === "all" ? "All vehicles" : cat}
              </button>
            );
          })}
        </div>
      )}

      {/* Bottom Controls */}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:items-center">
        {/* Transmission */}
        <div className="relative">
          <select
            value={filters.transmission}
            onChange={(e) => updateField("transmission", e.target.value)}
            aria-label="Transmission"
            className="w-full appearance-none rounded-md border border-border bg-bg py-3 pr-9 pl-3.5 text-sm font-medium text-ink outline-none transition focus:border-accent"
          >
            <option value="all">All transmissions</option>
            {transmissions.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <ChevronDown
            size={15}
            className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-ink-subtle"
          />
        </div>

        {/* Fuel Type */}
        <div className="relative">
          <select
            value={filters.fuelType}
            onChange={(e) => updateField("fuelType", e.target.value)}
            aria-label="Fuel type"
            className="w-full appearance-none rounded-md border border-border bg-bg py-3 pr-9 pl-3.5 text-sm font-medium text-ink outline-none transition focus:border-accent"
          >
            <option value="all">All fuel types</option>
            {fuelTypes.map((fuel) => (
              <option key={fuel} value={fuel}>
                {fuel}
              </option>
            ))}
          </select>
          <ChevronDown
            size={15}
            className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-ink-subtle"
          />
        </div>

        {/* Max Price */}
        <div className="relative">
          <select
            value={currentMaxPrice >= maxPrice ? "all" : String(currentMaxPrice)}
            onChange={(e) =>
              updateField(
                "maxPrice",
                e.target.value === "all" ? maxPrice : Number(e.target.value)
              )
            }
            aria-label="Max price per day"
            className="w-full appearance-none rounded-md border border-border bg-bg py-3 pr-9 pl-3.5 text-sm font-medium text-ink outline-none transition focus:border-accent"
          >
            <option value="all">Any price / day</option>
            <option value="2000">Under ₹2,000 / day</option>
            <option value="3500">Under ₹3,500 / day</option>
            <option value="5000">Under ₹5,000 / day</option>
            <option value="7500">Under ₹7,500 / day</option>
            <option value="10000">Under ₹10,000 / day</option>
          </select>
          <ChevronDown
            size={15}
            className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-ink-subtle"
          />
        </div>

        {/* Availability Switch */}
        <button
          type="button"
          role="switch"
          aria-checked={Boolean(filters.onlyAvailable)}
          onClick={() => updateField("onlyAvailable", !filters.onlyAvailable)}
          className="flex items-center justify-between rounded-md border border-border bg-bg px-3.5 py-3 text-sm font-medium text-ink transition hover:border-accent/50"
        >
          <span>Available only</span>
          <span
            className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition-colors ${
              filters.onlyAvailable
                ? "border-accent bg-accent"
                : "border-border bg-surface-elevated"
            }`}
          >
            <span
              className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-xs transition-transform ${
                filters.onlyAvailable ? "translate-x-4.5" : "translate-x-1"
              }`}
            />
          </span>
        </button>
      </div>
    </section>
  );
};

export default CarFilters;
