import { useState } from "react";
import { Clock, Folder, Plus, Users } from "lucide-react";
import NewProjectModal from "../components/dashboard/NewProjectModal";
import PageHeader from "../components/dashboard/PageHeader";
import PrimaryButton from "../components/dashboard/PrimaryButton";
import ProjectTable from "../components/dashboard/ProjectTable";
import ProjectToolbar from "../components/dashboard/ProjectToolbar";
import StatCards from "../components/dashboard/StatCards";
import useProjects from "../hooks/useProjects";

const TABS = [
  { label: "All projects" },
  { label: "Drafts", statuses: ["draft"] },
  { label: "In review", statuses: ["client_review"] },
  { label: "Changes requested", statuses: ["changes_requested"] },
  { label: "Approved", statuses: ["approved"] },
];

export default function ProviderDashboard() {
  const [creating, setCreating] = useState(false);
  const { projects, loading, error, reload } = useProjects();
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState(TABS[0]);

  const count = (status) => projects.filter((p) => p.status === status).length;
  const query = search.trim().toLowerCase();
  const visible = projects.filter(
    (p) => (!tab.statuses || tab.statuses.includes(p.status)) &&
      `${p.title} ${p.clientName}`.toLowerCase().includes(query)
  );

  return (
    <PageHeader
      subtitle="Keep every brief moving, from first draft to approval."
      action={<PrimaryButton icon={Plus} onClick={() => setCreating(true)}>New project</PrimaryButton>}
    >
      <StatCards stats={[
        { label: "Total projects", value: projects.length, icon: Folder, color: "text-violet-400" },
        { label: "Need your review", value: count("changes_requested"), icon: Clock, color: "text-amber-500" },
        { label: "With clients", value: count("client_review"), icon: Users, color: "text-violet-500" },
      ]} />
      <ProjectToolbar search={search} onSearch={setSearch} tabs={TABS} activeTab={tab} onTab={setTab} />
      <ProjectTable projects={visible} total={projects.length} loading={loading} error={error} />
      {creating && <NewProjectModal onClose={() => setCreating(false)} onCreated={reload} />}
    </PageHeader>
  );
}
