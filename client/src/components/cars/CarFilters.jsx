import { RotateCcw, Search, SlidersHorizontal } from "lucide-react";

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

  return (
    <section
      aria-label="Filter vehicles"
      className="rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-5"
    >
      {/* Top Row: Search + Reset */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1">
          <Search
            size={16}
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-ink-subtle"
          />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => updateField("search", e.target.value)}
            placeholder="Search by model or category (e.g. Creta, SUV, Automatic)..."
            className="w-full rounded-xl border border-border bg-bg py-2.5 pr-4 pl-10 text-sm text-ink placeholder:text-ink-subtle outline-none transition focus:border-accent focus:ring-2 focus:ring-ring-accent/30"
          />
        </div>

        <div className="flex items-center justify-between gap-3 md:justify-end">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
            <SlidersHorizontal size={14} className="text-accent" />
            Showing {filteredCount} of {totalCount} cars
          </span>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-bg px-3 py-2 text-xs font-semibold text-ink transition hover:border-accent/50 hover:bg-surface-elevated"
            >
              <RotateCcw size={13} />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Filter Controls */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {/* Category */}
        <select
          value={filters.category}
          onChange={(e) => updateField("category", e.target.value)}
          aria-label="Category"
          className="rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-accent"
        >
          <option value="all">All categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        {/* Transmission */}
        <select
          value={filters.transmission}
          onChange={(e) => updateField("transmission", e.target.value)}
          aria-label="Transmission"
          className="rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-accent"
        >
          <option value="all">All transmissions</option>
          {transmissions.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>

        {/* Fuel Type */}
        <select
          value={filters.fuelType}
          onChange={(e) => updateField("fuelType", e.target.value)}
          aria-label="Fuel type"
          className="rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-accent"
        >
          <option value="all">All fuel types</option>
          {fuelTypes.map((fuel) => (
            <option key={fuel} value={fuel}>
              {fuel}
            </option>
          ))}
        </select>

        {/* Max Price Per Day */}
        <div className="flex flex-col justify-center rounded-xl border border-border bg-bg px-3.5 py-2">
          <div className="flex items-center justify-between text-[11px] font-medium text-ink-muted">
            <span>Max / day</span>
            <span className="font-semibold text-ink">
              ₹{Number(filters.maxPrice || maxPrice).toLocaleString("en-IN")}
            </span>
          </div>
          <input
            type="range"
            min={500}
            max={Math.max(maxPrice, 1000)}
            step={100}
            value={Math.min(Number(filters.maxPrice || maxPrice), maxPrice)}
            onChange={(e) => updateField("maxPrice", Number(e.target.value))}
            className="mt-1 h-1.5 w-full cursor-pointer accent-orange-500"
          />
        </div>

        {/* Availability Toggle */}
        <label className="flex cursor-pointer items-center justify-between rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm font-medium text-ink transition hover:border-accent/40">
          <span>Available only</span>
          <input
            type="checkbox"
            checked={Boolean(filters.onlyAvailable)}
            onChange={(e) => updateField("onlyAvailable", e.target.checked)}
            className="h-4 w-4 rounded border-border accent-orange-500"
          />
        </label>
      </div>
    </section>
  );
};

export default CarFilters;
