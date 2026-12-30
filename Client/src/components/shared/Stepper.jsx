import { Check } from 'lucide-react'
// current = index of the active step; current === steps.length means all done
export default function Stepper({ steps, current }) {
  return (
    <ol className="mx-auto my-6 flex max-w-3xl">
      {steps.map((label, i) => (
        <li key={label} className="relative flex flex-1 flex-col items-center gap-2 text-center">
          {i > 0 && <span className={`absolute top-3.5 right-[calc(50%+1.75rem)] left-[calc(-50%+1.75rem)] h-0.5 ${i <= current ? 'bg-brand' : 'bg-gray-200'}`} />}
          <span className={`grid size-7 place-items-center rounded-full ${i < current ? 'bg-brand text-white' : i === current ? 'border-[0.4rem] border-brand bg-white' : 'border-2 border-gray-300'}`}>{i < current && <Check className="size-4" />}</span>
          <span className={i === current ? 'font-bold' : ''}>{label}</span>
        </li>
      ))}
    </ol>
  )
}
