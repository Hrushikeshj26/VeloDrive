import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

const INITIAL_FORM = {
  name: "",
  category: "Hatchback",
  transmission: "Manual",
  fuelType: "Petrol",
  seats: 5,
  pricePerDay: 1500,
  securityDeposit: 3000,
  imageUrl: "",
  isAvailable: true,
  featured: false,
};

export default function AddCar() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [savedCar, setSavedCar] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Later: POST /api/cars with credentials: "include"
    setSavedCar({
      ...form,
      seats: Number(form.seats),
      pricePerDay: Number(form.pricePerDay),
      securityDeposit: Number(form.securityDeposit),
    });
    setForm(INITIAL_FORM);
  };

  return (
    <main className="min-h-screen bg-bg text-ink transition-colors duration-200">
      <div className="mx-auto max-w-3xl px-5 py-10 lg:px-8">
        <Link
          to="/admin"
          className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition hover:text-ink"
        >
          <ArrowLeft size={16} />
          Back to dashboard
        </Link>

        <div className="mt-5 mb-7">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            Fleet Management
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">
            Add New Car
          </h1>
          <p className="mt-1 text-sm text-ink-muted">
            Demo mode — form submission previews locally without saving to MongoDB.
          </p>
        </div>

        {savedCar && (
          <div className="mb-6 flex items-start gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-500">
            <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
            <div>
              <p className="font-semibold">
                {savedCar.name} captured (demo only)
              </p>
              <p className="mt-0.5 text-xs opacity-90">
                {savedCar.category} • {savedCar.transmission} • ₹
                {savedCar.pricePerDay.toLocaleString("en-IN")}/day
              </p>
            </div>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-3xl border border-border bg-surface p-6 sm:p-8"
        >
          <div>
            <label className="mb-1.5 block text-sm font-medium">Car Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="e.g., Hyundai Creta SX (O)"
              className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle outline-none focus:border-accent"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-sm font-medium">
                Category
              </label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-ink outline-none focus:border-accent"
              >
                <option value="Hatchback">Hatchback</option>
                <option value="Sedan">Sedan</option>
                <option value="SUV">SUV</option>
                <option value="Open-Top / Thar">Open-Top / Thar</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium">
                Transmission
              </label>
              <select
                name="transmission"
                value={form.transmission}
                onChange={handleChange}
                className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-ink outline-none focus:border-accent"
              >
                <option value="Manual">Manual</option>
                <option value="Automatic">Automatic</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium">
                Fuel Type
              </label>
              <select
                name="fuelType"
                value={form.fuelType}
                onChange={handleChange}
                className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-ink outline-none focus:border-accent"
              >
                <option value="Petrol">Petrol</option>
                <option value="Diesel">Diesel</option>
                <option value="EV">EV</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-sm font-medium">Seats</label>
              <input
                type="number"
                name="seats"
                min="2"
                max="9"
                value={form.seats}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-ink outline-none focus:border-accent"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium">
                Price / Day (₹)
              </label>
              <input
                type="number"
                name="pricePerDay"
                min="1"
                value={form.pricePerDay}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-ink outline-none focus:border-accent"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium">
                Deposit (₹)
              </label>
              <input
                type="number"
                name="securityDeposit"
                min="0"
                value={form.securityDeposit}
                onChange={handleChange}
                className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-ink outline-none focus:border-accent"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium">
              Image URL
            </label>
            <input
              type="url"
              name="imageUrl"
              value={form.imageUrl}
              onChange={handleChange}
              required
              placeholder="https://images.unsplash.com/..."
              className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle outline-none focus:border-accent"
            />
          </div>

          <div className="flex flex-wrap gap-6 pt-1 text-sm text-ink-muted">
            <label className="flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                name="isAvailable"
                checked={form.isAvailable}
                onChange={handleChange}
                className="h-4 w-4 accent-orange-500"
              />
              Available for booking
            </label>
            <label className="flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                name="featured"
                checked={form.featured}
                onChange={handleChange}
                className="h-4 w-4 accent-orange-500"
              />
              Show in Featured Cars
            </label>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 rounded-xl bg-accent py-3 text-sm font-semibold text-accent-ink transition hover:bg-accent-hover"
            >
              Add Car to Fleet
            </button>
            <Link
              to="/admin/cars"
              className="rounded-xl border border-border bg-bg px-5 py-3 text-sm font-medium text-ink transition hover:bg-surface-elevated"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}
