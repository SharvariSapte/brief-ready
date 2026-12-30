import { useState } from "react";
import { createProject } from "../../lib/projects";
import PrimaryButton from "./PrimaryButton";

const field = "w-full rounded-lg border border-violet-200 px-3 py-2";

export default function NewProjectModal({ onClose, onCreated }) {
  const [form, setForm] = useState({ title: "", clientEmail: "", rawRequest: "" });
  const [link, setLink] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const bind = (key) => ({
    required: true, className: field, value: form[key],
    onChange: (e) => setForm((f) => ({ ...f, [key]: e.target.value })),
  });

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const { inviteLink } = await createProject(form);
      setLink(inviteLink);
      onCreated();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
      <form onSubmit={submit} role="dialog" aria-modal="true" aria-label="New project" className="w-full max-w-md space-y-3 rounded-2xl bg-white p-6">
        <h2 className="text-xl font-bold">{link ? "Send this invite to your client" : "New project"}</h2>
        {link ? (
          <>
            <input readOnly value={link} aria-label="Invite link" onFocus={(e) => e.target.select()} className={field} />
            <p className="text-sm text-gray-500">Copy it now. It expires in 7 days.</p>
          </>
        ) : (
          <>
            <input {...bind("title")} placeholder="Project title" aria-label="Project title" />
            <input {...bind("clientEmail")} type="email" placeholder="Client email" aria-label="Client email" />
            <textarea {...bind("rawRequest")} rows={4} placeholder="Paste the client's request" aria-label="Client request" />
          </>
        )}
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <div className="flex justify-end gap-3">
          <button type="button" onClick={onClose} className="px-4 font-medium">{link ? "Done" : "Cancel"}</button>
          {!link && <PrimaryButton type="submit" disabled={busy}>{busy ? "Creating..." : "Create project"}</PrimaryButton>}
        </div>
      </form>
    </div>
  );
}
