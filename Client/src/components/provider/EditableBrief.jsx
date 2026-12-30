import { Copy, SquarePen } from 'lucide-react'
import Card from '../shared/Card'
import TagGroup from '../shared/TagGroup'

export default function EditableBrief({ project, onChange }) {
  return (
    <Card>
      <div className="flex justify-between border-b border-lilac pb-3">
        <h2 className="flex items-center gap-4 text-xl font-bold"><SquarePen className="size-6 text-brand" />Your Editable Brief</h2>
        <span className="rounded-lg border border-lilac px-3 py-1 text-sm">Version {project.version}</span>
      </div>
      <label className="mt-4 block text-lg font-bold" htmlFor="overview">Project Overview</label>
      <textarea id="overview" rows={2} value={project.overview} onChange={(e) => onChange({ overview: e.target.value })} className="mt-1 w-full resize-y rounded-lg bg-transparent py-1" />
      <div className="grid gap-5 border-y border-lilac py-4 sm:grid-cols-2">
        <TagGroup title="Must Haves" items={project.mustHaves} onChange={(mustHaves) => onChange({ mustHaves })} />
        <TagGroup title="Nice to Haves" items={project.niceToHaves} onChange={(niceToHaves) => onChange({ niceToHaves })} />
      </div>
      <div className="mt-4 flex justify-between">
        <h3 className="text-lg font-bold">Key Clarifications Needed</h3>
        <button onClick={() => navigator.clipboard.writeText(project.questions.join('\n'))} className="flex items-center gap-2 rounded-lg border border-lilac px-3 py-1 text-sm"><Copy className="size-4" />Copy All</button>
      </div>
      <ul className="mt-2 space-y-2">
        {project.questions.map((q) => <li key={q} className="flex gap-3"><span className="grid size-5 shrink-0 place-items-center rounded-full bg-lilac text-sm font-bold text-brand">?</span>{q}</li>)}
      </ul>
      {project.clientNotes && <p className="mt-4 rounded-xl bg-mist p-4"><b>Client’s note:</b> {project.clientNotes}</p>}
    </Card>
  )
}
