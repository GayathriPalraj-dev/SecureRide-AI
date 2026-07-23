require("dotenv").config();

const bcrypt = require("bcryptjs");
const connectDB = require("./config/db");
const Car = require("./models/Car");
const User = require("./models/User");

const cars = [
  {
    name: "Model 3",
    brand: "Tesla",
    location: "Bangalore",
    type: "Sedan",
    fuelType: "Electric",
    seats: 5,
    pricePerDay: 4200,
    imageUrl: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1200&q=80"
  },
  {
    name: "Innova Crysta",
    brand: "Toyota",
    location: "Chennai",
    type: "SUV",
    fuelType: "Diesel",
    seats: 7,
    pricePerDay: 3600,
    imageUrl: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80"
  },
  {
    name: "City",
    brand: "Honda",
    location: "Hyderabad",
    type: "Sedan",
    fuelType: "Petrol",
    seats: 5,
    pricePerDay: 2500,
    imageUrl: "https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=1200&q=80"
  }
];

async function seed() {
  await connectDB();
  await Car.deleteMany({});
  await User.deleteMany({});

  await Car.insertMany(cars);
  await User.create({
    name: "Admin User",
    email: "admin@secureride.ai",
    password: await bcrypt.hash("Admin123!", 10),
    role: "admin"
  });

  console.log("Seed complete. Admin login: admin@secureride.ai / Admin123!");
  process.exit(0);
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
