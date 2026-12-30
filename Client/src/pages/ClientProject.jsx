import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { useProject } from '../hooks/useProject'
import PageShell from '../components/shared/PageShell'
import ScopeRisk from '../components/shared/ScopeRisk'
import Button from '../components/shared/Button'
import RequestSummary from '../components/client/RequestSummary'
import Corrections from '../components/client/Corrections'
import ReviewChecklist from '../components/client/ReviewChecklist'

export default function ClientDashboard() {
  const { project, error, edit, review } = useProject()
  const [checked, setChecked] = useState([])
  if (!project) return <p className="p-10">{error || 'Loading project…'}</p>
  const toggle = (item) => setChecked((c) => c.includes(item) ? c.filter((x) => x !== item) : [...c, item])
  const approved = project.status === 'approved'
  return (
    <PageShell
      title={project.title}
      subtitle="Review the brief and help us get on the same page."
      steps={['Brief Sent', 'Client Review', 'Finalized']}
      current={approved ? 3 : 1}
      error={error}
      updatedAt={project.updatedAt}
      aside={<><ScopeRisk risk={project.risk} /><ReviewChecklist items={project.checklist} checked={checked} onToggle={toggle} /></>}
      actions={<>
        <Button variant="outline" onClick={() => review('changes_requested')}>{project.status === 'changes_requested' ? 'Changes Requested' : 'Request Changes'}</Button>
        <Button onClick={() => review('approved')}>{approved ? 'Brief Approved' : 'Approve Brief'}<ArrowRight className="size-5" /></Button>
      </>}
    >
      <RequestSummary request={project.request} summary={project.summary} />
      <Corrections project={project} onChange={edit} />
    </PageShell>
  )
}
