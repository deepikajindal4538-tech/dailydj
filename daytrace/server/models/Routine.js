import mongoose from "mongoose";

const routineSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: false },
    name: { type: String, required: true, trim: true },
    schedule: { type: String, default: "09:00" },
    days: {
      type: [String],
      default: ["mon", "tue", "wed", "thu", "fri"],
    },
    targetMinutes: { type: Number, default: 30, min: 1 },
    completedToday: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("Routine", routineSchema);
