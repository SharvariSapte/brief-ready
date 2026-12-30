import { Sparkles, TriangleAlert } from 'lucide-react'
import Card from '../shared/Card'
import SummaryStats from '../shared/SummaryStats'

export default function AiReview({ request, summary, riskCount }) {
  return (
    <Card className="overflow-hidden !p-0">
      <div className="flex flex-wrap justify-between gap-4 bg-lilac/70 p-6">
        <div className="max-w-xl">
          <h2 className="flex items-center gap-4 text-xl font-bold"><Sparkles className="size-6 text-brand" />AI Brief Review</h2>
          <blockquote className="mt-3 border-l-3 border-brand pl-6 text-lg leading-relaxed">“{request}”</blockquote>
        </div>
        <a href="#scope-risk" className="h-fit rounded-xl bg-lilac px-5 py-3 text-center font-semibold text-brand"><span className="flex gap-3"><TriangleAlert className="size-5 text-orange-500" />{riskCount} Risks Detected</span><span className="text-sm">View details</span></a>
      </div>
      <div className="p-4"><SummaryStats summary={summary} /></div>
    </Card>
  )
}
