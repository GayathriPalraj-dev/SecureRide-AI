const express = require("express");
const Car = require("../models/Car");
const logger = require("../config/logger");
const { protect, adminOnly } = require("../middleware/auth");

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const { location, type } = req.query;
    const query = { available: true };

    if (location) query.location = new RegExp(location, "i");
    if (type) query.type = new RegExp(type, "i");

    const cars = await Car.find(query).sort({ pricePerDay: 1 });
    res.json(cars);
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) return res.status(404).json({ message: "Car not found" });
    res.json(car);
  } catch (error) {
    next(error);
  }
});

router.post("/", protect, adminOnly, async (req, res, next) => {
  try {
    const car = await Car.create(req.body);
    logger.info({ action: "car_created", carId: car._id, adminId: req.user._id });
    res.status(201).json(car);
  } catch (error) {
    next(error);
  }
});

router.put("/:id", protect, adminOnly, async (req, res, next) => {
  try {
    const car = await Car.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!car) return res.status(404).json({ message: "Car not found" });
    logger.info({ action: "car_updated", carId: car._id, adminId: req.user._id });
    res.json(car);
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", protect, adminOnly, async (req, res, next) => {
  try {
    const car = await Car.findByIdAndDelete(req.params.id);
    if (!car) return res.status(404).json({ message: "Car not found" });
    logger.info({ action: "car_deleted", carId: car._id, adminId: req.user._id });
    res.json({ message: "Car deleted" });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
