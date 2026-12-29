import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  CalendarCheck,
  CalendarDays,
  CreditCard,
  Headphones,
  KeyRound,
  MapPin,
  Search,
  ShieldCheck,
  Wallet,
} from "lucide-react";

import CarCard from "../components/cars/CarCard";
import { CornerMarks, Eyebrow } from "../components/common/Blueprint.jsx";
import { fetchCars } from "../services/api.js";
import CarImg from "../assets/car2.png";

// Used as the minimum selectable date for pickup/return inputs.
const TODAY = new Date().toLocaleDateString("en-CA");

const PERKS = [
  {
    icon: ShieldCheck,
    title: "Verified fleet",
    text: "Every car is inspected, cleaned and ready for the road.",
  },
  {
    icon: Wallet,
    title: "Transparent pricing",
    text: "Clear daily rates with a fully refundable security deposit.",
  },
  {
    icon: CalendarCheck,
    title: "Easy online booking",
    text: "Reserve in minutes and pay securely through Razorpay.",
  },
  {
    icon: Headphones,
    title: "24/7 support",
    text: "Real people ready to help whenever you need a hand.",
  },
];

const STEPS = [
  {
    step: "01",
    icon: Search,
    title: "Find your car",
    text: "Compare cars by type, transmission, fuel and daily price.",
  },
  {
    step: "02",
    icon: CreditCard,
    title: "Book & pay securely",
    text: "Pick your dates and hubs, then pay safely through Razorpay.",
  },
  {
    step: "03",
    icon: KeyRound,
    title: "Get approved & drive",
    text: "Our team reviews your request and confirms the booking.",
  },
];

const CATEGORIES = ["Hatchback", "Sedan", "SUV", "Open-Top / Thar"];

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
    <main className="bg-bg mx-4 text-ink sm:mx-8 lg:mx-50">
      {/* HERO — blueprint drawing area */}
      <section className="relative overflow-hidden border-b border-border bp-grid px-5 pt-10 pb-10 sm:px-8 lg:pt-14 lg:pb-14">
        <div className="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left: Content */}
          <div className="flex flex-col items-start text-left lg:col-span-6 xl:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-3 py-1.5">
              <span className="h-1.5 w-1.5 bg-accent" />
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-ink-muted">
                Self-drive &amp; driver rentals
              </span>
            </div>

            <h1 className="mt-5 text-4xl font-extrabold leading-[1.06] tracking-tight text-ink sm:text-5xl xl:text-6xl">
              Drive your next journey{" "}
              <span className="text-accent">with confidence.</span>
            </h1>

            <p className="mt-5 max-w-lg text-base leading-7 text-ink-muted">
              Simple bookings, transparent daily pricing, and a well-maintained
              fleet ready when you are — drive yourself or book with a
              professional driver.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/cars"
                className="inline-flex items-center gap-2 rounded-md border border-accent bg-accent px-5 py-3 text-sm font-semibold text-accent-ink transition hover:border-accent-hover hover:bg-accent-hover"
              >
                Explore fleet
                <ArrowRight size={16} />
              </Link>

              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-3 text-sm font-semibold text-ink transition hover:border-accent/50 hover:bg-bg"
              >
                How it works
              </a>
            </div>

            {/* Quick stats / trust strip */}
            <div className="mt-9 grid w-full max-w-md grid-cols-3 divide-x divide-border border border-border bg-surface">
              <div className="px-4 py-3.5">
                <p className="font-mono text-2xl font-semibold tracking-tight text-ink">
                  {loading ? "…" : `${cars.length}+`}
                </p>
                <p className="mt-1 text-[11px] font-medium leading-4 text-ink-muted">
                  Cars in fleet
                </p>
              </div>
              <div className="px-4 py-3.5">
                <p className="font-mono text-2xl font-semibold tracking-tight text-ink">
                  24/7
                </p>
                <p className="mt-1 text-[11px] font-medium leading-4 text-ink-muted">
                  Customer support
                </p>
              </div>
              <div className="px-4 py-3.5">
                <p className="font-mono text-2xl font-semibold tracking-tight text-ink">
                  100%
                </p>
                <p className="mt-1 text-[11px] font-medium leading-4 text-ink-muted">
                  Secure payments
                </p>
              </div>
            </div>
          </div>

          {/* Right: Framed car drawing */}
          <div className="relative w-full lg:col-span-6 xl:col-span-7">
            <div className="relative border border-border bg-surface p-3 sm:p-4">
              <CornerMarks />

              <div className="relative bp-grid border border-border bg-bg p-4 sm:p-6">
                <div className="flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-subtle">
                  <span>Fig. 01 — Self-drive fleet</span>
                  <span>Belagavi / KA</span>
                </div>

                <div className="relative flex items-center justify-center py-4 sm:py-6">
                  <img
                    src={CarImg}
                    alt="VeloDrive rental car"
                    className="relative z-10 h-auto w-full max-w-xl object-contain"
                  />
                </div>

                <div className="grid gap-2 border-t border-border pt-4 sm:grid-cols-2">
                  <div className="flex items-center gap-2.5 border border-border bg-surface px-3 py-2.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border border-border bg-bg text-accent">
                      <ShieldCheck size={15} />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-ink">
                        Verified fleet
                      </p>
                      <p className="text-[11px] text-ink-subtle">
                        Ready for every trip
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 border border-border bg-surface px-3 py-2.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border border-border bg-bg text-accent">
                      <Wallet size={15} />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-ink">
                        Zero hidden fees
                      </p>
                      <p className="text-[11px] text-ink-subtle">
                        Transparent pricing
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-ink-subtle">
                <span>Ready for pickup</span>
                <span>24 / 7 support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BOOKING SEARCH — dark blueprint band */}
      <section className="px-5 mt-10 sm:px-8">
        <form
          onSubmit={handleSearch}
          className="relative border border-ink bg-ink p-5 text-bg sm:p-6 lg:p-7 bp-grid-dark"
        >
          <CornerMarks className="text-bg/50" />

          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-bg/55">
                Quick search
              </p>
              <h2 className="mt-1 text-lg font-semibold tracking-tight text-bg">
                Find your perfect ride
              </h2>
              <p className="mt-1 text-sm text-bg/65">
                Choose a pickup location and travel dates to see available cars.
              </p>
            </div>

            <span className="inline-flex w-fit items-center gap-1.5 rounded-md border border-bg/20 bg-bg/5 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-bg/80">
              <span className="h-1.5 w-1.5 bg-emerald-400" />
              Live availability
            </span>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-12 lg:items-end">
            {/* Location */}
            <div className="lg:col-span-4">
              <label className="mb-2 block font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-bg/60">
                Pickup Location
              </label>

              <div className="flex items-center gap-3 rounded-md border border-border bg-surface px-3.5 py-3 text-ink transition focus-within:border-accent focus-within:ring-2 focus-within:ring-ring-accent/25">
                <MapPin size={18} className="shrink-0 text-accent" />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Where do you need the car?"
                  className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink-subtle"
                />
              </div>
            </div>

            {/* Pickup Date */}
            <div className="lg:col-span-3">
              <label className="mb-2 block font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-bg/60">
                Pickup Date
              </label>

              <div className="flex items-center gap-3 rounded-md border border-border bg-surface px-3.5 py-3 text-ink transition focus-within:border-accent focus-within:ring-2 focus-within:ring-ring-accent/25">
                <CalendarDays size={18} className="shrink-0 text-accent" />
                <input
                  type="date"
                  value={pickupDate}
                  min={TODAY}
                  onChange={(e) => setPickupDate(e.target.value)}
                  aria-label="Pickup date"
                  className="w-full min-w-0 bg-transparent text-sm text-ink outline-none"
                />
              </div>
            </div>

            {/* Return Date */}
            <div className="lg:col-span-3">
              <label className="mb-2 block font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-bg/60">
                Return Date
              </label>

              <div className="flex items-center gap-3 rounded-md border border-border bg-surface px-3.5 py-3 text-ink transition focus-within:border-accent focus-within:ring-2 focus-within:ring-ring-accent/25">
                <CalendarDays size={18} className="shrink-0 text-accent" />
                <input
                  type="date"
                  value={returnDate}
                  min={pickupDate || TODAY}
                  onChange={(e) => setReturnDate(e.target.value)}
                  aria-label="Return date"
                  className="w-full min-w-0 bg-transparent text-sm text-ink outline-none"
                />
              </div>
            </div>

            {/* Search Button */}
            <div className="lg:col-span-2">
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-md border border-accent bg-accent px-5 py-3 text-sm font-semibold text-accent-ink transition hover:border-accent-hover hover:bg-accent-hover"
              >
                Find cars
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </form>
      </section>

      {/* PERKS — one unified strip with crossing hairlines */}
      <section className="px-5 mt-10 sm:px-8">
        <div className="relative border border-border bg-border">
          <CornerMarks />
          <div className="grid gap-px sm:grid-cols-2 lg:grid-cols-4">
            {PERKS.map(({ icon: Icon, title, text }, index) => (
              <article key={title} className="flex items-start gap-3.5 bg-surface p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border bg-bg text-accent">
                  <Icon size={19} />
                </span>
                <div className="min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-ink">{title}</h3>
                    <span className="font-mono text-[10px] text-ink-subtle">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="mt-1 text-sm leading-6 text-ink-muted">{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS — tinted blueprint panel with a stepper timeline */}
      <section id="how-it-works" className="px-5 mt-16 sm:px-8">
        <div className="relative border border-border bg-surface-elevated p-6 bp-grid sm:p-8 lg:p-10">
          <CornerMarks />
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <Eyebrow>Simple process</Eyebrow>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                How it works
              </h2>
              <p className="mt-2 text-sm leading-6 text-ink-muted">
                Three quick steps from choosing a car to hitting the road.
              </p>

              <Link
                to="/cars"
                className="mt-5 inline-flex w-fit items-center gap-2 rounded-md border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-accent/50 hover:bg-bg"
              >
                Browse all cars
                <ArrowRight size={16} />
              </Link>
            </div>

            <ol className="grid gap-8 md:grid-cols-3 md:gap-6 lg:col-span-8">
              {STEPS.map(({ step, icon: Icon, title, text }, index) => {
                const isLast = index === STEPS.length - 1;

                return (
                  <li
                    key={step}
                    className="relative flex gap-4 md:flex-col md:gap-0"
                  >
                    {!isLast && (
                      <>
                        {/* Vertical connector (mobile) */}
                        <span
                          aria-hidden="true"
                          className="absolute top-11 -bottom-8 left-[21.5px] border-l border-dashed border-border md:hidden"
                        />
                        {/* Horizontal connector (desktop) */}
                        <span
                          aria-hidden="true"
                          className="absolute top-[21.5px] left-11 -right-6 hidden border-t border-dashed border-border md:block"
                        />
                      </>
                    )}

                    <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-border bg-surface text-accent">
                      <Icon size={19} />
                    </span>

                    <div className="md:mt-5">
                      <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-accent">
                        Step {step}
                      </p>
                      <h3 className="mt-1.5 text-base font-semibold text-ink">
                        {title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-6 text-ink-muted">
                        {text}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* FEATURED CARS */}
      <section id="featured" className="px-5 mt-20 pb-4 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow>Handpicked fleet</Eyebrow>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Featured cars
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              Popular rides loved by our customers.
            </p>
          </div>

          <Link
            to="/cars"
            className="inline-flex w-fit items-center gap-2 rounded-md border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-accent/50 hover:bg-surface-elevated"
          >
            View all cars
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Category quick links */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <Link
            to="/cars"
            className="rounded-md border border-accent bg-accent px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-wider text-accent-ink transition hover:border-accent-hover hover:bg-accent-hover"
          >
            All cars
          </Link>
          {CATEGORIES.map((category) => (
            <Link
              key={category}
              to={`/cars?category=${encodeURIComponent(category)}`}
              className="rounded-md border border-border bg-surface px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-wider text-ink-muted transition hover:border-accent/50 hover:text-ink"
            >
              {category}
            </Link>
          ))}
        </div>

        {loading && (
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((n) => (
              <div
                key={n}
                className="h-80 animate-pulse border border-border bg-surface"
              />
            ))}
          </div>
        )}

        {!loading && error && (
          <p className="mt-7 border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-500">
            {error}
          </p>
        )}

        {!loading && !error && displayCars.length === 0 && (
          <div className="mt-7 border border-border bg-surface p-6 text-sm text-ink-muted">
            No cars available right now.{" "}
            <Link
              to="/cars"
              className="font-semibold text-accent hover:underline"
            >
              Check full fleet
            </Link>
          </div>
        )}

        {!loading && !error && displayCars.length > 0 && (
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {displayCars.map((car) => (
              <CarCard key={car._id} car={car} />
            ))}
          </div>
        )}
      </section>

      {/* CTA BANNER — solid brand accent with blueprint grid */}
      <section className="px-5 mt-20 pb-20 sm:px-8">
        <div className="relative overflow-hidden border border-accent bg-accent p-8 text-accent-ink bp-grid-dark sm:p-10 lg:p-12">
          <CornerMarks className="text-accent-ink/60" />

          <div className="relative flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent-ink/75">
                Ready when you are
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-accent-ink sm:text-3xl">
                Your next ride is one click away.
              </h2>
              <p className="mt-2.5 text-sm leading-6 text-accent-ink/80">
                Pick a car, choose your dates and hit the road. Secure checkout
                with Razorpay and no hidden charges.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/cars"
                className="inline-flex items-center gap-2 rounded-md border border-surface bg-surface px-5 py-3 text-sm font-semibold text-ink transition hover:bg-bg"
              >
                Explore fleet
                <ArrowRight size={16} />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-md border border-accent-ink/30 bg-accent-ink/10 px-5 py-3 text-sm font-semibold text-accent-ink transition hover:bg-accent-ink/20"
              >
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
