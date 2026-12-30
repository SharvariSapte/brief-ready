import { Search } from "lucide-react";

export default function ProjectToolbar({ search, onSearch, tabs, activeTab, onTab }) {
  return (
    <div className="space-y-5">
      <label className="flex items-center gap-3 rounded-xl border border-violet-100 bg-white/60 px-4 py-3 focus-within:border-violet-500">
        <Search size={18} className="text-gray-500" />
        <input
          type="search"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search projects..."
          aria-label="Search projects"
          className="w-full bg-transparent outline-none"
        />
      </label>
      <div className="flex flex-wrap gap-3">
        {tabs.map((tab) => (
          <button
            key={tab.label}
            type="button"
            onClick={() => onTab(tab)}
            aria-pressed={activeTab.label === tab.label}
            className={`rounded-full border px-4 py-2 text-sm font-medium ${
              activeTab.label === tab.label ? "border-violet-800 bg-violet-800 text-white" : "border-violet-100 bg-white/60"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
}
