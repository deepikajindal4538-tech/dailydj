import mongoose from "mongoose";

const activitySchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: false },
    title: { type: String, required: true, trim: true },
    url: { type: String, default: "" },
    category: {
      type: String,
      enum: ["work", "learning", "communication", "entertainment", "other"],
      default: "other",
    },
    source: { type: String, enum: ["manual", "extension"], default: "manual" },
    durationSeconds: { type: Number, required: true, min: 0 },
    startedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model("Activity", activitySchema);
