import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  Headphones,
  MapPin,
  ShieldCheck,
  Wallet,
} from "lucide-react";

import CarCard from "../components/cars/CarCard";
import { fetchCars } from "../services/api.js";
import CarImg from "../assets/car2.png"

const Home = () => {
  const navigate = useNavigate();

  const [location, setLocation] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    fetchCars()
      .then((data) => {
        if (!active) return;
        const list = Array.isArray(data) ? data : data.cars || data.data || [];
        setCars(list);
      })
      .catch((err) => {
        if (active) setError(err.message || "Could not load fleet.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const featuredCars = cars.filter((car) =>
    Boolean(car.featured ?? car.isFeatured)
  );
  const displayCars = (featuredCars.length ? featuredCars : cars).slice(0, 3);

  const handleSearch = (e) => {
    e.preventDefault();

    const params = new URLSearchParams();

    if (location.trim()) params.set("location", location.trim());
    if (pickupDate) params.set("pickup", pickupDate);
    if (returnDate) params.set("return", returnDate);

    navigate(`/cars${params.toString() ? `?${params}` : ""}`);
  };

  return (
    <main className="bg-bg mx-50 text-ink">
      {/* HERO */}
      <section className="px-5 -mt-5 pt-14 pb-16 sm:px-8 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-6">
          {/* Left: Content */}
          <div className="flex flex-col items-start text-left lg:col-span-5">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                VeloDrive Rentals
              </span>
            </div>

            <h1 className="text-5xl font-[900] leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-7xl">
              Your next drive starts right here.
              <span className="mt-1.5 block text-accent">
                Verified fleet, zero hidden fees.
              </span>
            </h1>

            <p className="mt-4 max-w-md text-base leading-relaxed text-ink-muted">
              Simple bookings, transparent daily pricing, and well-maintained cars
              ready when you are.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/cars"
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-ink transition hover:bg-accent-hover"
              >
                Explore fleet
                <ArrowRight size={16} />
              </Link>

              <a
                href="#featured"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-ink transition hover:bg-surface-elevated"
              >
                Featured cars
              </a>
            </div>

            {/* Minimal inline trust strip */}
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border/70 pt-5 text-sm font-medium text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={15} className="text-accent" />
                Verified fleet
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Wallet size={15} className="text-accent" />
                Transparent pricing
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Headphones size={15} className="text-accent" />
                24/7 support
              </span>
            </div>
          </div>

          {/* Right: Car PNG */}
          <div className="relative flex w-full items-center justify-center lg:col-span-7">
            <div className="pointer-events-none absolute inset-x-0 bottom-4 mx-auto h-24 w-3/4 rounded-full bg-accent/15 blur-3xl" />
            <img
              src={CarImg}
              className="relative z-10 h-auto w-full max-w-2xl object-contain drop-shadow-2xl lg:max-w-6xl lg:scale-105"
            />
          </div>
        </div>
      </section>

      {/* BOOKING SEARCH */}
      <section className="px-5 -mt-10 sm:px-8">
        <form
          onSubmit={handleSearch}
          className="rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-6"
        >
          <div className="mb-5">
            <h2 className="text-lg font-semibold tracking-tight">
              Find your perfect ride
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              Choose your pickup location and travel dates.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
            {/* Location */}
            <div className="lg:col-span-4">
              <label className="mb-2 block text-xs font-semibold text-ink-muted">
                PICKUP LOCATION
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-border bg-bg px-3.5 py-3.5 transition focus-within:border-accent">
                <MapPin size={18} className="shrink-0 text-accent" />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Where do you need the car?"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-ink-subtle"
                />
              </div>
            </div>

            {/* Pickup Date */}
            <div className="lg:col-span-3">
              <label className="mb-2 block text-xs font-semibold text-ink-muted">
                PICKUP DATE
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-border bg-bg px-3.5 py-3.5 transition focus-within:border-accent">
                <CalendarDays size={18} className="shrink-0 text-accent" />
                <input
                  type="date"
                  value={pickupDate}
                  min={new Date().toLocaleDateString("en-CA")}
                  onChange={(e) => setPickupDate(e.target.value)}
                  aria-label="Pickup date"
                  className="w-full min-w-0 bg-transparent text-sm outline-none"
                />
              </div>
            </div>

            {/* Return Date */}
            <div className="lg:col-span-3">
              <label className="mb-2 block text-xs font-semibold text-ink-muted">
                RETURN DATE
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-border bg-bg px-3.5 py-3.5 transition focus-within:border-accent">
                <CalendarDays size={18} className="shrink-0 text-accent" />
                <input
                  type="date"
                  value={returnDate}
                  min={pickupDate || new Date().toLocaleDateString("en-CA")}
                  onChange={(e) => setReturnDate(e.target.value)}
                  aria-label="Return date"
                  className="w-full min-w-0 bg-transparent text-sm outline-none"
                />
              </div>
            </div>

            {/* Search Button */}
            <div className="lg:col-span-2">
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-sm font-semibold text-accent-ink transition hover:bg-accent-hover"
              >
                Find cars
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </form>
      </section>

      {/* FEATURED CARS */}
      <section id="featured" className="px-5 mt-20 pb-16 sm:px-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Handpicked Fleet
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Featured cars
            </h2>
          </div>

          <Link
            to="/cars"
            className="text-sm font-semibold text-accent transition hover:text-accent-hover"
          >
            View all
          </Link>
        </div>

        {loading && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((n) => (
              <div
                key={n}
                className="h-72 animate-pulse rounded-2xl border border-border bg-surface"
              />
            ))}
          </div>
        )}

        {!loading && error && (
          <p className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-500">
            {error}
          </p>
        )}

        {!loading && !error && displayCars.length === 0 && (
          <div className="rounded-2xl border border-border bg-surface p-6 text-sm text-ink-muted">
            No cars available right now.{" "}
            <Link to="/cars" className="font-semibold text-accent hover:underline">
              Check full fleet
            </Link>
          </div>
        )}

        {!loading && !error && displayCars.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {displayCars.map((car) => (
              <CarCard key={car._id} car={car} />
            ))}
          </div>
        )}
        {!loading && !error && displayCars.length > 0 && (
          <div className="grid mt-10 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {displayCars.map((car) => (
              <CarCard key={car._id} car={car} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
};

export default Home;
