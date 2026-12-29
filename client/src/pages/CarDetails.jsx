import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchCarById } from "../services/api.js";
import {
  ArrowLeft,
  ArrowUpRight,
  Camera,
  CarFront,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Expand,
  Fuel,
  MapPin,
  Settings2,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { CornerMarks, Eyebrow } from "../components/common/Blueprint.jsx";

const formatINR = (value) => `₹${Number(value || 0).toLocaleString("en-IN")}`;

// Small overlay badges shown on top of the cover photo.
function CoverBadges({ car }) {
  return (
    <>
      <span className="absolute top-4 left-4 rounded-sm border border-border bg-surface/95 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-ink backdrop-blur">
        {car.category}
      </span>

      <span
        className={`absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider backdrop-blur ${
          car.isAvailable
            ? "border-emerald-500/30 bg-surface/95 text-emerald-700"
            : "border-border bg-ink/85 text-bg"
        }`}
      >
        <span
          className={`h-1.5 w-1.5 ${
            car.isAvailable ? "bg-emerald-500" : "bg-bg/60"
          }`}
        />
        {car.isAvailable ? "Available" : "Booked"}
      </span>
    </>
  );
}

function CarDetails() {
  const { id } = useParams();

  const [car, setCar] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load the selected car from the backend whenever the URL id changes.
  useEffect(() => {
    let active = true;

    setLoading(true);
    setError("");
    setCar(null);

    fetchCarById(id)
      .then((data) => {
        if (!active) return;
        setCar(data.data);
        setLightboxIndex(null);
      })
      .catch((err) => {
        if (active) setError(err.message || "Unable to load this car.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  // Build the gallery from the cover image plus any extra photos, removing
  // duplicates so the same picture never appears twice.
  const images = car
    ? [
        ...new Set(
          [
            car.imageUrl,
            ...(Array.isArray(car.images) ? car.images : []),
          ].filter(Boolean)
        ),
      ]
    : [];

  // Keyboard controls + body scroll lock while the lightbox is open.
  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setLightboxIndex(null);
      } else if (event.key === "ArrowLeft") {
        setLightboxIndex((index) =>
          index === null ? null : (index - 1 + images.length) % images.length
        );
      } else if (event.key === "ArrowRight") {
        setLightboxIndex((index) =>
          index === null ? null : (index + 1) % images.length
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, images.length]);

  if (loading) {
    return (
      <main className="bg-bg mx-4 text-ink sm:mx-8 lg:mx-50">
        <div className="px-5 py-8 sm:px-8 lg:py-12">
          <div className="h-4 w-28 animate-pulse rounded-sm bg-surface-elevated" />
          <div className="mt-6 h-28 animate-pulse border border-border bg-surface" />
          <div className="mt-6 grid gap-6 xl:grid-cols-12">
            <div className="h-[420px] animate-pulse border border-border bg-surface xl:col-span-8" />
            <div className="h-[340px] animate-pulse border border-border bg-surface xl:col-span-4" />
          </div>
        </div>
      </main>
    );
  }

  // Not found / invalid id / server error
  if (!car) {
    return (
      <main className="bg-bg mx-4 text-ink sm:mx-8 lg:mx-50">
        <div className="flex min-h-[60vh] flex-col items-center justify-center px-5 py-16 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-md border border-border bg-surface text-accent">
            <CarFront size={22} />
          </span>
          <h1 className="mt-4 text-2xl font-bold tracking-tight">
            Car not found
          </h1>
          <p className="mt-2 max-w-md text-sm text-ink-muted">
            {error ||
              "The vehicle you are looking for does not exist or was removed."}
          </p>
          <Link
            to="/cars"
            className="mt-6 inline-flex items-center gap-2 rounded-md border border-accent bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition hover:bg-accent-hover"
          >
            <ArrowLeft size={16} />
            Back to fleet
          </Link>
        </div>
      </main>
    );
  }

  const activeLightboxIndex =
    lightboxIndex !== null && lightboxIndex < images.length ? lightboxIndex : null;

  const hasMosaic = images.length >= 5;
  const sideImages = images.slice(1, 5);
  const extraImageCount = Math.max(0, images.length - 5);

  const showPrevImage = () =>
    setLightboxIndex((index) =>
      index === null ? null : (index - 1 + images.length) % images.length
    );
  const showNextImage = () =>
    setLightboxIndex((index) =>
      index === null ? null : (index + 1) % images.length
    );

  const specs = [
    { icon: Users, label: "Seats", value: `${car.seats} people` },
    { icon: Fuel, label: "Fuel type", value: car.fuelType },
    { icon: Settings2, label: "Transmission", value: car.transmission },
    { icon: CarFront, label: "Category", value: car.category },
  ];

  const trustPoints = [
    {
      icon: CreditCard,
      text: "Secure checkout with Razorpay",
    },
    {
      icon: MapPin,
      text: "Pickup & drop across Belagavi hubs",
    },
    {
      icon: ShieldCheck,
      text: "Well-maintained, verified fleet",
    },
  ];

  return (
    <main className="bg-bg mx-4 text-ink sm:mx-8 lg:mx-50">
      <div className="px-5 py-8 sm:px-8 lg:py-12">
        {/* Back link + breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/cars"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition hover:text-ink"
          >
            <ArrowLeft size={16} />
            Back to cars
          </Link>

          <div className="hidden items-center gap-1.5 font-mono text-[11px] font-medium text-ink-subtle sm:flex">
            <Link to="/" className="transition hover:text-ink">
              Home
            </Link>
            <ChevronRight size={13} />
            <Link to="/cars" className="transition hover:text-ink">
              Cars
            </Link>
            <ChevronRight size={13} />
            <span className="max-w-[180px] truncate text-ink-muted">
              {car.name}
            </span>
          </div>
        </div>

        {/* Title block — blueprint drawing header */}
        <div className="relative mt-6 border border-border bg-surface bp-grid p-6 sm:p-8">
          <CornerMarks />

          <div className="relative">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-sm border border-border bg-bg px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-ink-muted">
                {car.category}
              </span>

              {car.featured && (
                <span className="inline-flex items-center gap-1 rounded-sm border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-accent">
                  <Sparkles size={12} />
                  Featured
                </span>
              )}

              <span
                className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider ${
                  car.isAvailable
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700"
                    : "border-border bg-ink/10 text-ink-muted"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 ${
                    car.isAvailable ? "bg-emerald-500" : "bg-ink-subtle"
                  }`}
                />
                {car.isAvailable
                  ? "Available for booking"
                  : "Currently unavailable"}
              </span>
            </div>

            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-5xl">
              {car.name}
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-ink-muted sm:text-base">
              The {car.name} is a {car.category} with{" "}
              {car.transmission.toLowerCase()} transmission, {car.fuelType} fuel
              and seating for up to {car.seats} people — ready for city errands
              and weekend getaways.
            </p>
          </div>
        </div>

        {/* Gallery + booking card */}
        <div className="mt-6 grid items-start gap-6 xl:grid-cols-12 xl:gap-8">
          <div className="xl:col-span-8">
            {hasMosaic ? (
              <div className="grid gap-2.5 xl:grid-cols-2">
                {/* Big cover photo (square) */}
                <button
                  type="button"
                  onClick={() => setLightboxIndex(0)}
                  aria-label={`Open photo 1 of ${images.length}`}
                  className="group relative aspect-square w-full overflow-hidden rounded-md border border-border bg-surface text-left"
                >
                  <img
                    src={images[0]}
                    alt={`${car.name} photo 1`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />
                  <CoverBadges car={car} />

                  <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-sm border border-border bg-surface/95 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-ink backdrop-blur">
                    <Camera size={13} className="text-accent" />
                    {images.length} photos
                  </span>
                  <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-sm border border-border bg-surface/95 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-ink opacity-0 backdrop-blur transition group-hover:opacity-100">
                    <Expand size={12} />
                    View gallery
                  </span>
                </button>

                {/* Four side photos (2×2 square grid) */}
                <div className="grid grid-cols-2 gap-2.5">
                  {sideImages.map((url, index) => {
                    const isLast = index === sideImages.length - 1;

                    return (
                      <button
                        key={`${url}-${index}`}
                        type="button"
                        onClick={() => setLightboxIndex(index + 1)}
                        aria-label={`Open photo ${index + 2} of ${images.length}`}
                        className="group relative aspect-square overflow-hidden rounded-md border border-border bg-surface"
                      >
                        <img
                          src={url}
                          alt={`${car.name} photo ${index + 2}`}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                        />
                        <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/20" />

                        {isLast && extraImageCount > 0 && (
                          <span className="absolute inset-0 flex items-center justify-center bg-ink/65 font-mono text-lg font-semibold text-bg">
                            +{extraImageCount}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="overflow-hidden rounded-md border border-border bg-surface">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(0)}
                  aria-label={`Open photo 1 of ${images.length}`}
                  className="group relative block w-full text-left"
                >
                  <img
                    src={images[0]}
                    alt={`${car.name} photo 1`}
                    className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/5" />
                  <CoverBadges car={car} />

                  <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-sm border border-border bg-surface/95 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-ink backdrop-blur">
                    <Camera size={13} className="text-accent" />
                    {images.length} {images.length === 1 ? "photo" : "photos"}
                  </span>
                </button>

                {images.length > 1 && (
                  <div className="grid grid-cols-4 gap-2 p-3 sm:grid-cols-5">
                    {images.map((url, index) => (
                      <button
                        key={`${url}-${index}`}
                        type="button"
                        onClick={() => setLightboxIndex(index)}
                        aria-label={`Open photo ${index + 1}`}
                        className="relative overflow-hidden rounded-sm border border-border transition hover:border-accent"
                      >
                        <img
                          src={url}
                          alt={`${car.name} thumbnail ${index + 1}`}
                          loading="lazy"
                          className="aspect-square w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Sticky booking card */}
          <aside className="relative rounded-md border border-border bg-surface p-5 sm:p-6 xl:sticky xl:top-24 xl:col-span-4">
            <CornerMarks />

            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-ink-subtle">
                  Rental price
                </p>
                <p className="mt-1.5 text-4xl font-extrabold tracking-tight text-ink">
                  {formatINR(car.pricePerDay)}
                  <span className="ml-1 text-sm font-medium text-ink-subtle">
                    / day
                  </span>
                </p>
              </div>

              <span
                className={`mt-1 inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider ${
                  car.isAvailable
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700"
                    : "border-border bg-ink/10 text-ink-muted"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 ${
                    car.isAvailable ? "bg-emerald-500" : "bg-ink-subtle"
                  }`}
                />
                {car.isAvailable ? "Available" : "Booked"}
              </span>
            </div>

            <div className="mt-5 flex items-center justify-between rounded-md border border-border bg-bg px-4 py-3 text-sm">
              <span className="inline-flex items-center gap-2 text-ink-muted">
                <ShieldCheck size={16} className="text-accent" />
                Refundable deposit
              </span>
              <span className="font-mono font-semibold text-ink">
                {formatINR(car.securityDeposit ?? 3000)}
              </span>
            </div>

            <Link
              to={`/booking/${car._id}`}
              aria-disabled={!car.isAvailable}
              onClick={(e) => {
                if (!car.isAvailable) e.preventDefault();
              }}
              className={`mt-5 flex w-full items-center justify-center gap-2 rounded-md border py-3.5 text-sm font-semibold transition ${
                car.isAvailable
                  ? "border-accent bg-accent text-accent-ink hover:border-accent-hover hover:bg-accent-hover"
                  : "pointer-events-none border-border bg-surface-elevated text-ink-subtle"
              }`}
            >
              {car.isAvailable ? (
                <>
                  Book this car
                  <ArrowUpRight size={17} />
                </>
              ) : (
                "Currently unavailable"
              )}
            </Link>

            <p className="mt-2.5 text-center text-xs leading-5 text-ink-subtle">
              {car.isAvailable
                ? "Choose your pickup hub and dates on the next step."
                : "This car is not accepting new bookings right now."}
            </p>

            <div className="mt-5 space-y-3 border-t border-border pt-5">
              {trustPoints.map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-3 text-sm text-ink-muted"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-bg text-accent">
                    <Icon size={15} />
                  </span>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </aside>
        </div>

        {/* Vehicle overview */}
        <section className="mt-12">
          <Eyebrow>Vehicle overview</Eyebrow>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-ink">
            Everything you need to know
          </h2>

          <div className="mt-6 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {specs.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-3.5 bg-surface p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border bg-bg text-accent">
                  <Icon size={19} />
                </span>
                <div>
                  <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-ink-subtle">
                    {label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-ink">
                    {value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Explore more */}
        <section className="mt-10 border-t border-border pt-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-ink-muted">
              Looking for something different? Explore the rest of the fleet.
            </p>
            <Link
              to="/cars"
              className="inline-flex w-fit items-center gap-2 rounded-md border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-accent/50 hover:bg-surface-elevated"
            >
              Browse all cars
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </section>
      </div>

      {/* Full-screen image lightbox */}
      {activeLightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${car.name} image gallery`}
          className="fixed inset-0 z-[100] flex flex-col bg-ink/95 text-bg backdrop-blur-sm"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="flex items-center justify-between px-4 py-4 sm:px-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <p className="text-sm font-semibold">{car.name}</p>
              <p className="font-mono text-[11px] text-bg/60">
                {activeLightboxIndex + 1} of {images.length}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close gallery"
              className="flex h-10 w-10 items-center justify-center rounded-md border border-bg/15 bg-bg/10 text-bg transition hover:bg-bg/20"
            >
              <X size={18} />
            </button>
          </div>

          <div
            className="relative flex flex-1 items-center justify-center px-4 pb-4 sm:px-16"
            onClick={(e) => e.stopPropagation()}
          >
            {images.length > 1 && (
              <button
                type="button"
                onClick={showPrevImage}
                aria-label="Previous image"
                className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center rounded-md border border-bg/15 bg-bg/10 text-bg transition hover:bg-bg/20 sm:left-5"
              >
                <ChevronLeft size={22} />
              </button>
            )}

            <img
              src={images[activeLightboxIndex]}
              alt={`${car.name} photo ${activeLightboxIndex + 1}`}
              className="max-h-[72vh] w-auto max-w-full rounded-md border border-bg/10 object-contain"
            />

            {images.length > 1 && (
              <button
                type="button"
                onClick={showNextImage}
                aria-label="Next image"
                className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center rounded-md border border-bg/15 bg-bg/10 text-bg transition hover:bg-bg/20 sm:right-5"
              >
                <ChevronRight size={22} />
              </button>
            )}
          </div>

          {images.length > 1 && (
            <div
              className="flex justify-center gap-2 overflow-x-auto px-4 pb-5"
              onClick={(e) => e.stopPropagation()}
            >
              {images.map((url, index) => (
                <button
                  key={`${url}-lightbox-${index}`}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`View image ${index + 1}`}
                  className={`shrink-0 overflow-hidden rounded-sm border-2 transition ${
                    index === activeLightboxIndex
                      ? "border-accent"
                      : "border-transparent opacity-55 hover:opacity-90"
                  }`}
                >
                  <img
                    src={url}
                    alt=""
                    className="h-14 w-20 object-cover sm:h-16 sm:w-24"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </main>
  );
}

export default CarDetails;
