import { ChevronRight, Folder } from "lucide-react";
import { Link } from "react-router-dom";
import { formatActivity } from "../../lib/projects";
import StatusBadge from "./StatusBadge";

function RowAction({ project, isClient }) {
  const to = `/projects/${project.id}`;
  if (!isClient)
    return <Link to={to} aria-label={`Open ${project.title}`}><ChevronRight size={18} /></Link>;
  const text = { client_review: "Review brief", approved: "View brief" }[project.status];
  return text ? <Link to={to} className="text-sm font-semibold text-violet-800 hover:underline">{text}</Link> : <span>—</span>;
}

export default function ProjectTable({ projects, total, isClient, loading, error }) {
  const message = loading ? "Loading projects..." : error || (!projects.length &&
    (total ? "No projects match. Try another search or filter."
      : isClient ? "No projects yet. Join one with an invite link." : "No projects yet. Create your first one."));

  return (
    <section className="overflow-x-auto rounded-xl border border-violet-100 bg-white/60">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="text-gray-600">
          <tr>
            {["Project", isClient ? "With" : "Client", "Last activity", "Status", ""].map((h, i) => (
              <th key={i} className="px-4 py-3 font-medium">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {message ? (
            <tr className="border-t border-violet-100">
              <td colSpan={5} className="px-4 py-10 text-center text-gray-500">{message}</td>
            </tr>
          ) : (
            projects.map((p) => (
              <tr key={p.id} className="border-t border-violet-100 hover:bg-violet-50">
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3 font-semibold">
                    <span className="grid size-9 place-items-center rounded-lg bg-violet-100 text-violet-700">
                      <Folder size={18} />
                    </span>
                    <Link to={`/projects/${p.id}`} className="hover:underline">{p.title}</Link>
                  </div>
                </td>
                <td className="px-4">{isClient ? `with ${p.providerName}` : p.clientName}</td>
                <td className="px-4">{formatActivity(p.lastActivityAt)}</td>
                <td className="px-4"><StatusBadge status={p.status} forClient={isClient} /></td>
                <td className="px-4 text-right"><RowAction project={p} isClient={isClient} /></td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      {!message && (
        <p className="border-t border-violet-100 px-4 py-3 text-sm text-gray-500">
          Showing {projects.length} of {total} projects
        </p>
      )}
    </section>
  );
}
