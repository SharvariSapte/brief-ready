import mongoose from "mongoose";
const { Schema, model } = mongoose;
const ref = (name) => ({ type: Schema.Types.ObjectId, ref: name, required: true });

const projectSchema = new Schema({
  title: { type: String, required: true },
  overview: {
  type: String,
  default: ""
  },
  overview: {
  type: String,
  default: ""
},
  rawRequest: { type: String, required: true },   // pasted client request
  provider: ref("User"),
  client: { type: Schema.Types.ObjectId, ref: "User" }, // set when client joins
  clientEmail: { type: String, required: true, lowercase: true, trim: true },
  inviteTokenHash: { type: String, unique: true, sparse: true, select: false },
  inviteExpiresAt: Date,
  status: {
    type: String,
    enum: ["draft", "client_review", "changes_requested", "approved"],
    default: "draft",
  },
  lastActivityAt: { type: Date, default: Date.now },
  currentVersion: { type: Number, default: 1 },
}, { timestamps: true });

projectSchema.pre("save", function () { this.lastActivityAt = new Date(); });

export const Project = model("Project", projectSchema);
