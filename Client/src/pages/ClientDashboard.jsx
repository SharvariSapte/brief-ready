import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { CircleCheck, Clock, Folder, Pencil, UserPlus } from "lucide-react";
import PageHeader from "../components/dashboard/PageHeader";
import JoinProjectModal from "../components/dashboard/JoinProjectModal";
import PrimaryButton from "../components/dashboard/PrimaryButton";
import ProjectTable from "../components/dashboard/ProjectTable";
import ProjectToolbar from "../components/dashboard/ProjectToolbar";
import StatCards from "../components/dashboard/StatCards";
import useProjects from "../hooks/useProjects";

const TABS = [
  { label: "All projects" },
  { label: "Waiting on me", statuses: ["client_review"] },
  { label: "In progress", statuses: ["draft", "changes_requested"] },
  { label: "Approved", statuses: ["approved"] },
];

export default function ClientDashboard() {
  const { projects, loading, error, reload } = useProjects();
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState(TABS[0]);
  const { token } = useParams(); // set on /join/:token
  const navigate = useNavigate();
  sessionStorage.removeItem("join");
  const [joining, setJoining] = useState(Boolean(token));

  const count = (status) => projects.filter((p) => p.status === status).length;
  const query = search.trim().toLowerCase();
  const visible = projects.filter(
    (p) => (!tab.statuses || tab.statuses.includes(p.status)) &&
      `${p.title} ${p.providerName}`.toLowerCase().includes(query)
  );

  return (
    <PageHeader
      action={<PrimaryButton icon={UserPlus} onClick={() => setJoining(true)}>Join project</PrimaryButton>}
    >
      <StatCards stats={[
        { label: "Total projects", value: projects.length, icon: Folder, color: "text-violet-400" },
        { label: "Waiting on you", value: count("client_review"), icon: Clock, color: "text-amber-500" },
        { label: "Approved", value: count("approved"), icon: CircleCheck, color: "text-emerald-500" },
      ]} />
      <ProjectToolbar search={search} onSearch={setSearch} tabs={TABS} activeTab={tab} onTab={setTab} />
      <ProjectTable projects={visible} total={projects.length} isClient loading={loading} error={error} />
      {joining && <JoinProjectModal initialCode={token} onClose={() => { setJoining(false); if (token) navigate("/client", { replace: true }); }} onJoined={reload} />}
    </PageHeader>
  );
}
