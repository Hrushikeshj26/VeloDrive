import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ChevronDown, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import {
  createCar,
  fetchCarById,
  updateCar,
} from "../../services/api.js";
import { CornerMarks, Eyebrow } from "../../components/common/Blueprint.jsx";

const INITIAL_FORM = {
  name: "",
  category: "Hatchback",
  transmission: "Manual",
  fuelType: "Petrol",
  seats: 5,
  pricePerDay: 1500,
  securityDeposit: 3000,
  imageUrl: "",
  imagesText: "",
  isAvailable: true,
  featured: false,
};

const inputClass =
  "w-full rounded-md border border-border bg-bg px-4 py-3 text-base text-ink placeholder:text-ink-subtle outline-none transition focus:border-accent focus:ring-2 focus:ring-ring-accent/25";

const labelClass = "mb-2 block text-base font-medium text-ink";

export default function AddCar() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const [form, setForm] = useState(INITIAL_FORM);
  const [loadingCar, setLoadingCar] = useState(isEditMode);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // In edit mode, load the existing car and prefill the form.
  useEffect(() => {
    if (!isEditMode) return;

    let active = true;

    fetchCarById(id)
      .then((data) => {
        if (!active) return;
        const car = data.data;
        setForm({
          name: car.name || "",
          category: car.category || "Hatchback",
          transmission: car.transmission || "Manual",
          fuelType: car.fuelType || "Petrol",
          seats: car.seats ?? 5,
          pricePerDay: car.pricePerDay ?? 1500,
          securityDeposit: car.securityDeposit ?? 3000,
          imageUrl: car.imageUrl || "",
          imagesText: Array.isArray(car.images) ? car.images.join("\n") : "",
          isAvailable: Boolean(car.isAvailable),
          featured: Boolean(car.featured),
        });
      })
      .catch((err) => {
        if (active) setError(err.message || "Unable to load car details.");
      })
      .finally(() => {
        if (active) setLoadingCar(false);
      });

    return () => {
      active = false;
    };
  }, [id, isEditMode]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    // Form inputs give strings; convert number fields before sending to backend.
    const coverImage = form.imageUrl.trim();
    const galleryImages = form.imagesText
      .split(/\r?\n|,/)
      .map((url) => url.trim())
      .filter((url) => url && url !== coverImage);

    const payload = {
      name: form.name.trim(),
      category: form.category,
      transmission: form.transmission,
      fuelType: form.fuelType,
      seats: Number(form.seats),
      pricePerDay: Number(form.pricePerDay),
      securityDeposit: Number(form.securityDeposit),
      imageUrl: coverImage,
      images: [...new Set(galleryImages)],
      isAvailable: form.isAvailable,
      featured: form.featured,
    };

    try {
      if (isEditMode) {
        await updateCar(id, payload);
        toast.success("Car updated successfully");
      } else {
        await createCar(payload);
        toast.success("Car added to fleet");
      }
      navigate("/admin/cars");
    } catch (err) {
      setError(err.message || "Could not save the car. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingCar) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center gap-3 bg-bg px-5 text-base text-ink-muted">
        <Loader2 size={20} className="animate-spin text-accent" />
        Loading car details...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-bg text-ink transition-colors duration-200">
      <div className="mx-auto max-w-4xl px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
        <Link
          to="/admin/cars"
          className="inline-flex items-center gap-2 text-base font-medium text-ink-muted transition hover:text-ink"
        >
          <ArrowLeft size={18} />
          Back to manage cars
        </Link>

        <div className="mt-5 mb-8 border-b border-border pb-7">
          <Eyebrow className="text-sm">Fleet Management</Eyebrow>
          <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight sm:text-4xl">
            {isEditMode ? "Edit Car" : "Add New Car"}
          </h1>
          <p className="mt-2 text-base text-ink-muted">
            {isEditMode
              ? "Update the vehicle details and save your changes."
              : "Fill in the details below to add a new vehicle to the fleet."}
          </p>
        </div>

        {error && (
          <div className="mb-6 border border-red-500/30 bg-red-500/10 p-5 text-base text-red-500">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="relative space-y-8 rounded-md border border-border bg-surface p-6 shadow-sm sm:p-8 lg:p-10"
        >
          <CornerMarks />

          {/* Basic details */}
          <section className="space-y-5">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-ink-subtle">
                01 / Specifications
              </p>
              <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-ink">
                Basic details
              </h2>
              <p className="mt-1 text-sm text-ink-subtle">
                Name and core specifications shown across the storefront.
              </p>
            </div>

            <div>
              <label htmlFor="car-name" className={labelClass}>
                Car Name
              </label>
              <input
                id="car-name"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="e.g., Hyundai Creta SX (O)"
                className={inputClass}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-3">
              <div>
                <label htmlFor="car-category" className={labelClass}>
                  Category
                </label>
                <div className="relative">
                  <select
                    id="car-category"
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className={`${inputClass} cursor-pointer appearance-none pr-10`}
                  >
                    <option value="Hatchback">Hatchback</option>
                    <option value="Sedan">Sedan</option>
                    <option value="SUV">SUV</option>
                    <option value="Open-Top / Thar">Open-Top / Thar</option>
                  </select>
                  <ChevronDown
                    size={18}
                    className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-ink-subtle"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="car-transmission" className={labelClass}>
                  Transmission
                </label>
                <div className="relative">
                  <select
                    id="car-transmission"
                    name="transmission"
                    value={form.transmission}
                    onChange={handleChange}
                    className={`${inputClass} cursor-pointer appearance-none pr-10`}
                  >
                    <option value="Manual">Manual</option>
                    <option value="Automatic">Automatic</option>
                  </select>
                  <ChevronDown
                    size={18}
                    className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-ink-subtle"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="car-fuel" className={labelClass}>
                  Fuel Type
                </label>
                <div className="relative">
                  <select
                    id="car-fuel"
                    name="fuelType"
                    value={form.fuelType}
                    onChange={handleChange}
                    className={`${inputClass} cursor-pointer appearance-none pr-10`}
                  >
                    <option value="Petrol">Petrol</option>
                    <option value="Diesel">Diesel</option>
                    <option value="EV">EV</option>
                  </select>
                  <ChevronDown
                    size={18}
                    className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-ink-subtle"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Pricing & capacity */}
          <section className="space-y-5 border-t border-border pt-8">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-ink-subtle">
                02 / Capacity & pricing
              </p>
              <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-ink">
                Capacity & pricing
              </h2>
              <p className="mt-1 text-sm text-ink-subtle">
                Set seating capacity, daily rental rate, and refundable deposit.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-3">
              <div>
                <label htmlFor="car-seats" className={labelClass}>
                  Seats
                </label>
                <input
                  id="car-seats"
                  type="number"
                  name="seats"
                  min="2"
                  max="9"
                  value={form.seats}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="car-price" className={labelClass}>
                  Price / Day (₹)
                </label>
                <input
                  id="car-price"
                  type="number"
                  name="pricePerDay"
                  min="1"
                  value={form.pricePerDay}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="car-deposit" className={labelClass}>
                  Deposit (₹)
                </label>
                <input
                  id="car-deposit"
                  type="number"
                  name="securityDeposit"
                  min="0"
                  value={form.securityDeposit}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          {/* Photos */}
          <section className="space-y-5 border-t border-border pt-8">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-ink-subtle">
                03 / Photos
              </p>
              <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-ink">
                Photos
              </h2>
              <p className="mt-1 text-sm text-ink-subtle">
                Add a square cover image and extra gallery photos for the car
                details page.
              </p>
            </div>

            <div>
              <label htmlFor="car-cover" className={labelClass}>
                Cover Image URL
              </label>
              <input
                id="car-cover"
                type="url"
                name="imageUrl"
                value={form.imageUrl}
                onChange={handleChange}
                required
                placeholder="https://images.unsplash.com/..."
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="car-gallery" className={labelClass}>
                More Images (optional)
              </label>
              <textarea
                id="car-gallery"
                name="imagesText"
                value={form.imagesText}
                onChange={handleChange}
                rows={5}
                placeholder={"One image URL per line\nhttps://images.unsplash.com/..."}
                className={`${inputClass} resize-y leading-6`}
              />
              <p className="mt-2 text-sm text-ink-subtle">
                Extra photos shown in the gallery on the car details page. Put
                one URL per line.
              </p>
            </div>
          </section>

          {/* Visibility */}
          <section className="space-y-5 border-t border-border pt-8">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-ink-subtle">
                04 / Visibility
              </p>
              <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-ink">
                Visibility
              </h2>
              <p className="mt-1 text-sm text-ink-subtle">
                Control whether customers can book this car and where it
                appears.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex cursor-pointer items-start gap-3 rounded-md border border-border bg-bg p-4 transition hover:border-accent/40">
                <input
                  type="checkbox"
                  name="isAvailable"
                  checked={form.isAvailable}
                  onChange={handleChange}
                  className="mt-0.5 h-5 w-5 shrink-0 accent-accent"
                />
                <span>
                  <span className="block text-base font-medium text-ink">
                    Available for booking
                  </span>
                  <span className="mt-0.5 block text-sm text-ink-subtle">
                    Customers can reserve this car right away.
                  </span>
                </span>
              </label>

              <label className="flex cursor-pointer items-start gap-3 rounded-md border border-border bg-bg p-4 transition hover:border-accent/40">
                <input
                  type="checkbox"
                  name="featured"
                  checked={form.featured}
                  onChange={handleChange}
                  className="mt-0.5 h-5 w-5 shrink-0 accent-accent"
                />
                <span>
                  <span className="block text-base font-medium text-ink">
                    Show in Featured Cars
                  </span>
                  <span className="mt-0.5 block text-sm text-ink-subtle">
                    Highlight this car on the home page.
                  </span>
                </span>
              </label>
            </div>
          </section>

          {/* Actions */}
          <div className="flex flex-col gap-3 border-t border-border pt-8 sm:flex-row">
            <button
              type="submit"
              disabled={submitting}
              className="flex flex-1 items-center justify-center rounded-md border border-accent bg-accent px-6 py-3.5 text-base font-semibold text-accent-ink transition hover:border-accent-hover hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting
                ? "Saving..."
                : isEditMode
                  ? "Save Changes"
                  : "Add Car to Fleet"}
            </button>
            <Link
              to="/admin/cars"
              className="rounded-md border border-border bg-bg px-6 py-3.5 text-center text-base font-medium text-ink transition hover:border-accent/50 hover:bg-surface-elevated"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}
