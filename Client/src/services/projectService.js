import api from '../api/axios'
import { formatActivity } from '../lib/projects'
import { mockProject } from '../data/mockProject'

async function call(config) {
  try { return (await api(config)).data }
  catch (e) { throw new Error(e.response?.data?.message ?? 'Could not reach the server.') }
}

// API documents -> the shape the project pages use
export async function getProject(id) {
  const { project, brief } = await call({ url: `/projects/${id}` })
  const items = brief?.items ?? []
  const texts = (category) => items.filter((i) => i.category === category).map((i) => i.text)
  const when = formatActivity(project.lastActivityAt ?? project.updatedAt)
  return {
    ...mockProject, // fields your schema doesn't store yet
    id: project._id,
    title: project.title,
    request: project.rawRequest,
    status: project.status,
    version: brief?.version ?? project.currentVersion,
    receivedAt: formatActivity(project.createdAt),
    updatedAt: when,
    summary: { confirmed: texts('confirmed'), unclear: texts('ambiguous'), missing: texts('missing') },
    questions: items.map((i) => i.question).filter(Boolean),
    overview: '', mustHaves: [], niceToHaves: [],
    risk: { count: items.filter((i) => i.risk?.level).length, text: items.find((i) => i.risk?.reason)?.risk.reason ?? 'No risks analysed yet.', suggestion: 'Clarify open questions before approval.' },
  }
}

export const sendBrief = (id) => call({ url: `/projects/${id}/brief/send`, method: 'post' })
export const submitReview = (id, decision) => call({ url: `/projects/${id}/review`, method: 'put', data: { answers: [], decision } })
