import { Lightbulb, TriangleAlert } from 'lucide-react'
export default function ScopeRisk({ risk }) {
  return (
    <div id="scope-risk" className="rounded-2xl border border-orange-200 bg-orange-50 p-6">
      <h2 className="flex items-center gap-4 text-lg font-bold"><TriangleAlert className="size-7 text-orange-500" />Scope Risk</h2>
      <p className="mt-4 leading-relaxed">{risk.text}</p>
      <p className="mt-4 flex gap-3 border-t border-orange-200 pt-4 text-sm leading-relaxed"><Lightbulb className="size-6 shrink-0 text-amber-500" /><span><b>Suggested:</b> {risk.suggestion}</span></p>
    </div>
  )
}
