import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, PlusCircle, Search, Trash2 } from "lucide-react";
import { carsData } from "../../services/cars.js";

export default function ManageCars() {
  const [cars, setCars] = useState(carsData);
  const [query, setQuery] = useState("");

  const filteredCars = cars.filter((car) =>
    `${car.name} ${car.category} ${car.fuelType}`
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  const toggleAvailability = (id) => {
    setCars((prev) =>
      prev.map((car) =>
        car._id === id ? { ...car, isAvailable: !car.isAvailable } : car
      )
    );
  };

  const deleteCar = (id) => {
    setCars((prev) => prev.filter((car) => car._id !== id));
  };

  return (
    <main className="min-h-screen bg-bg text-ink transition-colors duration-200">
      <div className="mx-auto max-w-6xl px-5 py-10 lg:px-8">
        <Link
          to="/admin"
          className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition hover:text-ink"
        >
          <ArrowLeft size={16} />
          Back to dashboard
        </Link>

        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Fleet Management
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight">
              Manage Cars
            </h1>
          </div>

          <Link
            to="/admin/add-car"
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-accent-ink transition hover:bg-accent-hover"
          >
            <PlusCircle size={16} />
            Add Car
          </Link>
        </div>

        {/* Search */}
        <div className="relative mt-6 max-w-sm">
          <Search
            size={16}
            className="absolute top-1/2 left-3.5 -translate-y-1/2 text-ink-subtle"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search cars..."
            className="w-full rounded-xl border border-border bg-surface py-2.5 pr-4 pl-10 text-sm text-ink placeholder:text-ink-subtle outline-none focus:border-accent"
          />
        </div>

        {/* Table */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-surface">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-bg text-xs uppercase text-ink-subtle">
                <tr>
                  <th className="px-6 py-3 font-medium">Vehicle</th>
                  <th className="px-6 py-3 font-medium">Specs</th>
                  <th className="px-6 py-3 font-medium">Rate / Day</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                  <th className="px-6 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredCars.map((car) => (
                  <tr key={car._id} className="hover:bg-bg/60">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={car.imageUrl}
                          alt={car.name}
                          className="h-12 w-16 rounded-lg object-cover"
                        />
                        <div>
                          <p className="font-semibold text-ink">{car.name}</p>
                          <p className="text-xs text-ink-subtle">
                            {car.category}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-ink-muted">
                      {car.transmission} • {car.fuelType} • {car.seats} seats
                    </td>
                    <td className="px-6 py-4 font-semibold">
                      ₹{car.pricePerDay.toLocaleString("en-IN")}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        type="button"
                        onClick={() => toggleAvailability(car._id)}
                        className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                          car.isAvailable
                            ? "bg-emerald-500/15 text-emerald-500 hover:bg-emerald-500/25"
                            : "bg-surface-elevated text-ink-muted hover:text-ink"
                        }`}
                      >
                        {car.isAvailable ? "Available" : "Booked"}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => deleteCar(car._id)}
                        aria-label={`Delete ${car.name}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border text-ink-muted transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-500"
                      >
                        <Trash2 size={15} />
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredCars.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-6 py-10 text-center text-sm text-ink-subtle"
                    >
                      No cars match your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}
