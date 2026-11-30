import { Router } from "express";
import Subscription from "../models/Subscription.js";
import Plan from "../models/Plan.js";
import { protect, allowRoles } from "../middleware/auth.js";
const router = Router();
router.post("/", protect, async (req, res, next) => {
  try {
    const plan = await Plan.findById(req.body.planId);
    if (!plan || !plan.active) return res.status(404).json({ message: "Active plan not found" });
    const startDate = req.body.startDate ? new Date(req.body.startDate) : new Date();
    const expiryDate = new Date(startDate); expiryDate.setDate(expiryDate.getDate() + plan.durationDays);
    const sub = await Subscription.create({ member: req.user._id, plan: plan._id, startDate, expiryDate, amountPaid: plan.price });
    res.status(201).json(await sub.populate("plan"));
  } catch(e) { next(e); }
});
router.get("/mine", protect, async (req, res, next) => {
  try { res.json(await Subscription.find({ member: req.user._id }).populate("plan").sort({ createdAt: -1 })); } catch(e) { next(e); }
});
router.get("/expiring", protect, allowRoles("admin"), async (req, res, next) => {
  try {
    const days = Math.min(Math.max(Number(req.query.days || 7), 1), 90);
    const now = new Date(); const until = new Date(); until.setDate(until.getDate() + days);
    const items = await Subscription.find({ status: "active", expiryDate: { $gte: now, $lte: until } }).populate("member", "name email").populate("plan", "name");
    res.json(items);
  } catch(e) { next(e); }
});
export default router;
