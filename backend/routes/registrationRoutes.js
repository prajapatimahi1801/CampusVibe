import { Router } from "express";
import Registration from "../models/Registration.js";
import Event from "../models/Event.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = Router();

router.post("/:eventId", protect, async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.eventId);
    if (!event) return res.status(404).json({ message: "Event not found" });
    if (new Date(event.date) < new Date(new Date().setHours(0, 0, 0, 0))) {
      return res.status(400).json({ message: "Registration for this event is closed" });
    }
    const count = await Registration.countDocuments({ event: event._id, status: "Confirmed" });
    if (count >= event.capacity) return res.status(400).json({ message: "Sorry, all seats are booked" });
    const registration = await Registration.create({ student: req.user._id, event: event._id });
    res.status(201).json({ message: "Registration successful", registration });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "You have already registered for this event" });
    next(error);
  }
});

router.get("/my/list", protect, async (req, res, next) => {
  try {
    const registrations = await Registration.find({ student: req.user._id })
      .populate("event").sort({ createdAt: -1 });
    res.json(registrations);
  } catch (error) { next(error); }
});

router.get("/admin/all", protect, adminOnly, async (_req, res, next) => {
  try {
    const registrations = await Registration.find()
      .populate("student", "name email enrollmentNo department")
      .populate("event", "title date venue category")
      .sort({ createdAt: -1 });
    res.json(registrations);
  } catch (error) { next(error); }
});

router.patch("/:id/cancel", protect, async (req, res, next) => {
  try {
    const registration = await Registration.findOne({ _id: req.params.id, student: req.user._id });
    if (!registration) return res.status(404).json({ message: "Registration not found" });
    registration.status = "Cancelled";
    await registration.save();
    res.json({ message: "Registration cancelled" });
  } catch (error) { next(error); }
});

export default router;
