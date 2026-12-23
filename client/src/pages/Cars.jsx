
import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Search,
  SlidersHorizontal,
  ArrowUpDown,
  X,
  CarFront,
  ArrowRight,
  RotateCcw,
} from "lucide-react";

import CarCard from "../components/cars/CarCard";
import { carsData } from "../services/cars.js";

const categories = ["All Cars", "SUV", "Hatchback", "Sedan", "Luxury"];
const transmissions = ["All", "Manual", "Automatic"];
const fuelTypes = ["All", "Petrol", "Diesel", "Electric"];

const Cars = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Initialize filters from URL
  const [search, setSearch] = useState(
    searchParams.get("location") || ""
  );

  const [category, setCategory] = useState(
    categories.includes(searchParams.get("category"))
      ? searchParams.get("category")
      : "All Cars"
  );

  const [transmission, setTransmission] = useState("All");
  const [fuelType, setFuelType] = useState("All");
  const [availability, setAvailability] = useState("All");
  const [sortBy, setSortBy] = useState("featured");

  const [showFilters, setShowFilters] = useState(false);

  // Filter and sort cars
  const filteredCars = useMemo(() => {
    let result = [...carsData];

    // Search by car name
    if (search.trim()) {
      result = result.filter((car) =>
        car.name.toLowerCase().includes(search.trim().toLowerCase())
      );
    }

    // Category filter
    if (category !== "All Cars") {
      result = result.filter(
        (car) => car.category === category
      );
    }

    // Transmission filter
    if (transmission !== "All") {
      result = result.filter(
        (car) => car.transmission === transmission
      );
    }

    // Fuel filter
    if (fuelType !== "All") {
      result = result.filter(
        (car) => car.fuelType === fuelType
      );
    }

    // Availability filter
    if (availability === "Available") {
      result = result.filter((car) => car.isAvailable);
    } else if (availability === "Booked") {
      result = result.filter((car) => !car.isAvailable);
    }

    // Sorting
    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.pricePerDay - b.pricePerDay);
        break;

      case "price-high":
        result.sort((a, b) => b.pricePerDay - a.pricePerDay);
        break;

      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;

      case "featured":
      default:
        result.sort((a, b) => Number(b.featured) - Number(a.featured));
        break;
    }

    return result;
  }, [search, category, transmission, fuelType, availability, sortBy]);

  const activeFilters =
    (category !== "All Cars" ? 1 : 0) +
    (transmission !== "All" ? 1 : 0) +
    (fuelType !== "All" ? 1 : 0) +
    (availability !== "All" ? 1 : 0);

  const clearFilters = () => {
    setSearch("");
    setCategory("All Cars");
    setTransmission("All");
    setFuelType("All");
    setAvailability("All");
    setSortBy("featured");
    setSearchParams({});
  };

  return (
    <main className="min-h-screen bg-bg text-ink">

      {/* Page Header */}
      <section className="border-b rounded-br-2xl rounded-bl-2xl shadow-xs border-border bg-surface">
        <div className="mx-30 max-w-8xl px-5 py-12 sm:px-8 lg:py-16">

          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">

            <div>
              <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                <CarFront size={16} />
                THE VELODRIVE COLLECTION
              </div>

              <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                Find your perfect drive.
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-ink-muted sm:text-base">
                From everyday comfort to unforgettable journeys,
                discover a car that fits your plans.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-border bg-bg px-4 py-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <CarFront size={21} />
              </div>

              <div>
                <p className="text-xl font-semibold">
                  {carsData.length}
                </p>
                <p className="text-xs text-ink-subtle">
                  Cars in our fleet
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Main Content */}
      <section className="mx-30 max-w-8xl px-5 py-10 sm:px-8 lg:py-14">

        {/* Search & Sort */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

          {/* Search */}
          <div className="flex flex-1 items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3 transition focus-within:border-accent lg:max-w-md">
            <Search size={19} className="shrink-0 text-ink-subtle" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by car name..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-ink-subtle"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="text-ink-subtle hover:text-ink"
              >
                <X size={17} />
              </button>
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3">

            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                showFilters
                  ? "border-accent bg-accent/10 text-accent"
                  : "border-border bg-surface text-ink hover:bg-surface-elevated"
              }`}
            >
              <SlidersHorizontal size={17} />
              Filters
              {activeFilters > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[10px] text-accent-ink">
                  {activeFilters}
                </span>
              )}
            </button>

            <div className="flex items-center gap-2 rounded-xl border border-border bg-surface px-3.5 py-3">
              <ArrowUpDown size={16} className="text-ink-subtle" />

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort cars"
                className="max-w-[160px] bg-transparent text-sm font-medium text-ink outline-none"
              >
                <option value="featured">Featured first</option>
                <option value="price-low">Price: Low to high</option>
                <option value="price-high">Price: High to low</option>
                <option value="name">Name: A to Z</option>
              </select>
            </div>

          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="mt-5 rounded-2xl border border-border bg-surface p-5 sm:p-6">

            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="font-semibold">Refine your search</h3>
                <p className="mt-1 text-xs text-ink-subtle">
                  Find the car that matches your preferences.
                </p>
              </div>

              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-accent-hover"
              >
                <RotateCcw size={14} />
                Reset all
              </button>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

              {/* Category */}
              <div>
                <label className="mb-2 block text-xs font-semibold text-ink-muted">
                  CAR CATEGORY
                </label>

                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl border border-border bg-bg px-3 py-3 text-sm outline-none focus:border-accent"
                >
                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              {/* Transmission */}
              <div>
                <label className="mb-2 block text-xs font-semibold text-ink-muted">
                  TRANSMISSION
                </label>

                <select
                  value={transmission}
                  onChange={(e) => setTransmission(e.target.value)}
                  className="w-full rounded-xl border border-border bg-bg px-3 py-3 text-sm outline-none focus:border-accent"
                >
                  {transmissions.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              {/* Fuel */}
              <div>
                <label className="mb-2 block text-xs font-semibold text-ink-muted">
                  FUEL TYPE
                </label>

                <select
                  value={fuelType}
                  onChange={(e) => setFuelType(e.target.value)}
                  className="w-full rounded-xl border border-border bg-bg px-3 py-3 text-sm outline-none focus:border-accent"
                >
                  {fuelTypes.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              {/* Availability */}
              <div>
                <label className="mb-2 block text-xs font-semibold text-ink-muted">
                  AVAILABILITY
                </label>

                <select
                  value={availability}
                  onChange={(e) => setAvailability(e.target.value)}
                  className="w-full rounded-xl border border-border bg-bg px-3 py-3 text-sm outline-none focus:border-accent"
                >
                  <option value="All">All Cars</option>
                  <option value="Available">Available</option>
                  <option value="Booked">Booked</option>
                </select>
              </div>

            </div>
          </div>
        )}

        {/* Category Quick Filters */}
        <div className="mt-8 flex gap-2 overflow-x-auto pb-2">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-medium transition ${
                category === item
                  ? "border-accent bg-accent text-accent-ink"
                  : "border-border bg-surface text-ink-muted hover:border-accent/50 hover:text-ink"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Results Header */}
        <div className="mb-7 mt-9 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-5">
          <div>
            <h2 className="text-lg font-semibold tracking-tight">
              {category === "All Cars" ? "Explore our fleet" : category}
            </h2>

            <p className="mt-1 text-sm text-ink-subtle">
              Showing {filteredCars.length} of {carsData.length} cars
            </p>
          </div>

          {(activeFilters > 0 || search) && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover"
            >
              Clear filters
              <X size={15} />
            </button>
          )}
        </div>

        {/* Cars Grid */}
        {filteredCars.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCars.map((car) => (
              <CarCard key={car._id} car={car} />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-surface px-5 py-20 text-center">

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-surface-elevated text-ink-subtle">
              <Search size={28} />
            </div>

            <h3 className="mt-5 text-xl font-semibold">
              No cars found
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-6 text-ink-muted">
              We couldn't find any cars matching your current
              search. Try changing your filters or search terms.
            </p>

            <button
              type="button"
              onClick={clearFilters}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-ink transition hover:bg-accent-hover"
            >
              Reset filters
              <RotateCcw size={16} />
            </button>

          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-16 overflow-hidden rounded-2xl bg-[#171717] px-6 py-10 text-white sm:px-10 lg:flex lg:items-center lg:justify-between lg:py-12">

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#c28a5b]">
              READY FOR THE ROAD?
            </p>

            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Your next adventure awaits.
            </h2>

            <p className="mt-2 text-sm leading-6 text-white/60">
              Find your ride and make every journey count.
            </p>
          </div>

          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#c28a5b] px-6 py-3.5 text-sm font-semibold text-[#171717] transition hover:bg-[#d6a47f] lg:mt-0"
          >
            Back to home
            <ArrowRight size={17} />
          </Link>

        </div>

      </section>
    </main>
  );
};

export default Cars;
