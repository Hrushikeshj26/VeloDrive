import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  CarFront,
  ChevronDown,
  RotateCcw,
  SearchX,
  X,
} from "lucide-react";
import { fetchCars } from "../services/api.js";
import CarFilters from "../components/cars/CarFilters.jsx";
import CarCard from "../components/cars/CarCard.jsx";
import { CornerMarks, Eyebrow } from "../components/common/Blueprint.jsx";

const DEFAULT_FILTERS = {
  search: "",
  category: "all",
  transmission: "all",
  fuelType: "all",
  maxPrice: 10000,
  onlyAvailable: false,
};

const formatINR = (value) => `₹${Number(value || 0).toLocaleString("en-IN")}`;

export default function Cars() {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");

  const [cars, setCars] = useState([]);
  const [filters, setFilters] = useState(() => ({
    ...DEFAULT_FILTERS,
    category: categoryParam || "all",
  }));
  const [sortBy, setSortBy] = useState("default");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Keep the category filter in sync if the URL query changes
  // (e.g. clicking a category link in the footer while already on /cars).
  useEffect(() => {
    if (categoryParam) {
      setFilters((prev) => ({ ...prev, category: categoryParam }));
    }
  }, [categoryParam]);

  useEffect(() => {
    let active = true;
    fetchCars()
      .then((data) => {
        if (!active) return;
        const list = Array.isArray(data) ? data : data.cars || data.data || [];
        setCars(list);
        const highest = Math.max(
          1000,
          ...list.map((c) => Number(c.pricePerDay) || 0)
        );
        setFilters((prev) => ({ ...prev, maxPrice: highest }));
      })
      .catch((err) => {
        if (active) setError(err.message || "Failed to load fleet.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const options = useMemo(() => {
    const uniq = (key) => [...new Set(cars.map((c) => c[key]).filter(Boolean))];
    const maxPrice = Math.max(
      1000,
      ...cars.map((c) => Number(c.pricePerDay) || 0)
    );
    return {
      categories: uniq("category"),
      transmissions: uniq("transmission"),
      fuelTypes: uniq("fuelType"),
      maxPrice,
    };
  }, [cars]);

  const filteredCars = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    return cars.filter((car) => {
      if (q) {
        const hay =
          `${car.name || ""} ${car.category || ""} ${car.transmission || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (filters.category !== "all" && car.category !== filters.category)
        return false;
      if (
        filters.transmission !== "all" &&
        car.transmission !== filters.transmission
      )
        return false;
      if (filters.fuelType !== "all" && car.fuelType !== filters.fuelType)
        return false;
      if (filters.onlyAvailable && !car.isAvailable) return false;
      if (Number(car.pricePerDay || 0) > Number(filters.maxPrice))
        return false;
      return true;
    });
  }, [cars, filters]);

  // Sorting is done on a copy so the original filtered list is untouched.
  const visibleCars = useMemo(() => {
    const list = [...filteredCars];

    if (sortBy === "price-low") {
      list.sort(
        (a, b) => Number(a.pricePerDay || 0) - Number(b.pricePerDay || 0)
      );
    } else if (sortBy === "price-high") {
      list.sort(
        (a, b) => Number(b.pricePerDay || 0) - Number(a.pricePerDay || 0)
      );
    } else if (sortBy === "name") {
      list.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
    }

    return list;
  }, [filteredCars, sortBy]);

  const resetFilters = () =>
    setFilters({ ...DEFAULT_FILTERS, maxPrice: options.maxPrice });

  // Small removable chips for currently active filters.
  const activeChips = useMemo(() => {
    const chips = [];

    if (filters.search.trim()) {
      chips.push({
        key: "search",
        label: `Search: "${filters.search.trim()}"`,
        clear: () => setFilters((prev) => ({ ...prev, search: "" })),
      });
    }

    if (filters.category !== "all") {
      chips.push({
        key: "category",
        label: filters.category,
        clear: () => setFilters((prev) => ({ ...prev, category: "all" })),
      });
    }

    if (filters.transmission !== "all") {
      chips.push({
        key: "transmission",
        label: filters.transmission,
        clear: () => setFilters((prev) => ({ ...prev, transmission: "all" })),
      });
    }

    if (filters.fuelType !== "all") {
      chips.push({
        key: "fuelType",
        label: filters.fuelType,
        clear: () => setFilters((prev) => ({ ...prev, fuelType: "all" })),
      });
    }

    if (filters.onlyAvailable) {
      chips.push({
        key: "onlyAvailable",
        label: "Available only",
        clear: () => setFilters((prev) => ({ ...prev, onlyAvailable: false })),
      });
    }

    if (Number(filters.maxPrice) < options.maxPrice) {
      chips.push({
        key: "maxPrice",
        label: `Up to ${formatINR(filters.maxPrice)} / day`,
        clear: () =>
          setFilters((prev) => ({ ...prev, maxPrice: options.maxPrice })),
      });
    }

    return chips;
  }, [filters, options.maxPrice]);

  return (
    <main className="bg-bg mx-4 text-ink sm:mx-8 lg:mx-50">
      {/* Page Header — blueprint title block */}
      <section className="px-5 pt-10 sm:px-8 lg:pt-14">
        <div className="relative border border-border bg-surface bp-grid p-6 sm:p-8">
          <CornerMarks />

          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <Eyebrow>Our Fleet</Eyebrow>
              <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                Explore cars
              </h1>
              <p className="mt-2 text-sm leading-6 text-ink-muted">
                Find the perfect ride for city errands, weekend getaways and
                everything in between.
              </p>
            </div>

            <span className="inline-flex w-fit items-center gap-2 rounded-md border border-border bg-bg px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-wider text-ink-muted">
              <CarFront size={15} className="text-accent" />
              <span>
                <strong className="font-semibold text-ink">
                  {loading ? "…" : cars.length}
                </strong>{" "}
                cars in fleet
              </span>
            </span>
          </div>
        </div>
      </section>

      <section className="space-y-5 px-5 pt-6 pb-16 sm:px-8">
        <CarFilters
          filters={filters}
          onChange={setFilters}
          onReset={resetFilters}
          options={options}
          totalCount={cars.length}
          filteredCount={filteredCars.length}
        />

        {/* Results Toolbar */}
        {!loading && !error && (
          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Showing{" "}
                <strong className="font-semibold text-ink">
                  {visibleCars.length}
                </strong>{" "}
                of {cars.length} cars
              </p>

              <div className="flex items-center gap-2">
                <label
                  htmlFor="sort-cars"
                  className="shrink-0 font-mono text-[10px] font-medium uppercase tracking-wider text-ink-subtle"
                >
                  Sort by
                </label>
                <div className="relative">
                  <select
                    id="sort-cars"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full appearance-none rounded-md border border-border bg-surface py-2 pr-9 pl-3.5 text-sm font-medium text-ink outline-none transition focus:border-accent"
                  >
                    <option value="default">Recommended</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="name">Name: A–Z</option>
                  </select>
                  <ChevronDown
                    size={15}
                    className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-ink-subtle"
                  />
                </div>
              </div>
            </div>

            {activeChips.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                {activeChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={chip.clear}
                    className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1.5 font-mono text-[11px] font-medium text-ink-muted transition hover:border-accent/50 hover:text-ink"
                  >
                    {chip.label}
                    <X size={13} className="text-ink-subtle" />
                  </button>
                ))}

                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-accent transition hover:text-accent-hover"
                >
                  <RotateCcw size={12} />
                  Clear all
                </button>
              </div>
            )}
          </div>
        )}

        {/* Loading Skeleton */}
        {loading && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((n) => (
              <div
                key={n}
                className="h-[360px] animate-pulse border border-border bg-surface"
              />
            ))}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="border border-red-500/30 bg-red-500/10 p-5 text-sm text-red-500">
            {error}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredCars.length === 0 && (
          <div className="relative flex flex-col items-center justify-center border border-dashed border-border bg-surface bp-grid px-6 py-16 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-md border border-border bg-bg text-accent">
              <SearchX size={22} />
            </span>
            <h2 className="mt-4 text-lg font-semibold text-ink">
              No cars match your filters
            </h2>
            <p className="mt-1.5 max-w-md text-sm leading-6 text-ink-muted">
              Try adjusting your search, price range or filters to see more
              vehicles.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex items-center gap-2 rounded-md border border-accent bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition hover:bg-accent-hover"
            >
              <RotateCcw size={15} />
              Clear all filters
            </button>
          </div>
        )}

        {/* Car Grid — max 3 columns */}
        {!loading && !error && visibleCars.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleCars.map((car) => (
              <CarCard key={car._id} car={car} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
