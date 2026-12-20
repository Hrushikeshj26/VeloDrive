import { Users, Fuel, Settings2, ArrowUpRight } from "lucide-react";

const CarCard = ({ car }) => {
  return (
    <div className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-gray-400 transition duration-300">
      {/* Car Image */}
      <div className="relative h-52 bg-gray-100 overflow-hidden">
        <img
          src={car.imageUrl}
          alt={car.name}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />

        {/* Availability */}
        <span
          className={`absolute top-4 left-4 text-xs font-medium px-3 py-1.5 rounded-full ${car.isAvailable
              ? "bg-white text-green-700"
              : "bg-white text-red-600"
            }`}
        >
          {car.isAvailable ? "Available" : "Unavailable"}
        </span>

        {/* Featured Badge */}
        {car.featured && (
          <span className="absolute top-4 right-4 bg-gray-950 text-white text-xs px-3 py-1.5 rounded-full">
            Featured
          </span>
        )}
      </div>

      {/* Car Details */}
      <div className="p-5">
        {/* Name and Category */}
        <div className="flex justify-between items-start gap-3">
          <div>
            <h3 className="text-lg font-semibold text-gray-950">{car.name}</h3>

            <p className="text-sm text-gray-500 mt-1">{car.category}</p>
          </div>

          <span className="text-xs border border-gray-200 rounded-md px-2 py-1 text-gray-600 whitespace-nowrap">
            {car.fuelType}
          </span>
        </div>

        {/* Specifications */}
        <div className="flex items-center justify-between gap-2 py-4 mt-4 border-y border-gray-100 text-gray-500 text-xs">
          <span className="flex items-center gap-1.5">
            <Users size={15} />
            {car.seats} Seats
          </span>

          <span className="flex items-center gap-1.5">
            <Fuel size={15} />
            {car.fuelType}
          </span>

          <span className="flex items-center gap-1.5">
            <Settings2 size={15} />
            {car.transmission}
          </span>
        </div>

        {/* Price and Details Button */}
        <div className="flex items-center justify-between mt-5">
          <div>
            <p className="text-xl font-bold text-gray-950">
              ₹{car.pricePerDay.toLocaleString("en-IN")}
            </p>

            <p className="text-xs text-gray-500 mt-1">per day</p>
          </div>

          <a
            href={`/cars/${car._id}`}
            className="flex items-center gap-2 bg-gray-950 text-white px-4 py-3 rounded-lg text-sm font-medium hover:bg-gray-800 transition"
          >
            Details
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default CarCard;
