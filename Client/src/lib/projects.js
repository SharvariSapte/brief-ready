import api from "../api/axios";
// The only file that knows your backend's field names and routes.

export const STATUS = {
  draft: { label: "Draft", clientLabel: "In progress", style: "bg-gray-100 text-gray-600", dot: "bg-gray-400" },
  client_review: { label: "Client review", clientLabel: "Waiting on you", style: "bg-violet-100 text-violet-800", dot: "bg-violet-500" },
  changes_requested: { label: "Changes requested", style: "bg-amber-100 text-amber-800", dot: "bg-amber-500" },
  approved: { label: "Approved", style: "bg-emerald-100 text-emerald-800", dot: "bg-emerald-500" },
};

// Database document -> shape used by the UI
export const toProject = (doc) => ({
  id: doc._id,
  title: doc.title,
  clientName: doc.client?.name ?? "Not joined yet",
  providerName: doc.provider?.name ?? "Unknown",
  status: doc.status,
  lastActivityAt: doc.lastActivityAt ?? doc.updatedAt,
});

async function call(config) {
  try {
    return (await api(config)).data;
  } catch (e) {
    throw new Error(e.response?.data?.message ?? "Request failed. Is the server running?");
  }
}

export const fetchProjects = async () => (await call({ url: "/projects" })).projects.map(toProject);
export const createProject = (data) => call({ url: "/projects", method: "post", data });
export const joinProject = (token) => call({ url: "/projects/join", method: "post", data: { token } });

export function formatActivity(date) {
  if (!date) return "—";
  const then = new Date(date);
  const mins = Math.floor((Date.now() - then) / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins} min ago`;
  const days = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(then).setHours(0, 0, 0, 0)) / 86400000);
  if (days === 0) return `${Math.floor(mins / 60)} hr ago`;
  if (days === 1) return "Yesterday";
  return then.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}
