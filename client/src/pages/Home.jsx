import {
  ArrowRight,
  MapPin,
  CalendarDays,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";
import CarCard from "../components/cars/CarCard";
import { carsData } from "../services/cars.js";

const Home = () => {
  const cars = carsData;

  return (
    <main className="bg-white">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 pt-16 lg:pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            <span className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 mb-7">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              Your journey starts here
            </span>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.08] text-gray-950">
              Drive your
              <br />
              journey.
              <br />
              <span className="text-gray-400">Your way.</span>
            </h1>

            <p className="mt-7 text-gray-500 text-base sm:text-lg leading-8 max-w-lg">
              Discover the perfect car for every journey. Simple bookings,
              transparent pricing and a driving experience you can rely on.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mt-9">
              <a
                href="/cars"
                className="inline-flex items-center gap-3 bg-gray-950 text-white px-6 py-4 rounded-lg font-medium hover:bg-gray-800 transition"
              >
                Explore Cars
                <ArrowRight size={18} />
              </a>

              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-lg border border-gray-200 text-gray-800 font-medium hover:bg-gray-50 transition"
              >
                How It Works
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-8 sm:gap-12 mt-14 pt-8 border-t border-gray-100">
              <div>
                <h3 className="text-2xl font-bold text-gray-950">100+</h3>
                <p className="text-sm text-gray-500 mt-1">Cars Available</p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-950">500+</h3>
                <p className="text-sm text-gray-500 mt-1">Happy Customers</p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-950">24/7</h3>
                <p className="text-sm text-gray-500 mt-1">Customer Support</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden h-[350px] sm:h-[450px] lg:h-[520px] bg-gray-100">
              <img
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=85"
                alt="Premium Porsche sports car"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating Info Card */}
            <div className="absolute bottom-5 left-5 right-5 sm:left-8 sm:right-auto bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3">
              <div className="bg-gray-100 p-3 rounded-lg text-gray-900">
                <ShieldCheck size={23} />
              </div>

              <div>
                <p className="font-semibold text-sm text-gray-950">
                  Safe & Reliable
                </p>

                <p className="text-xs text-gray-500 mt-1">
                  Every journey matters
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Search Section */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 pb-20">
        <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 lg:p-8">
          <div className="mb-7">
            <h2 className="text-xl font-bold text-gray-950">
              Find your next ride
            </h2>

            <p className="text-sm text-gray-500 mt-2">
              Choose your location and travel dates.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Pickup Location */}
            <div>
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2 mb-3">
                <MapPin size={16} />
                Pickup Location
              </label>

              <input
                type="text"
                placeholder="Enter your location"
                className="w-full bg-white border border-gray-200 rounded-lg p-3.5 text-sm outline-none focus:border-gray-500 transition"
              />
            </div>

            {/* Pickup Date */}
            <div>
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2 mb-3">
                <CalendarDays size={16} />
                Pickup Date
              </label>

              <input
                type="date"
                className="w-full bg-white border border-gray-200 rounded-lg p-3.5 text-sm outline-none focus:border-gray-500 transition"
              />
            </div>

            {/* Return Date */}
            <div>
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2 mb-3">
                <CalendarDays size={16} />
                Return Date
              </label>

              <input
                type="date"
                className="w-full bg-white border border-gray-200 rounded-lg p-3.5 text-sm outline-none focus:border-gray-500 transition"
              />
            </div>

            {/* Search Button */}
            <div className="flex items-end">
              <button className="w-full bg-gray-950 text-white rounded-lg p-3.5 font-medium hover:bg-gray-800 transition flex items-center justify-center gap-2">
                Search Cars
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Cars Section */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 pb-24">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10">
          <div>
            <p className="text-sm font-medium text-gray-500 mb-3">
              OUR COLLECTION
            </p>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-950">
              Featured Cars
            </h2>

            <p className="text-gray-500 mt-3 text-sm sm:text-base">
              Explore our selection of cars for your next journey.
            </p>
          </div>

          <a
            href="/cars"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-950 hover:text-gray-500 transition"
          >
            View All Cars
            <ArrowRight size={17} />
          </a>
        </div>

        {/* Cars Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cars
            .filter((car) => car.featured)
            .map((car) => (
              <CarCard key={car._id} car={car} />
            ))}
        </div>
      </section>
    </main>
  );
};

export default Home;
