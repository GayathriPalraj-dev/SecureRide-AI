const express = require("express");
const User = require("../models/User");
const logger = require("../config/logger");
const { protect, adminOnly } = require("../middleware/auth");

const router = express.Router();

router.get("/", protect, adminOnly, async (req, res, next) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    next(error);
  }
});

router.patch("/profile", protect, async (req, res, next) => {
  try {
    const { name } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name },
      { new: true, runValidators: true }
    ).select("-password");

    logger.info({ action: "profile_updated", userId: req.user._id });
    res.json(user);
  } catch (error) {
    next(error);
  }
});

router.patch("/:id/role", protect, adminOnly, async (req, res, next) => {
  try {
    const { role } = req.body;
    if (!["user", "admin"].includes(role)) {
      return res.status(400).json({ message: "Invalid role" });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true, runValidators: true }
    ).select("-password");

    if (!user) return res.status(404).json({ message: "User not found" });
    logger.info({ action: "user_role_updated", targetUserId: user._id, adminId: req.user._id });
    res.json(user);
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", protect, adminOnly, async (req, res, next) => {
  try {
    if (req.params.id === req.user._id.toString()) {
      return res.status(400).json({ message: "Admin cannot delete own account" });
    }

    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    logger.info({ action: "user_deleted", targetUserId: user._id, adminId: req.user._id });
    res.json({ message: "User deleted" });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
