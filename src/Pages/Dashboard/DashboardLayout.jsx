import { NavLink, useNavigate } from "react-router-dom";

const sidebarLinks = [
  {
    id: "dashboard",
    label: "Dashboard",
    path: "/dashboard",
    icon: (
      <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
        <rect x="1" y="1" width="5.5" height="5.5" rx="1" stroke="currentColor" strokeWidth="1.2" />
        <rect x="8.5" y="1" width="5.5" height="5.5" rx="1" stroke="currentColor" strokeWidth="1.2" />
        <rect x="1" y="8.5" width="5.5" height="5.5" rx="1" stroke="currentColor" strokeWidth="1.2" />
        <rect x="8.5" y="8.5" width="5.5" height="5.5" rx="1" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    id: "projects",
    label: "Projects",
    path: "/dashboard/projects",
    icon: (
      <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
        <path d="M2 4h11M2 7.5h11M2 11h7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "clients",
    label: "Clients",
    path: "/dashboard/clients",
    icon: (
      <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
        <circle cx="7.5" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.2" />
        <path d="M2 13c0-3.038 2.462-5.5 5.5-5.5S13 9.962 13 13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "bookings",
    label: "Bookings",
    path: "/dashboard/bookings",
    icon: (
      <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
        <rect x="1.5" y="2.5" width="12" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
        <path d="M5 1v3M10 1v3M1.5 6.5h12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "messages",
    label: "Messages",
    path: "/dashboard/messages",
    icon: (
      <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
        <path d="M2 2.5h11a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H5l-3 2V3.5a1 1 0 0 1 1-1Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "settings",
    label: "Settings",
    path: "/dashboard/settings",
    icon: (
      <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
        <circle cx="7.5" cy="7.5" r="2" stroke="currentColor" strokeWidth="1.2" />
        <path d="M7.5 1v1.5M7.5 12.5V14M14 7.5h-1.5M2.5 7.5H1M11.7 3.3l-1.06 1.06M4.36 10.64 3.3 11.7M11.7 11.7l-1.06-1.06M4.36 4.36 3.3 3.3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
];

const DashboardLayout = ({ children }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    navigate("/");
  };

  return (
    <div className="flex min-h-screen bg-[#f4f3f0]">
      {/* Sidebar */}
      <aside className="hidden md:flex w-[200px] flex-shrink-0 flex-col justify-between bg-[#1a1a18] py-6 px-4">
        <div>
          {/* User */}
          <div className="flex items-center gap-3 mb-8 px-1">
            <div className="h-8 w-8 rounded-full bg-[#c4a572] flex items-center justify-center text-[10px] font-body text-white uppercase">
              SA
            </div>
            <div>
              <p className="font-body text-[10px] text-white tracking-wide">Studio Admin</p>
              <p className="font-body text-[9px] text-[#666] tracking-wide">Managing Excellence</p>
            </div>
          </div>

          {/* Nav */}
          <nav>
            <ul className="flex flex-col gap-1">
              {sidebarLinks.map((link) => (
                <li key={link.id}>
                  <NavLink
                    to={link.path}
                    end={link.path === "/dashboard"}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-md px-3 py-2.5 font-body text-[10px] tracking-[0.12em] uppercase transition-colors ${
                        isActive
                          ? "bg-white/10 text-white"
                          : "text-[#888] hover:text-white hover:bg-white/5"
                      }`
                    }
                  >
                    {link.icon}
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Footer */}
        <div className="px-1">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 font-body text-[9px] tracking-[0.14em] uppercase text-[#555] hover:text-white transition-colors py-2"
          >
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path d="M5 1H2a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h3M9 9.5l3-3-3-3M12 6.5H5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Logout
          </button>
          <p className="mt-3 font-body text-[8px] tracking-[0.1em] uppercase text-[#333]">
            THE CURATED CANVAS.
          </p>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {children}
      </div>
    </div>
  );
};

export default DashboardLayout;
