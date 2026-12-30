import crypto from "node:crypto";
import { canApprove } from "../models/index.js";
import { findMine, fail } from "./project.controller.js";
import { Brief } from "../models/Brief.js";
import { Review } from "../models/Review.js";
function cleanItems(items) {
  if (!Array.isArray(items) || !items.length || items.some((i) => !i || typeof i !== "object"))
    throw fail(400, "items must be a non-empty array");
  const out = items.map((i) => ({ ...i, key: i.key || crypto.randomUUID() }));
  if (new Set(out.map((i) => i.key)).size !== out.length) throw fail(400, "Duplicate item keys");
  return out;
}
const currentBrief = (p) => Brief.findOne({ project: p._id, version: p.currentVersion });

// Save the initial AI-generated brief (the LLM service will supply items)
export async function createBrief(req, res) {
  const project = await findMine(req.params.id, req.user);
  if (await currentBrief(project)) throw fail(409, "Brief already exists");
  const brief = await Brief.create({
    project: project._id, version: project.currentVersion, items: cleanItems(req.body?.items),
  });
  res.status(201).json({ brief });
}

export async function getProject(req, res) {
  const project = await findMine(req.params.id, req.user);
  const isClient = req.user.role === "client";

  // Clients see only versions that were sent to them
  const filter = { project: project._id, ...(isClient && { sentAt: { $ne: null } }) };
  const brief = await Brief.findOne(filter).sort({ version: -1 }).lean();
  if (isClient) brief?.items.forEach((i) => delete i.risk);

  const review = brief && (await Review.findOne({ brief: brief._id }).lean());
  res.json({ project, brief, review });
}

export async function updateItems(req, res) {
  const project = await findMine(req.params.id, req.user);
  if (["client_review", "approved"].includes(project.status))
    throw fail(409, `Cannot edit while status is ${project.status}`);

  let brief = await currentBrief(project);
  if (!brief) throw fail(404, "No brief yet");
  const items = cleanItems(req.body?.items);

  if (brief.sentAt) {
    // Sent versions are frozen: edits go into the next version
    brief = await Brief.create({ project: project._id, version: brief.version + 1, items });
    project.currentVersion = brief.version;
    await project.save();
  } else {
    brief.items = items;
    await brief.save();
  }
  res.json({ brief });
}

export async function sendBrief(req, res) {
  const project = await findMine(req.params.id, req.user);
  if (!project.client) throw fail(409, "Client has not joined yet");
  const brief = await currentBrief(project);
  if (!brief || brief.sentAt) throw fail(409, "No unsent brief to send");

  brief.sentAt = new Date();
  await brief.save();
  project.status = "client_review";
  await project.save();
  res.json({ brief });
}

function checkAnswers(brief, answers) {
  if (!Array.isArray(answers)) throw fail(400, "answers must be an array");
  const items = new Map(brief.items.map((i) => [i.key, i]));
  const seen = new Set();
  for (const a of answers) {
    const item = items.get(a?.itemKey);
    if (!item || seen.has(a.itemKey)) throw fail(400, "Unknown or repeated itemKey");
    seen.add(a.itemKey);
    const labels = item.options.map((o) => o.label);
    const picked = a.selectedOptions ?? [];
    if (!Array.isArray(picked) || !picked.every((o) => labels.includes(o)))
      throw fail(400, "Invalid option selected");
    if (a.declined && item.mandatory) throw fail(400, "Mandatory items cannot be declined");
  }
}

// decision: "pending" saves a draft; the other two submit it
export async function saveReview(req, res) {
  const project = await findMine(req.params.id, req.user);
  if (project.status !== "client_review") throw fail(409, "Brief is not open for review");
  const brief = await currentBrief(project);
  const { answers, decision = "pending" } = req.body ?? {};
  checkAnswers(brief, answers);

  const review =
    (await Review.findOne({ brief: brief._id })) ??
    new Review({ brief: brief._id, client: req.user.id });
  if (review.decision !== "pending") throw fail(409, "Review already submitted");
  review.set({ answers, decision });
  await review.validate();

  if (decision === "approved" && !canApprove(brief, review))
    throw fail(422, "Answer all mandatory items; corrections need 'changes_requested'");

  await review.save();
  if (decision !== "pending") {
    project.status = decision;
    await project.save();
  }
  res.json({ review });
}
