import { useCallback, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../api/axios'
import PageShell from '../components/shared/PageShell'
import Card from '../components/shared/Card'
import SummaryStats from '../components/shared/SummaryStats'
import TagGroup from '../components/shared/TagGroup'
import Button from '../components/shared/Button'
import VersionHistory from '../components/shared/VersionHistory'
import { useAuth } from '../context/AuthContext'

const input = 'mt-2 w-full rounded-lg border border-lilac bg-white p-2'

export default function ProjectPage() {
  const { id } = useParams()
  const isClient = useAuth().user.role === 'client'
  const [data, setData] = useState(null)
  const [items, setItems] = useState([])
  const [answers, setAnswers] = useState({})
  const [tags, setTags] = useState({ mustHaves: [], niceToHaves: [] })
  const [tab, setTab] = useState(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const load = useCallback(async () => {
    const { data } = await api.get(`/projects/${id}`)
    setData(data)
    setItems(data.brief?.items ?? [])
    const source = data.review?.decision ? data.review : data.brief
    setTags({ mustHaves: source?.mustHaves ?? [], niceToHaves: source?.niceToHaves ?? [] })
    setAnswers(Object.fromEntries((data.review?.answers ?? []).map((a) => [a.itemKey, a])))
  }, [id])

  const run = async (action) => {
    setBusy(true); setError('')
    try { await action?.(); await load() }
    catch (e) { setError(e.response?.data?.message ?? 'Could not reach the server.') }
    setBusy(false)
  }
  useEffect(() => { run() }, [load])

  if (!data) return <p className="p-10">{error || 'Loading project…'}</p>
  const { project, brief, review } = data
  const locked = ['client_review', 'approved'].includes(project.status)
  const open = isClient && project.status === 'client_review'
  const edit = (key, change) => setItems((list) => list.map((i) => (i.key === key ? { ...i, ...change } : i)))
  const answer = (itemKey, change) => setAnswers((a) => ({ ...a, [itemKey]: { ...a[itemKey], itemKey, ...change } }))
  const save = () => api.put(`/projects/${id}/brief`, { items: items.map((i) => ({ ...i, options: i.options.filter((o) => o.label.trim()) })) })
  const submit = (decision) => run(() => api.put(`/projects/${id}/review`, { decision, answers: Object.values(answers), ...tags }))

  const isDone = (i) => {
    const a = answers[i.key]
    return i.category === 'confirmed' || Boolean(a?.selectedOptions?.length || a?.answerText?.trim())
  }
  const setOptions = (i, options) => edit(i.key, { options })

const left = items.filter((i) => i.mandatory && !isDone(i)).length
const corrections = Object.values(answers).filter((a) => a.intentText?.trim()).length
const tagsChanged = ['mustHaves', 'niceToHaves'].some((k) => JSON.stringify(tags[k]) !== JSON.stringify(brief?.[k] ?? []))
const hasChanges = corrections > 0 || tagsChanged
const needsRevision = !isClient && project.status === 'changes_requested' && Boolean(brief?.sentAt)

const replies = review?.answers?.filter((a) => a.selectedOptions?.length || a.answerText?.trim()).length ?? 0
const fixes = review?.answers?.filter((a) => a.intentText?.trim()).length ?? 0
const added = ['mustHaves', 'niceToHaves'].flatMap((k) => (review?.[k] ?? []).filter((t) => !brief?.[k]?.includes(t))).length

const myTurn = isClient ? open : !locked
const message = project.status === 'approved' ? 'This brief is approved.'
  : !myTurn ? `Waiting for ${isClient ? 'your provider' : 'the client'}.`
  : isClient ? (brief?.final ? 'Your turn: approve the final brief, or use “What I meant” to correct something.' : `Your turn: answer and submit changes (${left} required item(s) left).`)
  : needsRevision ? `Your turn: the client sent ${replies} answer(s), ${fixes} correction(s) and ${added} new must or nice to have(s).`
  : 'Your turn: check the brief and send it.'

const analyse = () => run(() => api.post(`/projects/${id}/analyze`))
const send = (final) => run(async () => { await save(); await api.post(`/projects/${id}/brief/send`, { final }) })

const actions = isClient ? open && (brief?.final
  ? (hasChanges
    ? <Button disabled={busy} onClick={() => submit('changes_requested')}>Submit changes</Button>
    : <Button disabled={busy} onClick={() => submit('approved')}>Approve brief</Button>)
  : <>
    <Button variant="outline" disabled={busy} onClick={() => submit('pending')}>Save draft</Button>
    <Button disabled={busy} onClick={() => submit('changes_requested')}>Submit changes</Button>
  </>
) : !locked && brief && <>
  <Button variant="outline" disabled={busy} onClick={analyse}>{busy ? 'Working…' : needsRevision ? 'Recheck with AI' : 'Regenerate with AI'}</Button>
  <Button variant="outline" disabled={busy} onClick={() => run(save)}>Save edits</Button>
  <Button variant="outline" disabled={busy} onClick={() => send(false)}>Send for review</Button>
  {review && <Button disabled={busy || left > 0 || (needsRevision && fixes > 0)} onClick={() => send(true)}>Send for final approval</Button>}
</>
  return (
    <PageShell title={project.title} subtitle={project.status.replace('_', ' ')} error={error}
      steps={['Draft', 'Client review', 'Approved']} current={project.status === 'approved' ? 3 : project.status === 'client_review' ? 1 : 0}

      updatedAt={new Date(project.lastActivityAt).toLocaleString()} actions={actions}
      
      aside={
      <div className="space-y-4">
        {!isClient && <Card><h2 className="font-bold">Scope risks</h2>
          {brief?.risks?.map((r, n) => <p key={n} className="mt-3"><b className="capitalize">{r.level}:</b> {r.reason}</p>) ?? <p>Not analysed yet.</p>}
        </Card>}
        {brief && <VersionHistory id={id} latest={brief.version} />}
      </div>}>
      {brief && (
      <div role="status" className={`rounded-2xl p-4 font-semibold ${myTurn ? 'border-2 border-brand bg-lilac' : 'border border-lilac bg-white'}`}>
       {message}
      </div>
      )}
      <Card className='ring-violet-400 ring-1'>
        <details>
          <summary className="cursor-pointer text-xl font-bold">Original request</summary>
          <p className="mt-2 max-h-96 overflow-y-auto whitespace-pre-wrap break-words">{project.rawRequest}</p>
        </details>
      </Card>
    {!brief && (
  <Card>
    <div className="py-6 text-center">
      <h2 className="text-xl font-bold">{isClient ? 'Your brief is being prepared' : 'No analysis yet'}</h2>
      <p className="mt-2 mb-4">
        {isClient
          ? 'You can review it here once your provider sends it.'
          : 'Analyse the request to find what is confirmed, ambiguous and missing.'}
      </p>
      {!isClient && (
        <Button disabled={busy} onClick={() => run(() => api.post(`/projects/${id}/analyze`))}>
          {busy ? 'Analysing… this can take a minute' : 'Analyse request'}
        </Button>
      )}
    </div>
  </Card>
)}
      {brief && (
  <section className="overflow-hidden rounded-2xl bg-white">
    <header className="flex items-center justify-between bg-lilac px-5 py-3">
      <h2 className="text-xl font-bold">{project.status === 'approved' ? 'Final brief' : 'Current Project brief'}</h2>
      <span className="text-sm">Version {brief.version}</span>
    </header>
    <div className="p-5">
      <ul className="list-disc space-y-2 pl-5 text-lg">
        {(project.overview ?? '').split(/\n|(?<=[.!?])\s+/).map((line) => line.replace(/^[-•*]\s*/, '').trim()).filter(Boolean)
          .map((line, n) => <li key={n}>{line}</li>)}
      </ul>
      <div className="mt-4 grid gap-4 border-t border-lilac pt-4 sm:grid-cols-2">
        {[['mustHaves', 'Must have'], ['niceToHaves', 'Nice to have']].map(([key, label]) => open
          ? <TagGroup key={key} title={label} items={tags[key]} onChange={(list) => setTags((t) => ({ ...t, [key]: list }))} />
          : <div key={key}><b>{label}</b>
              {tags[key].length
                ? <ul className="list-disc pl-5">{tags[key].map((tag, n) => <li key={n}>{tag}</li>)}</ul>
                : <p>None from the client yet.</p>}
            </div>)}
      </div>
    </div>
  </section>
)}
      {brief && <Card><h2 className="mb-3 text-xl font-bold">Brief Summary</h2><SummaryStats items={items} isDone={isDone} active={tab} onSelect={setTab} /></Card>}
      {items.filter((i) => i.category === tab).map((i) => {
        const a = answers[i.key] ?? {}
        return (
          <div key={i.key} className={isDone(i) ? '' : 'rounded-2xl border-l-8 border-amber-500 bg-amber-100 p-1'}>
            <Card>
            <p className={`float-right text-sm font-semibold ${isDone(i) ? 'text-emerald-700' : 'text-amber-700'}`}>{isDone(i) ? (i.category === 'confirmed' ? 'Done' : 'Answered') : 'Not done'}</p>
            <p className="text-sm capitalize">{i.category}{i.ambiguityType && `, ${i.ambiguityType}`}{i.mandatory && i.category !== 'confirmed' && ' (answer required)'}</p>
            {isClient || locked ? <p className="font-semibold">{i.text}</p> : <textarea aria-label="Requirement" className={input} value={i.text} onChange={(e) => edit(i.key, { text: e.target.value })} />}
            {i.sourceText && <p className="text-sm">From the request: “{i.sourceText}”</p>}
            {!isClient && !locked ? <>
              {i.category !== 'confirmed' && <>
                <input aria-label="Question" placeholder="Question for the client" className={input} value={i.question ?? ''} onChange={(e) => edit(i.key, { question: e.target.value })} />
                {i.options.map((o, n) => (
                  <div key={n} className="mt-2 flex items-center gap-2">
                    <span aria-hidden className="size-3.5 shrink-0 rounded-full border border-brand" />
                    <input aria-label={`Option ${n + 1}`} className="w-full rounded-lg border border-lilac bg-white p-2" value={o.label}
                      onChange={(e) => setOptions(i, i.options.map((x, m) => (m === n ? { ...x, label: e.target.value } : x)))} />
                    <button type="button" className="text-sm text-red-700" onClick={() => setOptions(i, i.options.filter((_, m) => m !== n))}>Remove</button>
                  </div>
                ))}
                <button type="button" className="mt-2 mr-4 rounded-full border border-lilac px-4 py-1.5 text-sm" onClick={() => setOptions(i, [...i.options, { label: '' }])}>+ Add option</button>
                <label className="mt-2 mr-4 inline-block"><input type="checkbox" checked={i.mandatory} onChange={(e) => edit(i.key, { mandatory: e.target.checked })} /> Required</label>
              </>}
              <button className="mt-2 text-red-700" onClick={() => setItems(items.filter((x) => x.key !== i.key))}>Remove</button>
            </> : i.question && <p className="mt-2">{i.question}</p>}
            {isClient && i.options.map((o) => <label key={o.label} className="mt-1 block"><input type="radio" name={i.key} disabled={!open || brief.final} checked={a.selectedOptions?.[0] === o.label} onChange={() => answer(i.key, { selectedOptions: [o.label] })} /> {o.label}</label>)}
            {open && i.category !== 'confirmed' && <input aria-label="Your answer" placeholder="Your answer" disabled={brief.final} className={input} value={a.answerText ?? ''} onChange={(e) => answer(i.key, { answerText: e.target.value })} />}
            {open && <input aria-label="What I meant was" placeholder="What I meant was… (request changes to apply)" className={input} value={a.intentText ?? ''} onChange={(e) => answer(i.key, { intentText: e.target.value })} />}
            {!isClient && review && a.itemKey && <p className="mt-2 rounded-lg border-l-4 border-brand bg-lilac p-3 font-semibold">Client: {[...(a.selectedOptions ?? []), a.answerText, a.intentText].filter(Boolean).join('. ')}</p>}
          </Card>
          </div>
        )
      })}
      {brief && !isClient && !locked && (
        <Button variant="outline" onClick={() => {
          const category = tab === 'ambiguous' ? 'ambiguous' : 'missing'
          setTab(category)
          setItems((list) => [...list, {
            key: `custom-${Date.now()}`,
            category,
            text: 'New question topic',
            question: '',
            options: [],
            mandatory: true,
          }])
        }}>
          + Add question
        </Button>
      )}
    </PageShell>
  )
}
