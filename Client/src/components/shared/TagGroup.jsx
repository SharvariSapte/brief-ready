import { useState } from 'react'
import { Plus, Star, X } from 'lucide-react'

export default function TagGroup({ title, items, onChange }) {
  const [draft, setDraft] = useState(null)
  const add = () => {
    const v = draft?.trim()
    if (v && !items.includes(v)) onChange([...items, v])
    setDraft(null)
  }
  return (
    <div>
      <h3 className="flex items-center gap-3 font-bold"><Star className="size-5 text-brand" />{title}</h3>
      <div className="mt-3 flex flex-wrap gap-3">
        {items.map((t) => (
          <span key={t} className="group flex items-center gap-1 rounded-full bg-lilac px-4 py-1.5 text-sm">{t}
            <button aria-label={`Remove ${t}`} onClick={() => onChange(items.filter((x) => x !== t))} className="hidden group-focus-within:block group-hover:block"><X className="size-3.5" /></button>
          </span>
        ))}
        {draft === null
          ? <button onClick={() => setDraft('')} className="flex items-center gap-1 rounded-full border border-lilac px-4 py-1.5 text-sm"><Plus className="size-4" />Add</button>
          : <input autoFocus value={draft} onChange={(e) => setDraft(e.target.value)} onBlur={add} onKeyDown={(e) => e.key === 'Enter' && add()} className="w-40 rounded-full border border-brand px-4 py-1 text-sm" />}
      </div>
    </div>
  )
}
