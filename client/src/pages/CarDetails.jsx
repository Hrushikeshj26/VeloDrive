import { useParams, Link } from "react-router-dom";
import { carsData } from "../services/cars.js";
import { ArrowLeft, Users, Fuel, Settings, ShieldCheck } from "lucide-react";

function CarDetails() {
  const { id } = useParams();

  // Find the car matching the URL ID
  const car = carsData.find((item) => item._id === id);

  // Show this if the car doesn't exist
  if (!car) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-2xl font-semibold">Car not found</h1>
        <Link to="/" className="mt-4 underline">
          Back to home
        </Link>
      </div>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-5 py-10">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-black"
      >
        <ArrowLeft size={16} />
        Back to cars
      </Link>

      <div className="grid md:grid-cols-2 gap-10 mt-8">
        {/* Car image */}
        <div>
          <img
            src={car.imageUrl}
            alt={car.name}
            className="w-full h-[350px] object-cover rounded-xl"
          />
        </div>

        {/* Car information */}
        <div>
          <p className="text-sm text-gray-500">{car.category}</p>

          <h1 className="text-3xl font-semibold mt-2">{car.name}</h1>

          <p className="text-gray-500 mt-3">
            A comfortable and reliable ride for your journey.
          </p>

          <div className="grid grid-cols-2 gap-4 mt-8">
            <div className="flex items-center gap-3 border rounded-lg p-4">
              <Users />
              <div>
                <p className="text-xs text-gray-500">Seats</p>
                <p className="font-medium">{car.seats} People</p>
              </div>
            </div>

            <div className="flex items-center gap-3 border rounded-lg p-4">
              <Fuel />
              <div>
                <p className="text-xs text-gray-500">Fuel</p>
                <p className="font-medium">{car.fuelType}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 border rounded-lg p-4">
              <Settings />
              <div>
                <p className="text-xs text-gray-500">Transmission</p>
                <p className="font-medium">{car.transmission}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 border rounded-lg p-4">
              <ShieldCheck />
              <div>
                <p className="text-xs text-gray-500">Availability</p>
                <p className="font-medium">
                  {car.isAvailable ? "Available" : "Unavailable"}
                </p>
              </div>
            </div>
          </div>

          {/* Pricing */}
          <div className="border-t mt-8 pt-6">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-500">Rental price</p>
                <p className="text-2xl font-semibold">
                  ₹{car.pricePerDay.toLocaleString("en-IN")}
                  <span className="text-sm font-normal text-gray-500">
                    {" "}
                    / day
                  </span>
                </p>
              </div>

              <div className="text-right">
                <p className="text-sm text-gray-500">Security deposit</p>
                <p className="font-semibold">
                  ₹{car.securityDeposit.toLocaleString("en-IN")}
                </p>
              </div>
            </div>

            <Link
              to={`/booking/${car._id}`}
              className={`block text-center mt-6 py-3 rounded-lg font-medium ${car.isAvailable
                  ? "bg-black text-white hover:bg-gray-800"
                  : "bg-gray-200 text-gray-500 pointer-events-none"
                }`}
            >
              {car.isAvailable ? "Book this car" : "Currently unavailable"}
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export default CarDetails;
