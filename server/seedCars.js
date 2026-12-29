// Seeds sample cars into MongoDB so the storefront has a fleet to show.
// Run with: node seedCars.js (or npm run seed:cars)
// Safe to re-run: missing sample cars are inserted, and existing sample cars
// get their 5 local model photos synced (other admin edits are preserved).
import "dotenv/config";
import mongoose from "mongoose";
import Car from "./models/Cars.js";

// Each sample car uses 5 local photos (1 cover + 4 gallery) stored in
// client/public/cars/<slug>/ so the photos always match the car model name.
const carImages = (slug) => {
  const base = `/cars/${slug}`;
  return {
    imageUrl: `${base}/cover.webp`,
    images: [1, 2, 3, 4].map((n) => `${base}/gallery-${n}.webp`),
  };
};

const sampleCars = [
  {
    name: "Toyota Innova Crysta",
    category: "SUV",
    transmission: "Manual",
    fuelType: "Diesel",
    seats: 7,
    pricePerDay: 3800,
    securityDeposit: 5000,
    ...carImages("toyota-innova-crysta"),
    isAvailable: true,
    featured: true,
  },
  {
    name: "Hyundai Creta",
    category: "SUV",
    transmission: "Automatic",
    fuelType: "Petrol",
    seats: 5,
    pricePerDay: 2500,
    securityDeposit: 4000,
    ...carImages("hyundai-creta"),
    isAvailable: true,
    featured: true,
  },
  {
    name: "Mahindra Thar",
    category: "Open-Top / Thar",
    transmission: "Manual",
    fuelType: "Diesel",
    seats: 4,
    pricePerDay: 3500,
    securityDeposit: 5000,
    ...carImages("mahindra-thar"),
    isAvailable: true,
    featured: true,
  },
  {
    name: "Maruti Swift",
    category: "Hatchback",
    transmission: "Manual",
    fuelType: "Petrol",
    seats: 5,
    pricePerDay: 1500,
    securityDeposit: 3000,
    ...carImages("maruti-swift"),
    isAvailable: true,
    featured: false,
  },
  {
    name: "Honda City",
    category: "Sedan",
    transmission: "Automatic",
    fuelType: "Petrol",
    seats: 5,
    pricePerDay: 2800,
    securityDeposit: 4000,
    ...carImages("honda-city"),
    isAvailable: true,
    featured: false,
  },
  {
    name: "BMW 3 Series",
    category: "Sedan",
    transmission: "Automatic",
    fuelType: "Petrol",
    seats: 5,
    pricePerDay: 7500,
    securityDeposit: 10000,
    ...carImages("bmw-3-series"),
    isAvailable: true,
    featured: false,
  },
  {
    name: "Maruti Baleno",
    category: "Hatchback",
    transmission: "Manual",
    fuelType: "Petrol",
    seats: 5,
    pricePerDay: 1800,
    securityDeposit: 3000,
    ...carImages("maruti-baleno"),
    isAvailable: true,
    featured: false,
  },
  {
    name: "Hyundai Verna",
    category: "Sedan",
    transmission: "Automatic",
    fuelType: "Petrol",
    seats: 5,
    pricePerDay: 3000,
    securityDeposit: 4000,
    ...carImages("hyundai-verna"),
    isAvailable: true,
    featured: false,
  },
  {
    name: "Kia Seltos",
    category: "SUV",
    transmission: "Automatic",
    fuelType: "Diesel",
    seats: 5,
    pricePerDay: 3200,
    securityDeposit: 5000,
    ...carImages("kia-seltos"),
    isAvailable: true,
    featured: false,
  },
  {
    name: "Mahindra Thar 4x4 Convertible",
    category: "Open-Top / Thar",
    transmission: "Manual",
    fuelType: "Diesel",
    seats: 4,
    pricePerDay: 3500,
    securityDeposit: 5000,
    ...carImages("mahindra-thar-4x4-convertible"),
    isAvailable: true,
    featured: true,
  },
  {
    name: "Toyota Fortuner 4x2",
    category: "SUV",
    transmission: "Automatic",
    fuelType: "Diesel",
    seats: 7,
    pricePerDay: 4500,
    securityDeposit: 6000,
    ...carImages("toyota-fortuner-4x2"),
    isAvailable: true,
    featured: true,
  },
  {
    name: "Mahindra XUV700",
    category: "SUV",
    transmission: "Automatic",
    fuelType: "Diesel",
    seats: 7,
    pricePerDay: 4200,
    securityDeposit: 5000,
    ...carImages("mahindra-xuv700"),
    isAvailable: true,
    featured: true,
  },
  {
    name: "Hyundai i20",
    category: "Hatchback",
    transmission: "Manual",
    fuelType: "Petrol",
    seats: 5,
    pricePerDay: 1900,
    securityDeposit: 3000,
    ...carImages("hyundai-i20"),
    isAvailable: true,
    featured: false,
  },
  {
    name: "Tata Nexon EV",
    category: "SUV",
    transmission: "Automatic",
    fuelType: "EV",
    seats: 5,
    pricePerDay: 2900,
    securityDeposit: 4000,
    ...carImages("tata-nexon-ev"),
    isAvailable: true,
    featured: false,
  },
  {
    name: "Maruti Suzuki Brezza",
    category: "SUV",
    transmission: "Manual",
    fuelType: "Petrol",
    seats: 5,
    pricePerDay: 2200,
    securityDeposit: 3500,
    ...carImages("maruti-suzuki-brezza"),
    isAvailable: true,
    featured: false,
  },
  {
    name: "Honda Amaze",
    category: "Sedan",
    transmission: "Automatic",
    fuelType: "Petrol",
    seats: 5,
    pricePerDay: 2100,
    securityDeposit: 3500,
    ...carImages("honda-amaze"),
    isAvailable: true,
    featured: false,
  },
  {
    name: "MG Hector",
    category: "SUV",
    transmission: "Automatic",
    fuelType: "Petrol",
    seats: 5,
    pricePerDay: 3400,
    securityDeposit: 5000,
    ...carImages("mg-hector"),
    isAvailable: true,
    featured: false,
  },
  {
    name: "Toyota Etios",
    category: "Sedan",
    transmission: "Manual",
    fuelType: "Diesel",
    seats: 5,
    pricePerDay: 1800,
    securityDeposit: 3000,
    ...carImages("toyota-etios"),
    isAvailable: true,
    featured: false,
  },
  {
    name: "Kia Sonet",
    category: "SUV",
    transmission: "Automatic",
    fuelType: "Petrol",
    seats: 5,
    pricePerDay: 2600,
    securityDeposit: 4000,
    ...carImages("kia-sonet"),
    isAvailable: true,
    featured: false,
  },
  {
    name: "Renault Kwid",
    category: "Hatchback",
    transmission: "Manual",
    fuelType: "Petrol",
    seats: 5,
    pricePerDay: 1300,
    securityDeposit: 2500,
    ...carImages("renault-kwid"),
    isAvailable: true,
    featured: false,
  },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    // Upsert the sample fleet: insert missing cars and sync their 5 local
    // model photos (cover + gallery) for cars that already exist. Other admin
    // edits (pricing, availability, etc.) are preserved.
    let added = 0;
    let updated = 0;

    for (const sample of sampleCars) {
      const car = await Car.findOne({ name: sample.name });

      if (!car) {
        await Car.create(sample);
        added += 1;
        continue;
      }

      const imagesChanged =
        car.imageUrl !== sample.imageUrl ||
        !Array.isArray(car.images) ||
        car.images.length !== sample.images.length ||
        car.images.some((url, i) => url !== sample.images[i]);

      if (imagesChanged) {
        await Car.updateOne(
          { _id: car._id },
          { $set: { imageUrl: sample.imageUrl, images: sample.images } }
        );
        updated += 1;
      }
    }

    console.log(
      `Seed complete — added ${added} new car(s), updated ${updated} existing car(s).`
    );
    process.exit(0);
  } catch (err) {
    console.error("Car seed failed:", err.message);
    process.exit(1);
  }
};

seed();
