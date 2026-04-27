import { useState } from "react";
import DashboardLayout from "./DashboardLayout";

const projects = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=200&q=80",
    name: "The Obsidian Suite",
    subtitle: "PROJECT ID: 2024-001",
    type: "Residential",
    status: "In Progress",
    statusColor: "text-[#b08b58] bg-[#b08b58]/10",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=200&q=80",
    name: "Vanguard HQ",
    subtitle: "PROJECT ID: 2024-002",
    type: "Commercial",
    status: "Completed",
    statusColor: "text-[#4a9e6b] bg-[#4a9e6b]/10",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1578898887932-dce23a595ad4?auto=format&fit=crop&w=200&q=80",
    name: "The Azure Retreat",
    subtitle: "PROJECT ID: 2024-003",
    type: "Hospitality",
    status: "Concept",
    statusColor: "text-[#6b8ec4] bg-[#6b8ec4]/10",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1617104551722-3b2d51366400?auto=format&fit=crop&w=200&q=80",
    name: "Ethereal Gallery",
    subtitle: "PROJECT ID: 2024-004",
    type: "Commercial",
    status: "Completed",
    statusColor: "text-[#4a9e6b] bg-[#4a9e6b]/10",
  },
];

const filters = ["All Projects", "Residential", "Commercial", "Hospitality"];

const ProjectsPage = () => {
  const [activeFilter, setActiveFilter] = useState("All Projects");
  const [search, setSearch] = useState("");

  const filtered = projects.filter((p) => {
    const matchFilter = activeFilter === "All Projects" || p.type === activeFilter;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  return (
    <DashboardLayout>
      {/* Top bar */}
      <div className="flex items-center justify-between border-b border-[#e5e2dc] bg-[#f4f3f0] px-8 py-4">
        <div>
          <span className="font-body text-[9px] tracking-[0.24em] uppercase text-[#b08b58]">
            CREATIVE PORTFOLIO
          </span>
          <h1 className="font-display text-[32px] italic text-[#1a1a18] leading-tight">
            Manage Projects
          </h1>
        </div>
        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="relative hidden sm:block">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-[#aaa]" width="12" height="12" viewBox="0 0 12 12" fill="none">
              <circle cx="5" cy="5" r="3.5" stroke="currentColor" strokeWidth="1.2" />
              <path d="M8 8l2.5 2.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects..."
              className="pl-8 pr-4 py-2 rounded-md border border-[#e0ddd8] bg-white font-body text-[10px] text-[#333] placeholder-[#bbb] focus:outline-none focus:border-[#b08b58] w-[180px]"
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-8 py-6">
        {/* Filters */}
        <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`font-body text-[9px] tracking-[0.14em] uppercase px-3 py-1.5 rounded-md transition-colors ${
                  activeFilter === f
                    ? "bg-[#1a1a18] text-white"
                    : "text-[#888] hover:text-[#333]"
                }`}
              >
                {f === "All Projects" ? `All Projects (${projects.length})` : f}
              </button>
            ))}
          </div>
          <button className="font-body text-[9px] tracking-[0.14em] uppercase text-[#888] hover:text-[#333] transition-colors">
            Filter by Status
          </button>
        </div>

        {/* Project list */}
        <div className="flex flex-col gap-3">
          {filtered.map((project) => (
            <div
              key={project.id}
              className="flex items-center gap-4 rounded-xl bg-white px-5 py-4 shadow-[0_2px_12px_rgba(0,0,0,0.05)] hover:shadow-[0_4px_20px_rgba(0,0,0,0.08)] transition-shadow"
            >
              {/* Thumbnail */}
              <div className="h-12 w-12 flex-shrink-0 overflow-hidden rounded-lg bg-[#e8e8e8]">
                <img src={project.image} alt={project.name} className="h-full w-full object-cover" />
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="font-display text-[15px] text-[#1a1a18] truncate">{project.name}</p>
                <p className="font-body text-[9px] tracking-[0.14em] uppercase text-[#aaa] mt-0.5">
                  {project.subtitle}
                </p>
              </div>

              {/* Type */}
              <span className="hidden sm:block font-body text-[9px] tracking-[0.14em] uppercase text-[#888] w-[90px]">
                {project.type}
              </span>

              {/* Status */}
              <span className={`font-body text-[9px] tracking-[0.14em] uppercase px-2.5 py-1 rounded-full ${project.statusColor}`}>
                {project.status}
              </span>

              {/* Actions */}
              <div className="flex items-center gap-3 ml-2">
                <button className="text-[#bbb] hover:text-[#555] transition-colors" aria-label="View">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <circle cx="7" cy="7" r="2.5" stroke="currentColor" strokeWidth="1.2" />
                    <path d="M1 7s2-4 6-4 6 4 6 4-2 4-6 4-6-4-6-4Z" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                </button>
                <button className="text-[#bbb] hover:text-[#555] transition-colors" aria-label="Edit">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M9.5 2.5l2 2L4 12H2v-2L9.5 2.5Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-8 flex items-center justify-between">
          <span className="font-body text-[9px] tracking-[0.14em] uppercase text-[#aaa]">
            Showing 1–{filtered.length} of {projects.length} masterpieces
          </span>
          <div className="flex items-center gap-2">
            <button className="h-7 w-7 rounded-full border border-[#e0ddd8] flex items-center justify-center text-[#aaa] hover:border-[#b08b58] hover:text-[#b08b58] transition-colors">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M6 2L3 5l3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button className="h-7 w-7 rounded-full bg-[#1a1a18] text-white font-body text-[10px]">1</button>
            <button className="h-7 w-7 rounded-full border border-[#e0ddd8] font-body text-[10px] text-[#888] hover:border-[#b08b58] transition-colors">2</button>
            <button className="h-7 w-7 rounded-full border border-[#e0ddd8] flex items-center justify-center text-[#aaa] hover:border-[#b08b58] hover:text-[#b08b58] transition-colors">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M4 2l3 3-3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#e5e2dc] px-8 py-4 flex items-center justify-between bg-[#f4f3f0]">
        <button className="flex items-center gap-2 rounded-md bg-[#1a1a18] px-4 py-2 font-body text-[9px] tracking-[0.18em] uppercase text-white hover:bg-black transition-colors">
          <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
            <path d="M5.5 1v9M1 5.5h9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
          New Project
        </button>
        <div className="flex flex-wrap gap-4">
          {["Privacy Policy", "Terms of Service", "Press Kit", "Contact"].map((l) => (
            <span key={l} className="font-body text-[8px] tracking-[0.12em] uppercase text-[#aaa] cursor-pointer hover:text-[#555] transition-colors">
              {l}
            </span>
          ))}
          <span className="font-body text-[8px] tracking-[0.1em] uppercase text-[#aaa]">
            © 2024 THE CURATED CANVAS. ALL RIGHTS RESERVED.
          </span>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ProjectsPage;
