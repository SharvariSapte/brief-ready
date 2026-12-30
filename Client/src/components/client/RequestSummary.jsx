import Card from '../shared/Card'
import SummaryStats from '../shared/SummaryStats'

export default function RequestSummary({ request, summary }) {
  return (
    <>
      <Card>
        <h1 className="bg-lilac p-2 rounded-lg -m-2 flex items-center gap-4 text-lg font-bold">Project Request (Original)</h1>
        <blockquote className="mt-3 rounded-lg px-6 py-3 text-[1.15rem] font-semibold leading-relaxed">“{request}”</blockquote>
      </Card>
      <Card>
        <h2 className="mb-2 flex items-center gap-4 text-lg font-bold">AI Summary of the Brief</h2>
        <SummaryStats summary={summary} />
      </Card>
    </>
  )
}
