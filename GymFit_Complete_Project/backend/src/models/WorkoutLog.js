import mongoose from "mongoose";
const workoutLogSchema = new mongoose.Schema({
  member: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  date: { type: Date, default: Date.now },
  activity: { type: String, required: true },
  durationMinutes: { type: Number, min: 0, default: 0 },
  notes: String,
  weightKg: { type: Number, min: 0 }
}, { timestamps: true });
export default mongoose.model("WorkoutLog", workoutLogSchema);
