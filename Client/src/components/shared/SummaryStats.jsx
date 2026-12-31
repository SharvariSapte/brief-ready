import { Check, CircleHelp, Minus } from 'lucide-react'

const types = [
  ['confirmed', 'Confirmed', Check, 'bg-emerald-500'],
  ['ambiguous', 'Ambiguous', CircleHelp, 'bg-amber-400'],
  ['missing', 'Missing but suggested', Minus, 'bg-gray-400'],
]

export default function SummaryStats({ items, isDone, active, onSelect }) {
  return (
    <div className="grid gap-2 sm:grid-cols-3">
      {types.map(([key, label, Icon, color]) => {
        const list = items.filter((i) => i.category === key)
        const left = list.filter((i) => !isDone(i)).length
        return (
          <button key={key} type="button" aria-pressed={active === key} onClick={() => onSelect(active === key ? null : key)}
            className={`relative flex items-start gap-4 rounded-xl border-2 p-3 text-left ${left ? 'border-amber-500 bg-amber-50' : 'border-lilac'} ${active === key ? 'ring-1 ring-brand' : ''}`}>
           {key !== 'confirmed' && left > 0 && (
              <span
                aria-hidden="true"
                className="absolute -top-2 -right-2 flex size-9 bg-white ring-red-500 ring-2 rounded-full items-center justify-center text-4xl font-bold animate-bounce "
              >
                ❗
              </span>
            )}
           <span className={`grid size-8 shrink-0 place-items-center rounded-full text-white ${color}`}><Icon className="size-5" /></span>
            <span>
              <b className="block">{label} ({list.length})</b>
              {left
                ? <span className="mt-1 inline-block rounded-full bg-amber-500 px-3 py-0.5 text-sm font-bold text-black">{left} not done</span>
                : <span className="block text-sm text-emerald-700">All done</span>}
            </span>
          </button>
        )
      })}
    </div>
  )
}
