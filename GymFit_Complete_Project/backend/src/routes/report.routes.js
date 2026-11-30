import { Router } from "express";
import mongoose from "mongoose";
import WorkoutLog from "../models/WorkoutLog.js";
import Subscription from "../models/Subscription.js";
import { protect, allowRoles } from "../middleware/auth.js";
const router = Router();
router.get("/progress/:memberId", protect, async (req, res, next) => {
  try {
    const isOwner = req.user._id.toString() === req.params.memberId;
    if (!isOwner && !["trainer", "admin"].includes(req.user.role)) return res.status(403).json({message:"Access denied"});
    const memberId = new mongoose.Types.ObjectId(req.params.memberId);
    const [workouts, totals] = await Promise.all([
      WorkoutLog.find({ member: memberId }).sort({ date: 1 }),
      WorkoutLog.aggregate([{ $match: { member: memberId } }, { $group: { _id: null, sessions: { $sum: 1 }, minutes: { $sum: "$durationMinutes" }, latestWeight: { $last: "$weightKg" } } }])
    ]);
    res.json({ workouts, summary: totals[0] || { sessions: 0, minutes: 0 } });
  } catch(e) { next(e); }
});
router.get("/revenue-by-plan", protect, allowRoles("admin"), async (_req, res, next) => {
  try {
    const report = await Subscription.aggregate([
      { $group: { _id: "$plan", subscriptions: { $sum: 1 }, revenue: { $sum: "$amountPaid" } } },
      { $lookup: { from: "plans", localField: "_id", foreignField: "_id", as: "plan" } },
      { $unwind: { path: "$plan", preserveNullAndEmptyArrays: true } },
      { $project: { _id: 0, planName: "$plan.name", subscriptions: 1, revenue: 1 } },
      { $sort: { revenue: -1 } }
    ]);
    res.json(report);
  } catch(e) { next(e); }
});
export default router;
