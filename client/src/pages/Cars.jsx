import { useEffect, useMemo, useState } from "react";
import { fetchCars } from "../services/api.js";
import CarFilters from "../components/cars/CarFilters.jsx";
import CarCard from "../components/cars/CarCard.jsx";

const DEFAULT_FILTERS = {
  search: "",
  category: "all",
  transmission: "all",
  fuelType: "all",
  maxPrice: 10000,
  onlyAvailable: false,
};

export default function Cars() {
  const [cars, setCars] = useState([]);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetchCars()
      .then((data) => {
        if (!active) return;
        const list = Array.isArray(data) ? data : data.cars || data.data || [];
        setCars(list);
        const highest = Math.max(1000, ...list.map((c) => Number(c.pricePerDay) || 0));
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
    const maxPrice = Math.max(1000, ...cars.map((c) => Number(c.pricePerDay) || 0));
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
        const hay = `${car.name || ""} ${car.category || ""} ${car.transmission || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (filters.category !== "all" && car.category !== filters.category) return false;
      if (filters.transmission !== "all" && car.transmission !== filters.transmission) return false;
      if (filters.fuelType !== "all" && car.fuelType !== filters.fuelType) return false;
      if (filters.onlyAvailable && !car.isAvailable) return false;
      if (Number(car.pricePerDay || 0) > Number(filters.maxPrice)) return false;
      return true;
    });
  }, [cars, filters]);

  return (
    <main className="bg-bg mx-50 text-ink">
      <section className="space-y-6 px-5 py-8 sm:px-8">
        <CarFilters
          filters={filters}
          onChange={setFilters}
          onReset={() => setFilters({ ...DEFAULT_FILTERS, maxPrice: options.maxPrice })}
          options={options}
          totalCount={cars.length}
          filteredCount={filteredCars.length}
        />

        {loading && <p className="text-sm text-ink-muted">Loading fleet...</p>}
        {error && <p className="text-sm text-red-500">{error}</p>}

        {!loading && !error && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredCars.map((car) => (
              <CarCard key={car._id} car={car} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
