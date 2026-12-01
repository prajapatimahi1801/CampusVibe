import { Router } from "express";
import Event from "../models/Event.js";
import Registration from "../models/Registration.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = Router();

router.get("/", async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.category && req.query.category !== "All") filter.category = req.query.category;
    if (req.query.search) filter.title = { $regex: req.query.search, $options: "i" };
    const events = await Event.find(filter).sort({ date: 1 });
    const counts = await Registration.aggregate([
      { $match: { status: "Confirmed" } },
      { $group: { _id: "$event", count: { $sum: 1 } } }
    ]);
    const countMap = Object.fromEntries(counts.map((x) => [String(x._id), x.count]));
    res.json(events.map((event) => ({ ...event.toObject(), registeredCount: countMap[String(event._id)] || 0 })));
  } catch (error) { next(error); }
});

router.get("/:id", async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });
    const registeredCount = await Registration.countDocuments({ event: event._id, status: "Confirmed" });
    res.json({ ...event.toObject(), registeredCount });
  } catch (error) { next(error); }
});

router.post("/", protect, adminOnly, async (req, res, next) => {
  try {
    const event = await Event.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json(event);
  } catch (error) { next(error); }
});

router.put("/:id", protect, adminOnly, async (req, res, next) => {
  try {
    const event = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!event) return res.status(404).json({ message: "Event not found" });
    res.json(event);
  } catch (error) { next(error); }
});

router.delete("/:id", protect, adminOnly, async (req, res, next) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });
    await Registration.deleteMany({ event: event._id });
    res.json({ message: "Event and its registrations deleted" });
  } catch (error) { next(error); }
});

export default router;
