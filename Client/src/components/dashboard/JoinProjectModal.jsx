import { useState } from "react";
import { joinProject } from "../../lib/projects";
import PrimaryButton from "./PrimaryButton";

export default function JoinProjectModal({ onClose, onJoined, initialCode = "" }) {
  const [code, setCode] = useState(initialCode);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await joinProject(code.trim().split("/").filter(Boolean).pop()); // link or token
      await onJoined();
      onClose();
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4" onKeyDown={(e) => e.key === "Escape" && onClose()}>
      <form onSubmit={submit} role="dialog" aria-modal="true" aria-labelledby="join-title" className="w-full max-w-sm space-y-4 rounded-2xl bg-white p-6">
        <h2 id="join-title" className="text-xl font-bold">Join project</h2>
        <input
          autoFocus
          required
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Invite link"
          aria-label="Invite link"
          className="w-full rounded-lg border border-violet-200 px-3 py-2"
        />
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <div className="flex justify-end gap-3">
          <button type="button" onClick={onClose} className="px-4 font-medium">Cancel</button>
          <PrimaryButton type="submit" disabled={busy}>{busy ? "Joining..." : "Join project"}</PrimaryButton>
        </div>
      </form>
    </div>
  );
}
