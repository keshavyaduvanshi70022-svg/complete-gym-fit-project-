import { Router } from "express";
import WorkoutLog from "../models/WorkoutLog.js";
import Measurement from "../models/Measurement.js";
import { protect } from "../middleware/auth.js";
const router = Router();
router.post("/logs", protect, async (req, res, next) => {
  try { res.status(201).json(await WorkoutLog.create({ ...req.body, member: req.user._id })); } catch(e) { next(e); }
});
router.get("/logs", protect, async (req, res, next) => {
  try { res.json(await WorkoutLog.find({ member: req.user._id }).sort({ date: -1 })); } catch(e) { next(e); }
});
router.post("/measurements", protect, async (req, res, next) => {
  try { res.status(201).json(await Measurement.create({ ...req.body, member: req.user._id })); } catch(e) { next(e); }
});
router.get("/measurements", protect, async (req, res, next) => {
  try { res.json(await Measurement.find({ member: req.user._id }).sort({ date: 1 })); } catch(e) { next(e); }
});
export default router;
