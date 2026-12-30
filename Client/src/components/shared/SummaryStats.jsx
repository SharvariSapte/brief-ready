import { Check, CircleHelp, Minus } from 'lucide-react'
const types = [
  ['confirmed', 'Confirmed', Check, 'bg-emerald-500'],
  ['unclear', 'Unclear', CircleHelp, 'bg-amber-400'],
  ['missing', 'Missing', Minus, 'bg-gray-400'],
]
export default function SummaryStats({ summary }) {
  return (
    <div className="grid divide-lilac sm:grid-cols-3 sm:divide-x">
      {types.map(([key, label, Icon, color]) => (
        <div key={key} className="flex gap-4 px-4 py-2">
          <span className={`grid size-8 shrink-0 place-items-center rounded-full text-white ${color}`}><Icon className="size-5" /></span>
          <div><h3 className="text-[1.05rem] font-bold">{label} ({summary[key].length})</h3><p className="mt-1 text-sm">{summary[key].join(', ')}</p></div>
        </div>
      ))}
    </div>
  )
}
