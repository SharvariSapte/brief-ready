import { ChevronDown, Lightbulb, MessageSquareText } from 'lucide-react'
import Card from '../shared/Card'
import TagGroup from '../shared/TagGroup'

export default function Corrections({ project, onChange }) {
  const addQuestion = (q) => onChange({ clientNotes: `${project.clientNotes}${project.clientNotes ? '\n' : ''}${q}\nAnswer: ` })
  return (
    <Card>
      <h2 className="flex items-center gap-4 text-xl font-bold"><MessageSquareText className="size-7 text-brand" />What I Meant Was...</h2>
      <label htmlFor="notes" className="mt-1 block">Add any corrections or additional context about your request.</label>
      <textarea id="notes" rows={2} value={project.clientNotes} onChange={(e) => onChange({ clientNotes: e.target.value })} placeholder="e.g. Actually, I meant a more minimal design..." className="mt-2 w-full rounded-xl border border-[#cfc5f3] bg-white p-4" />
      <div className="my-4 grid gap-5 sm:grid-cols-2">
        <TagGroup title="Must Haves" items={project.mustHaves} onChange={(mustHaves) => onChange({ mustHaves })} />
        <TagGroup title="Nice to Haves" items={project.niceToHaves} onChange={(niceToHaves) => onChange({ niceToHaves })} />
      </div>
      <div className="overflow-hidden rounded-xl border border-lilac text-sm">
        <p className="flex items-center gap-3 bg-mist px-4 py-2"><Lightbulb className="size-5 text-brand" /><span><b>Tip:</b> You can also select from the suggested questions below if something is unclear.</span></p>
        <details className="group px-4 py-2">
          <summary className="flex list-none items-center gap-3 font-semibold"><ChevronDown className="size-5 group-open:rotate-180" />Suggested Questions ({project.questions.length})</summary>
          {project.questions.map((q) => <button key={q} onClick={() => addQuestion(q)} className="mt-2 block w-full rounded-lg bg-mist px-3 py-2 text-left hover:bg-lilac">{q}</button>)}
        </details>
      </div>
    </Card>
  )
}
