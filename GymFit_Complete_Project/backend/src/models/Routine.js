import mongoose from "mongoose";
const routineSchema = new mongoose.Schema({
  member: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  trainer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true },
  details: [{ exercise: String, sets: Number, reps: Number, notes: String }],
  assignedDate: { type: Date, default: Date.now }
}, { timestamps: true });
export default mongoose.model("Routine", routineSchema);
