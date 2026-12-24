import { ChevronDown, RotateCcw, Search, SlidersHorizontal } from "lucide-react";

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
      className="rounded-3xl border border-border bg-surface p-5 shadow-sm sm:p-6"
    >
      {/* Top Row: Search + Count + Reset */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search
            size={16}
            className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-ink-subtle"
          />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => updateField("search", e.target.value)}
            placeholder="Search cars by model, type, or transmission..."
            className="w-full rounded-2xl border border-border bg-bg py-3 pr-4 pl-11 text-sm text-ink placeholder:text-ink-subtle outline-none transition focus:border-accent focus:ring-2 focus:ring-ring-accent/25"
          />
        </div>

        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-bg px-3.5 py-2 text-xs font-medium text-ink-muted">
            <SlidersHorizontal size={13} className="text-accent" />
            <span>
              <strong className="font-semibold text-ink">{filteredCount}</strong>{" "}
              of {totalCount} cars
            </span>
          </span>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg px-3.5 py-2 text-xs font-semibold text-ink transition hover:border-accent/50 hover:text-accent"
            >
              <RotateCcw size={13} />
              Reset
            </button>
          )}
        </div>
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
                className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "bg-accent text-accent-ink shadow-xs"
                    : "border border-border bg-bg text-ink-muted hover:border-accent/40 hover:text-ink"
                }`}
              >
                {cat === "all" ? "All vehicles" : cat}
              </button>
            );
          })}
        </div>
      )}

      {/* Divider */}
      <div className="my-4 border-t border-border/70" />

      {/* Bottom Controls */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:items-center">
        {/* Transmission */}
        <div className="relative">
          <select
            value={filters.transmission}
            onChange={(e) => updateField("transmission", e.target.value)}
            aria-label="Transmission"
            className="w-full appearance-none rounded-xl border border-border bg-bg py-2.5 pr-9 pl-3.5 text-sm font-medium text-ink outline-none transition focus:border-accent"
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
            className="w-full appearance-none rounded-xl border border-border bg-bg py-2.5 pr-9 pl-3.5 text-sm font-medium text-ink outline-none transition focus:border-accent"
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
            className="w-full appearance-none rounded-xl border border-border bg-bg py-2.5 pr-9 pl-3.5 text-sm font-medium text-ink outline-none transition focus:border-accent"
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
          className="flex items-center justify-between rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm font-medium text-ink transition hover:border-accent/40"
        >
          <span>Available only</span>
          <span
            className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
              filters.onlyAvailable ? "bg-accent" : "bg-surface-elevated"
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
