import { Router } from "express";
import Plan from "../models/Plan.js";
import { protect, allowRoles } from "../middleware/auth.js";
const router = Router();
router.get("/", async (_req, res, next) => { try { res.json(await Plan.find({ active: true }).sort({ price: 1 })); } catch(e) { next(e); } });
router.post("/", protect, allowRoles("admin"), async (req, res, next) => {
  try { const plan = await Plan.create(req.body); res.status(201).json(plan); } catch(e) { next(e); }
});
router.put("/:id", protect, allowRoles("admin"), async (req, res, next) => {
  try { const plan = await Plan.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }); if (!plan) return res.status(404).json({message:"Plan not found"}); res.json(plan); } catch(e) { next(e); }
});
router.delete("/:id", protect, allowRoles("admin"), async (req, res, next) => {
  try { const plan = await Plan.findByIdAndUpdate(req.params.id, { active: false }, { new: true }); if (!plan) return res.status(404).json({message:"Plan not found"}); res.json({message:"Plan archived"}); } catch(e) { next(e); }
});
export default router;
