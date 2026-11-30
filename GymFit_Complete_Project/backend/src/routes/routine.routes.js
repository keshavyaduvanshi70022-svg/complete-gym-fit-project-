import { Router } from "express";
import Routine from "../models/Routine.js";
import User from "../models/User.js";
import { protect, allowRoles } from "../middleware/auth.js";
const router = Router();
router.post("/", protect, allowRoles("trainer", "admin"), async (req, res, next) => {
  try {
    const member = await User.findById(req.body.memberId);
    if (!member || member.role !== "member") return res.status(404).json({message:"Member not found"});
    const routine = await Routine.create({ member: member._id, trainer: req.user._id, title: req.body.title, details: req.body.details || [] });
    res.status(201).json(routine);
  } catch(e) { next(e); }
});
router.get("/mine", protect, async (req, res, next) => {
  try {
    const filter = req.user.role === "member" ? { member: req.user._id } :
      req.user.role === "trainer" ? { trainer: req.user._id } : {};
    res.json(await Routine.find(filter).populate("member", "name email").populate("trainer", "name"));
  } catch(e) { next(e); }
});
export default router;
