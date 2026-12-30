import { ShieldCheck } from 'lucide-react'
export default function ReviewChecklist({ items, checked, onToggle }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-lilac bg-white">
      <h2 className="flex items-center gap-4 bg-mist p-4 font-bold"><ShieldCheck className="size-6" />Review Checklist</h2>
      <div className="space-y-4 p-5">
        {items.map((item) => <label key={item} className="flex items-center gap-4"><input type="checkbox" checked={checked.includes(item)} onChange={() => onToggle(item)} className="size-5 accent-brand" />{item}</label>)}
      </div>
    </div>
  )
}
