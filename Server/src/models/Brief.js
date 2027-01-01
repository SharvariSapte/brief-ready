import mongoose from "mongoose";
const { Schema, model } = mongoose;
const ref = (name) => ({ type: Schema.Types.ObjectId, ref: name, required: true });

const option = new Schema({
  label: { type: String, required: true },
  imageKey: String,
}, { _id: false });

const item = new Schema({
  key: { type: String, required: true },          
  text: { type: String, required: true },
  category: { type: String, enum: ["confirmed", "ambiguous", "missing"], required: true },
  ambiguityType: {
    type: String,
    enum: ["functional", "subjective", "quantitative", "scope", "constraint", "temporal", "technical", "other"],
  },
  strategy: { type: String, enum: ["visual", "alternatives", "question"] },
  question: String,
  options: [option],
  mandatory: { type: Boolean, default: true },
  source: { type: String, enum: ["ai", "provider", "client"], default: "ai" },
  risk: {                                         // Scope Risk Analyzer (provider only)
    level: { type: String, enum: ["low", "medium", "high"] },
    reason: String,
  },
  sourceText: {
    type: String,
    default: null
  }
}, { _id: false });

const briefSchema = new Schema({
  project: ref("Project"),
  version: { type: Number, required: true },
  items: [item],
  mustHaves: [{
  type: String
}],
niceToHaves: [{
  type: String
}],
checklist: [{
  text: { type: String, required: true },
  completed: { type: Boolean, default: false }
}],
  risks: [{ _id: false, level: String, reason: String }],
  final: { type: Boolean, default: false },
  sentAt: Date,                                   // once set, do not edit this version
}, { timestamps: true });
briefSchema.index({ project: 1, version: 1 }, { unique: true });
export const Brief = model("Brief", briefSchema);