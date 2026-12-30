import { STATUS } from "../../lib/projects";

export default function StatusBadge({ status, forClient }) {
  const s = STATUS[status] ?? STATUS.draft;
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${s.style}`}>
      <span className={`size-2 rounded-full ${s.dot}`} />
      {(forClient && s.clientLabel) || s.label}
    </span>
  );
}
