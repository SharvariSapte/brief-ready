import crypto from "node:crypto";
import { analyze } from "../services/llm.service.js";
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

// First analysis, regeneration of a draft, or a new version from the client's feedback
// Must/nice-to-haves come only from the client, never from the AI
const lists = (review) => ({ mustHaves: review?.mustHaves ?? [], niceToHaves: review?.niceToHaves ?? [] });
const same = (a = [], b = []) => JSON.stringify([...a]) === JSON.stringify([...b]);

export async function analyzeProject(req, res) {
  const project = await findMine(req.params.id, req.user);
  if (["client_review", "approved"].includes(project.status)) throw fail(409, "Brief is locked");
  const old = await currentBrief(project);
  const sent = await Brief.findOne({ project: project._id, sentAt: { $ne: null } }).sort({ version: -1 });
  const review = sent && (await Review.findOne({ brief: sent._id }).lean());
  const { overview, mustHaves, niceToHaves, ...result } = await analyze({
    request: project.rawRequest,
    ...(old && { previousItems: old.toObject().items, clientAnswers: review?.answers, ...lists(review) }),
  });
  Object.assign(result, lists(review));
  let brief = old;
  if (old && !old.sentAt) brief.set(result);
  else brief = new Brief({ ...result, project: project._id, version: old ? old.version + 1 : project.currentVersion });
  await brief.save();
  project.set({ overview, currentVersion: brief.version });
  await project.save();
  res.json({ brief });
}

export async function listVersions(req, res) {
  const project = await findMine(req.params.id, req.user);
  const filter = { project: project._id, ...(req.user.role === "client" && { sentAt: { $ne: null } }) };
  const versions = await Brief.find(filter).sort({ version: 1 }).select("version items sentAt -_id").lean();
  if (req.user.role === "client") versions.forEach((v) => v.items.forEach((i) => delete i.risk));
  res.json({ versions });
}

export async function getProject(req, res) {
  const project = await findMine(req.params.id, req.user);
  const isClient = req.user.role === "client";

  // Clients see only versions that were sent to them
  const filter = { project: project._id, ...(isClient && { sentAt: { $ne: null } }) };
  const brief = await Brief.findOne(filter).sort({ version: -1 }).lean();
  if (isClient && brief) { delete brief.risks; brief.items.forEach((i) => delete i.risk); }

  let review = brief && (await Review.findOne({ brief: brief._id }).lean());
  // An unsent revision has no review yet: show the provider the feedback it answers
  if (brief && !brief.sentAt) {
    const sent = await Brief.findOne({ project: project._id, sentAt: { $ne: null } }).sort({ version: -1 });
    review = sent && (await Review.findOne({ brief: sent._id }).lean());
  }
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
    const { risks } = brief.toObject();
    const review = await Review.findOne({ brief: brief._id }).lean();
    brief = await Brief.create({ project: project._id, version: brief.version + 1, items, risks, ...lists(review) });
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

  // Carry the client's earlier answers into the new version
  const prev = await Brief.findOne({ project: project._id, sentAt: { $ne: null } }).sort({ version: -1 });
  const old = prev && (await Review.findOne({ brief: prev._id }).lean());
  const answers = (old?.answers ?? []).flatMap(({ intentText, ...a }) => {
    const item = brief.items.find((i) => i.key === a.itemKey);
    if (!item) return [];
    const labels = item.options.map((o) => o.label);
    return [{ ...a, selectedOptions: (a.selectedOptions ?? []).filter((o) => labels.includes(o)) }];
  });
  const final = req.body?.final === true;
  if (final && (!old || !canApprove(brief, { answers }))) throw fail(422, "Required items are still unanswered");
  if (old) await Review.create({ brief: brief._id, client: project.client._id ?? project.client, answers, ...lists(old) });
  brief.final = final;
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

export async function saveReview(req, res) {
  const project = await findMine(req.params.id, req.user);
  if (project.status !== "client_review") throw fail(409, "Brief is not open for review");
  const brief = await currentBrief(project);
  const { answers, mustHaves = [], niceToHaves = [], decision = "pending" } = req.body ?? {};
  checkAnswers(brief, answers);

  const review =
    (await Review.findOne({ brief: brief._id })) ??
    new Review({ brief: brief._id, client: req.user.id });
  if (review.decision !== "pending") throw fail(409, "Review already submitted");
  review.set({ answers, mustHaves, niceToHaves, decision });
  await review.validate();

  if (decision === "approved" && !canApprove(brief, review))
    throw fail(422, "Answer all mandatory items; corrections need 'changes_requested'");

  if (decision === "approved" && !(same(mustHaves, brief.mustHaves) && same(niceToHaves, brief.niceToHaves)))
    throw fail(422, "You changed must-haves or nice-to-haves: use 'Request changes'");
  if (decision === "approved" && !brief.final) throw fail(422, "This brief was not sent for final approval");
  await review.save();
  if (decision !== "pending") {
    project.status = decision;
    await project.save();
  }
  res.json({ review });
}
