import crypto from "node:crypto";
import { Project } from "../models/Project.js";
import User from "../models/User.js";
const hash = (t) => crypto.createHash("sha256").update(t).digest("hex");
export const fail = (status, message) => Object.assign(new Error(message), { status });

function newInvite() {
  const token = crypto.randomBytes(32).toString("hex");
  return {
    token,
    fields: {
      inviteTokenHash: hash(token),
      inviteExpiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
  };
}
const inviteLink = (token) => `${process.env.CLIENT_URL}/join/${token}`;

// Returns the project only if this user belongs to it
export async function findMine(projectId, user) {
  const project = await Project.findOne({ _id: projectId, [user.role]: user.id });
  if (!project) throw fail(404, "Project not found");
  return project;
}

export async function createProject(req, res) {
  const { title, rawRequest, clientEmail } = req.body ?? {};
  if (![title, rawRequest, clientEmail].every((v) => typeof v === "string" && v.trim()))
    throw fail(400, "title, rawRequest and clientEmail are required");

  const { token, fields } = newInvite();
  const project = await Project.create({
    title, rawRequest, clientEmail, provider: req.user.id, ...fields,
  });
  const { inviteTokenHash, ...safe } = project.toObject();
  res.status(201).json({ project: safe, inviteLink: inviteLink(token) });
}

// Lost or expired link: issue a new one
export async function regenerateInvite(req, res) {
  const project = await findMine(req.params.id, req.user);
  if (project.client) throw fail(409, "Client has already joined");
  const { token, fields } = newInvite();
  project.set(fields);
  await project.save();
  res.json({ inviteLink: inviteLink(token) });
}

export async function listProjects(req, res) {
  const projects = await Project.find({ [req.user.role]: req.user.id }).sort({ lastActivityAt: -1 })
    .populate("client provider", "name");
  res.json({ projects });
}

export async function joinProject(req, res) {
  const { token } = req.body ?? {};
  if (typeof token !== "string") throw fail(400, "token is required");
  const user = await User.findById(req.user.id);
  if (!user) throw fail(401, "User not found");

  // One atomic update: right token, not expired, right email, not yet used
  const project = await Project.findOneAndUpdate(
    {
      inviteTokenHash: hash(token),
      inviteExpiresAt: { $gt: new Date() },
      clientEmail: user.email,
      client: null,
    },
    { $set: { client: user._id, lastActivityAt: new Date() }, $unset: { inviteTokenHash: 1, inviteExpiresAt: 1 } },
    { new: true }
  );
  if (!project) throw fail(403, "Invite is invalid, expired, or not for this account");
  res.json({ projectId: project._id });
}
