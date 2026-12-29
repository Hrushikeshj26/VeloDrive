import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  CarFront,
  Loader2,
  Pencil,
  PlusCircle,
  Search,
  Trash2,
} from "lucide-react";
import toast from "react-hot-toast";
import { deleteCar, fetchCars, updateCar } from "../../services/api.js";
import { Eyebrow } from "../../components/common/Blueprint.jsx";

export default function ManageCars() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [busyId, setBusyId] = useState("");

  // Load the real fleet from MongoDB.
  useEffect(() => {
    let active = true;

    fetchCars()
      .then((data) => {
        if (active) setCars(data.data || []);
      })
      .catch((err) => {
        if (active) setError(err.message || "Unable to load cars.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const filteredCars = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return cars;
    return cars.filter((car) =>
      `${car.name} ${car.category} ${car.fuelType}`
        .toLowerCase()
        .includes(q)
    );
  }, [cars, query]);

  // PATCH /api/cars/:id — toggle availability in the database.
  const toggleAvailability = async (car) => {
    setBusyId(car._id);
    try {
      const data = await updateCar(car._id, { isAvailable: !car.isAvailable });
      setCars((prev) =>
        prev.map((item) => (item._id === car._id ? data.data : item))
      );
      toast.success(
        `${car.name} marked ${data.data.isAvailable ? "available" : "unavailable"}`
      );
    } catch (err) {
      toast.error(err.message || "Could not update car");
    } finally {
      setBusyId("");
    }
  };

  // DELETE /api/cars/:id — remove car from the database.
  const handleDelete = async (car) => {
    const confirmed = window.confirm(
      `Delete "${car.name}" from the fleet? This cannot be undone.`
    );
    if (!confirmed) return;

    setBusyId(car._id);
    try {
      await deleteCar(car._id);
      setCars((prev) => prev.filter((item) => item._id !== car._id));
      toast.success("Car deleted");
    } catch (err) {
      toast.error(err.message || "Could not delete car");
    } finally {
      setBusyId("");
    }
  };

  return (
    <main className="min-h-screen bg-bg text-ink transition-colors duration-200">
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
        <Link
          to="/admin"
          className="inline-flex items-center gap-2 text-base font-medium text-ink-muted transition hover:text-ink"
        >
          <ArrowLeft size={18} />
          Back to dashboard
        </Link>

        <div className="mt-5 flex flex-col gap-5 border-b border-border pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow className="text-sm">Fleet Management</Eyebrow>
            <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Manage Cars
            </h1>
            <p className="mt-2 text-base text-ink-muted">
              Update availability, edit vehicle details, or remove cars from the
              fleet.
            </p>
          </div>

          <Link
            to="/admin/add-car"
            className="inline-flex w-fit items-center gap-2 rounded-md border border-accent bg-accent px-5 py-3 text-base font-semibold text-accent-ink transition hover:border-accent-hover hover:bg-accent-hover"
          >
            <PlusCircle size={18} />
            Add Car
          </Link>
        </div>

        {/* Search + result count */}
        <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full max-w-md">
            <Search
              size={18}
              className="absolute top-1/2 left-4 -translate-y-1/2 text-ink-subtle"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search cars by name, category, or fuel..."
              className="w-full rounded-md border border-border bg-surface py-3 pr-4 pl-11 text-base text-ink placeholder:text-ink-subtle outline-none transition focus:border-accent focus:ring-2 focus:ring-ring-accent/25"
            />
          </div>

          {!loading && !error && (
            <span className="inline-flex w-fit items-center rounded-md border border-border bg-surface px-4 py-2 font-mono text-xs uppercase tracking-wider text-ink-muted">
              Showing{" "}
              <strong className="mx-1.5 font-semibold text-ink">
                {filteredCars.length}
              </strong>{" "}
              of {cars.length} cars
            </span>
          )}
        </div>

        {loading && (
          <div className="mt-6 flex items-center gap-3 border border-border bg-surface p-6 text-base text-ink-muted">
            <Loader2 size={20} className="animate-spin text-accent" />
            Loading fleet...
          </div>
        )}

        {error && (
          <p className="mt-6 border border-red-500/30 bg-red-500/10 p-5 text-base text-red-500">
            {error}
          </p>
        )}

        {!loading && !error && (
          <div className="mt-5 overflow-hidden rounded-md border border-border bg-surface">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-base">
                <thead className="border-b border-border bg-bg font-mono text-xs uppercase tracking-wide text-ink-subtle">
                  <tr>
                    <th className="px-6 py-4 font-medium">Vehicle</th>
                    <th className="px-6 py-4 font-medium">Specs</th>
                    <th className="px-6 py-4 font-medium">Rate / Day</th>
                    <th className="px-6 py-4 font-medium">Status</th>
                    <th className="px-6 py-4 text-right font-medium">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredCars.map((car) => (
                    <tr key={car._id} className="hover:bg-bg/60">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <img
                            src={car.imageUrl}
                            alt={car.name}
                            className="h-16 w-16 shrink-0 rounded-sm border border-border object-cover"
                          />
                          <div>
                            <p className="font-semibold text-ink">{car.name}</p>
                            <p className="mt-0.5 font-mono text-xs text-ink-subtle">
                              {car.category}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-ink-muted">
                        {car.transmission} • {car.fuelType} • {car.seats} seats
                      </td>
                      <td className="px-6 py-4 font-mono font-semibold">
                        ₹{Number(car.pricePerDay).toLocaleString("en-IN")}
                      </td>
                      <td className="px-6 py-4">
                        <button
                          type="button"
                          onClick={() => toggleAvailability(car)}
                          disabled={busyId === car._id}
                          className={`inline-flex items-center gap-1.5 rounded-sm border px-3 py-1.5 font-mono text-xs font-medium uppercase tracking-wider transition disabled:opacity-50 ${
                            car.isAvailable
                              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-400"
                              : "border-border bg-surface-elevated text-ink-muted hover:text-ink"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 ${
                              car.isAvailable
                                ? "bg-emerald-500"
                                : "bg-ink-subtle"
                            }`}
                          />
                          {car.isAvailable ? "Available" : "Booked"}
                        </button>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            to={`/admin/edit-car/${car._id}`}
                            aria-label={`Edit ${car.name}`}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-ink-muted transition hover:border-accent/50 hover:bg-bg hover:text-ink"
                          >
                            <Pencil size={17} />
                          </Link>
                          <button
                            type="button"
                            onClick={() => handleDelete(car)}
                            disabled={busyId === car._id}
                            aria-label={`Delete ${car.name}`}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-ink-muted transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-500 disabled:opacity-50"
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {filteredCars.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-6 py-14 text-center">
                        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-md border border-border bg-bg text-accent">
                          <CarFront size={22} />
                        </span>
                        <p className="mt-3 text-base text-ink-subtle">
                          No cars match your search.
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
