import { ArrowRight, Send } from 'lucide-react'
import { useProject } from '../hooks/useProject'
import PageShell from '../components/shared/PageShell'
import ScopeRisk from '../components/shared/ScopeRisk'
import Button from '../components/shared/Button'
import AiReview from '../components/provider/AiReview'
import EditableBrief from '../components/provider/EditableBrief'

export default function ProviderDashboard() {
  const { project, error, edit, send } = useProject()
  if (!project) return <p className="p-10">{error || 'Loading project…'}</p>
  return (
    <PageShell
      title={project.title}
      subtitle={`Project request received from client ${project.receivedAt}`}
      headerAction={<Button variant="soft" onClick={send}><Send className="size-5" />{project.status === 'client_review' ? 'Sent to Client' : 'Send to Client'}</Button>}
      steps={['Draft Created', 'Review Pending', 'Approved']}
      current={project.status === 'approved' ? 3 : 1}
      error={error}
      updatedAt={project.updatedAt}
      aside={<ScopeRisk risk={project.risk} />}
      actions={<>
        <Button onClick={send}>Send for Review<ArrowRight className="size-5" /></Button>
      </>}
    >
      <AiReview request={project.request} summary={project.summary} riskCount={project.risk.count} />
      <EditableBrief project={project} onChange={edit} />
    </PageShell>
  )
}
