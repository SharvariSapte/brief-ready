import mongoose from "mongoose";
const { Schema, model } = mongoose;
const ref = (name) => ({ type: Schema.Types.ObjectId, ref: name, required: true });

const answer = new Schema({
  itemKey: { type: String, required: true },
  selectedOptions: [String],
  answerText: String,                             // reply to a direct question
  intentText: String,                             // "What I Meant Was..."
  priority: { type: String, enum: ["must", "nice"] },
  declined: { type: Boolean, default: false },
}, { _id: false });

const reviewSchema = new Schema({
  brief: ref("Brief"),
  client: ref("User"),
  answers: [answer],
  mustHaves: [String],
  niceToHaves: [String],
  decision: { type: String, enum: ["pending", "changes_requested", "approved"], default: "pending" },
}, { timestamps: true });
reviewSchema.index({ brief: 1, client: 1 }, { unique: true });
export const Review = model("Review", reviewSchema);
