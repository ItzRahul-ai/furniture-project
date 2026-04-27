import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

const navItems = [
  { id: "home", label: "Home", path: "/home" },
  { id: "portfolio", label: "Portfolio", path: "/portfolio" },
  { id: "services", label: "Services", path: "/services" },
  { id: "philosophy", label: "Philosophy", path: "/philosophy" },
  { id: "journal", label: "Journal", path: "/journal" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    navigate("/");
  };

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e9e6e1] px-5 py-4 md:px-8 lg:px-10 bg-[#f1f1f0]">
      {/* Logo */}
      <NavLink to="/home" className="font-body text-[10px] tracking-[0.36em] text-[#111111] uppercase">
        CURATED
      </NavLink>

      {/* Desktop Nav */}
      <nav className="hidden md:block">
        <ul className="flex items-center gap-6 font-body text-[10px] uppercase tracking-[0.16em] text-[#777777]">
          {navItems.map((item) => (
            <li key={item.id}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  isActive ? "text-[#b08b58]" : "hover:text-[#b08b58] transition-colors"
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Right side */}
      <div className="flex items-center gap-3">
        <button
          onClick={handleLogout}
          className="hidden md:inline-flex h-8 items-center justify-center rounded-sm bg-[#151515] px-4 font-body text-[9px] tracking-[0.2em] uppercase text-[#f4f2ef] hover:bg-black transition-colors"
        >
          Get Consultation
        </button>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span className={`block h-px w-5 bg-[#111] transition-transform duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block h-px w-5 bg-[#111] transition-opacity duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block h-px w-5 bg-[#111] transition-transform duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav className="w-full border-t border-[#e9e6e1] pt-4 md:hidden">
          <ul className="flex flex-col gap-4 font-body text-[11px] uppercase tracking-[0.16em] text-[#777777]">
            {navItems.map((item) => (
              <li key={item.id}>
                <NavLink
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    isActive ? "text-[#b08b58]" : "hover:text-[#b08b58] transition-colors"
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li>
              <button
                onClick={handleLogout}
                className="mt-2 inline-flex h-8 items-center justify-center rounded-sm bg-[#151515] px-4 font-body text-[9px] tracking-[0.2em] uppercase text-[#f4f2ef]"
              >
                Get Consultation
              </button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
