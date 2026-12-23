
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  MapPin,
  CalendarDays,
  ShieldCheck,
  CarFront,
  Wallet,
  Headphones,
} from "lucide-react";

import CarCard from "../components/cars/CarCard";
import { carsData } from "../services/cars.js";

const Home = () => {
  const navigate = useNavigate();

  const [location, setLocation] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");

  const featuredCars = carsData.filter((car) => car.featured);

  const handleSearch = (e) => {
    e.preventDefault();

    const params = new URLSearchParams();

    if (location.trim()) params.set("location", location.trim());
    if (pickupDate) params.set("pickup", pickupDate);
    if (returnDate) params.set("return", returnDate);

    navigate(`/cars${params.toString() ? `?${params}` : ""}`);
  };

  return (
    <main className="bg-bg text-ink">


      {/* HERO */}
      <section className="mx-30 max-w-8xl overflow-hidden px-5 pt-14 pb-16 sm:px-8 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Content */}
          <div className="flex flex-col items-start text-left lg:col-span-5">
            {/* Label */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
                Your journey starts here
              </span>
            </div>

            {/* Title */}
            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              Every journey has a destination
              <span className="mt-2 block text-accent">
                Make getting there an experience worth remembering.
              </span>
            </h1>

            {/* Description */}
            <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-muted sm:text-lg">
              Pick the right car for every trip with simple bookings, transparent
              daily pricing, and zero hidden fees.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/cars"
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-accent-ink transition hover:bg-accent-hover"
              >
                Explore our fleet
                <ArrowRight size={17} />
              </Link>

              <a
                href="#featured"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-6 py-3.5 text-sm font-semibold text-ink transition hover:bg-surface-elevated"
              >
                Discover more
              </a>
            </div>
          </div>

          {/* Right: Car PNG */}
          <div className="relative flex w-full items-center justify-center lg:col-span-7">
            <div className="pointer-events-none absolute inset-x-0 bottom-4 mx-auto h-24 w-3/4 rounded-full bg-accent/15 blur-3xl" />
            <img
              src="https://imgs.search.brave.com/Fhm2NKfnkIQ-ueY1BBAJnMkLYl6xESVJWMjt2ADuCik/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hc3Nl/dC5hdXRvY2FyaW5k/aWEuY29tL3N0YXRp/Yy9ob21lcGFnZS1j/YXJvdXNlbC8yMDI2/MTExOF8wNjE4NTZf/NzdhYTFlZjQucG5n/P3c9NzI4JnE9NzUm/Zm09YXV0bw"
              alt="Featured VeloDrive car"
              className="relative z-10 h-auto w-full max-w-3xl object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </section>



      {/* BOOKING SEARCH */}
      <section className="mx-30 max-w-8xl px-5 sm:px-8">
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

      {/* WHY VELODRIVE */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-6 md:grid-cols-3">

          <div className="flex gap-4 rounded-2xl border border-border bg-surface p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <ShieldCheck size={21} />
            </div>
            <div>
              <h3 className="text-sm font-semibold">Drive with confidence</h3>
              <p className="mt-1 text-sm leading-6 text-ink-muted">
                Reliable vehicles and support when you need it.
              </p>
            </div>
          </div>

          <div className="flex gap-4 rounded-2xl border border-border bg-surface p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <Wallet size={21} />
            </div>
            <div>
              <h3 className="text-sm font-semibold">Transparent pricing</h3>
              <p className="mt-1 text-sm leading-6 text-ink-muted">
                Clear rental costs without unexpected surprises.
              </p>
            </div>
          </div>

          <div className="flex gap-4 rounded-2xl border border-border bg-surface p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <Headphones size={21} />
            </div>
            <div>
              <h3 className="text-sm font-semibold">Here when you need us</h3>
              <p className="mt-1 text-sm leading-6 text-ink-muted">
                Assistance to make every journey easier.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* FEATURED CARS */}
      <section
        id="featured"
        className="mx-30 max-w-8xl scroll-mt-24 px-5 pb-24 sm:px-8"
      >
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              EXPLORE OUR COLLECTION
            </p>

            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              Find your next ride.
            </h2>

            <p className="mt-2 text-sm text-ink-muted">
              A selection of cars ready for your next adventure.
            </p>
          </div>

          <Link
            to="/cars"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-3 text-sm font-semibold transition hover:bg-surface-elevated"
          >
            View all cars
            <ArrowRight size={16} />
          </Link>
        </div>

        {featuredCars.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredCars.map((car) => (
              <CarCard key={car._id} car={car} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-border bg-surface p-12 text-center">
            <CarFront className="mx-auto text-ink-subtle" size={32} />
            <p className="mt-4 font-semibold">No featured cars available</p>
            <p className="mt-2 text-sm text-ink-muted">
              Explore our complete fleet instead.
            </p>
            <Link
              to="/cars"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent"
            >
              Browse all cars <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </section>

    </main>
  );
};

export default Home;
