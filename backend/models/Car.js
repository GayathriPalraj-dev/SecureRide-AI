const mongoose = require("mongoose");

const carSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true 
      
    },
    brand: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    type: { type: String, required: true, trim: true },
    fuelType: { type: String, required: true, trim: true },
    seats: { type: Number, required: true, min: 1 },
    pricePerDay: { type: Number, required: true, min: 0 },
    imageUrl: { type: String, required: true },
    available: { type: Boolean, default: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Car", carSchema);
