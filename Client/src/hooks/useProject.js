import { useCallback, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getProject, sendBrief, submitReview } from '../services/projectService'

export function useProject() {
  const { id } = useParams()
  const [project, setProject] = useState(null)
  const [error, setError] = useState('')
  const load = useCallback(() => getProject(id).then(setProject), [id])
  useEffect(() => { setProject(null); setError(''); load().catch((e) => setError(e.message)) }, [load])
  const edit = (changes) => setProject((p) => ({ ...p, ...changes })) // local only for now
  const run = async (action) => {
    try { await action(); await load(); setError('') }
    catch (e) { setError(e.message) }
  }
  return { project, error, edit, send: () => run(() => sendBrief(id)), review: (decision) => run(() => submitReview(id, decision)) }
}
