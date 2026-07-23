const express = require("express");
const Stripe = require("stripe");
const Booking = require("../models/Booking");
const logger = require("../config/logger");
const { protect } = require("../middleware/auth");

const router = express.Router();
const stripe = Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_placeholder");

router.post("/create-payment-intent", protect, async (req, res, next) => {
  try {
    const { bookingId } = req.body;
    const booking = await Booking.findOne({ _id: bookingId, user: req.user._id });

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    if (!process.env.STRIPE_SECRET_KEY || process.env.STRIPE_SECRET_KEY.includes("replace")) {
      booking.paymentStatus = "paid";
      booking.status = "confirmed";
      await booking.save();

      logger.warn({ action: "payment_simulated", bookingId: booking._id });
      return res.json({
        simulated: true,
        message: "Stripe key missing, payment marked as paid for local demo"
      });
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(booking.totalAmount * 100),
      currency: "usd",
      metadata: {
        bookingId: booking._id.toString(),
        userId: req.user._id.toString()
      }
    });

    logger.info({ action: "payment_intent_created", bookingId: booking._id });
    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (error) {
    logger.error({ action: "payment_failed", error: error.message });
    next(error);
  }
});

module.exports = router;
