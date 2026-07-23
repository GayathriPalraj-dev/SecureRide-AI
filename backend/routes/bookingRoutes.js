const express = require("express");
const Booking = require("../models/Booking");
const Car = require("../models/Car");
const logger = require("../config/logger");
const { protect, adminOnly } = require("../middleware/auth");

const router = express.Router();

function calculateDays(startDate, endDate) {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diff = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 0;
}

router.get("/my", protect, async (req, res, next) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate("car")
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    next(error);
  }
});

router.get("/", protect, adminOnly, async (req, res, next) => {
  try {
    const bookings = await Booking.find()
      .populate("car")
      .populate("user", "name email role")
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    next(error);
  }
});

router.post("/", protect, async (req, res, next) => {
  try {
    const { carId } = req.body;
    const startDate = req.body.startDate || req.body.pickupDate;
    const endDate = req.body.endDate || req.body.dropoffDate;
    const days = calculateDays(startDate, endDate);

    if (!carId || !startDate || !endDate || days === 0) {
      return res.status(400).json({ message: "Valid car and date range are required" });
    }

    const car = await Car.findById(carId);
    if (!car || !car.available) {
      return res.status(404).json({ message: "Car is not available" });
    }

    const conflict = await Booking.findOne({
      car: carId,
      status: { $in: ["pending", "confirmed"] },
      startDate: { $lte: new Date(endDate) },
      endDate: { $gte: new Date(startDate) }
    });

    if (conflict) {
      return res.status(409).json({ message: "Car is already booked for those dates" });
    }

    const booking = await Booking.create({
      user: req.user._id,
      car: carId,
      pickupDate: startDate,
      dropoffDate: endDate,
      startDate,
      endDate,
      totalAmount: days * car.pricePerDay
    });

    logger.info({ action: "booking_created", bookingId: booking._id, userId: req.user._id });
    res.status(201).json(await booking.populate("car"));
  } catch (error) {
    next(error);
  }
});

router.patch("/:id/cancel", protect, async (req, res, next) => {
  try {
    const booking = await Booking.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { status: "cancelled" },
      { new: true }
    ).populate("car");

    if (!booking) return res.status(404).json({ message: "Booking not found" });
    logger.info({ action: "booking_cancelled", bookingId: booking._id, userId: req.user._id });
    res.json(booking);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
