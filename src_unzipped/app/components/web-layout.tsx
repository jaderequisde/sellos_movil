import { useState } from "react";
import { Link, useLocation } from "react-router";
import { LogOut, ChevronDown, Menu, X } from "lucide-react";

/* ── Brand stamp icon ── */
const StampIcon = () => (
  <svg viewBox="0 0 48 48" fill="none" width={24} height={24}>
    <circle cx="24" cy="20" r="13" stroke="currentColor" strokeWidth="2.5" />
    <path
      d="M24 11.5l1.9 4.2 4.6.5-3.4 3.2.9 4.6-4-2.3-4 2.3.9-4.6-3.4-3.2 4.6-.5L24 11.5z"
      fill="currentColor"
    />
    <path
      d="M13 32c1.8-2.2 4.2-3 6.2-1.4 1.7 1.4 2.9 1.4 4.8 0 1.9-1.4 3.1-1.4 4.8 0 2 1.6 4.4.8 6.2-1.4"
      stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"
    />
  </svg>
);

/* ── Menu structure ── */
interface SubItem {
  label: string;
  path: string;
}
interface NavGroup {
  label: string;
  items: SubItem[];
}

const navGroups: NavGroup[] = [
  {
    label: "Configuración",
    items: [
      { label: "Roles", path: "/roles" },
    ],
  },
  {
    label: "Usuarios",
    items: [
      { label: "Gestión de Usuarios", path: "/users" },
    ],
  },
  {
    label: "Gestión de Servicios",
    items: [
      { label: "Validación de Sellos", path: "/validation" },
      { label: "Gestión de Empresas", path: "/companies" },
      { label: "Gestión de Solicitudes", path: "/requests" },
      { label: "Gestión de Sellos / Marcas", path: "/seals" },
    ],
  },
  {
    label: "Medición y Desempeño",
    items: [
      { label: "Medición de Desempeño", path: "/dashboard" },
    ],
  },
];

/* ── Sidebar content ── */
function SidebarContent({ onClose }: { onClose?: () => void }) {
  const location = useLocation();

  const [openGroups, setOpenGroups] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem("sellos_sidebar_open");
      if (saved) return JSON.parse(saved) as number[];
    } catch {}
    // Default: all groups open
    return navGroups.map((_, i) => i);
  });

  const toggle = (i: number) => {
    setOpenGroups((prev) => {
      const next = prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i];
      try { localStorage.setItem("sellos_sidebar_open", JSON.stringify(next)); } catch {}
      return next;
    });
  };

  const isSubActive = (path: string) =>
    path !== "/" && location.pathname.startsWith(path);

  return (
    <>
      {/* Logo */}
      <div
        className="px-5 py-4 flex items-center gap-3 flex-shrink-0"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}
      >
        <div
          className="flex items-center justify-center rounded-xl flex-shrink-0"
          style={{
            width: 38, height: 38,
            background: "linear-gradient(155deg, #1B6FD4 0%, #0A4B8F 100%)",
            border: "1px solid rgba(255,255,255,0.2)",
            boxShadow: "0 4px 14px rgba(10,75,143,0.5)",
            color: "#ffffff",
          }}
        >
          <StampIcon />
        </div>
        <div>
          <p className="font-semibold text-white text-[13.5px] leading-tight tracking-tight">
            Sistema Sellos
          </p>
          <p className="text-[9px] tracking-widest uppercase" style={{ color: "rgba(180,205,240,0.45)" }}>
            HEYDY CODE ACADEMY
          </p>
        </div>
      </div>

      {/* Nav groups */}
      <nav className="flex-1 overflow-y-auto py-3">
        {navGroups.map((group, gi) => {
          const isOpen = openGroups.includes(gi);
          const groupActive = group.items.some((i) => isSubActive(i.path));

          return (
            <div key={group.label} className="mb-0.5">
              {/* Process header */}
              <button
                onClick={() => toggle(gi)}
                className="w-full flex items-center justify-between px-4 py-2.5 transition-colors duration-150"
                style={{
                  color: groupActive ? "#F2B544" : "rgba(180,205,240,0.55)",
                  background: isOpen ? "rgba(255,255,255,0.04)" : "transparent",
                }}
                onMouseEnter={(e) => {
                  if (!groupActive) e.currentTarget.style.color = "rgba(220,235,255,0.85)";
                  e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                }}
                onMouseLeave={(e) => {
                  if (!groupActive) e.currentTarget.style.color = "rgba(180,205,240,0.55)";
                  e.currentTarget.style.background = isOpen ? "rgba(255,255,255,0.04)" : "transparent";
                }}
              >
                <span className="text-[11px] font-bold tracking-widest uppercase">
                  {group.label}
                </span>
                <ChevronDown
                  className="w-3.5 h-3.5 flex-shrink-0 transition-transform duration-200"
                  style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                />
              </button>

              {/* Subprocesses */}
              {isOpen && (
                <div className="pb-1">
                  {group.items.map((item) => {
                    const active = isSubActive(item.path);
                    const isLogout = item.path === "/";
                    return (
                      <Link
                        key={item.path + item.label}
                        to={item.path}
                        onClick={onClose}
                        className="flex items-center gap-2.5 mx-2 px-3 py-2 rounded-lg text-[12.5px] font-medium transition-all duration-150"
                        style={
                          active
                            ? {
                                background: "rgba(27,111,212,0.2)",
                                color: "#ffffff",
                                borderLeft: "2px solid #ffffff",
                              }
                            : isLogout
                            ? {
                                color: "rgba(252,165,165,0.7)",
                                borderLeft: "2px solid transparent",
                              }
                            : {
                                color: "rgba(180,205,240,0.65)",
                                borderLeft: "2px solid transparent",
                              }
                        }
                        onMouseEnter={(e) => {
                          if (!active) {
                            e.currentTarget.style.background = isLogout
                              ? "rgba(239,68,68,0.1)"
                              : "rgba(255,255,255,0.06)";
                            e.currentTarget.style.color = isLogout ? "#fca5a5" : "#F4F8FF";
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!active) {
                            e.currentTarget.style.background = "transparent";
                            e.currentTarget.style.color = isLogout
                              ? "rgba(252,165,165,0.7)"
                              : "rgba(180,205,240,0.65)";
                          }
                        }}
                      >
                        <span
                          className="w-1 h-1 rounded-full flex-shrink-0"
                          style={{ background: active ? "#F2B544" : "currentColor", opacity: active ? 1 : 0.5 }}
                        />
                        {item.label}
                        {isLogout && <LogOut className="w-3 h-3 ml-auto flex-shrink-0" />}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Footer */}
      <div
        className="px-3 py-3 flex-shrink-0 space-y-1"
        style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
      >
        <Link
          to="/"
          onClick={onClose}
          className="flex items-center gap-2.5 mx-1 px-3 py-2.5 rounded-lg text-[12.5px] font-medium transition-all duration-150"
          style={{ color: "rgba(252,165,165,0.75)", borderLeft: "2px solid transparent" }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(239,68,68,0.12)";
            e.currentTarget.style.color = "#fca5a5";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.color = "rgba(252,165,165,0.75)";
          }}
        >
          <LogOut className="w-3.5 h-3.5 flex-shrink-0" />
          Cerrar Sesión
        </Link>
        <p className="text-[10px] text-center pb-1" style={{ color: "rgba(180,205,240,0.25)" }}>
          v1.0 · HEYDY CODE ACADEMY SAS
        </p>
      </div>
    </>
  );
}

const sidebarBg = {
  background: "rgba(6, 18, 40, 0.97)",
  borderRight: "1px solid rgba(255,255,255,0.08)",
};

interface WebLayoutProps {
  children: React.ReactNode;
}

export function WebLayout({ children }: WebLayoutProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden">

      {/* Desktop sidebar */}
      <aside className="hidden md:flex w-60 flex-col flex-shrink-0" style={sidebarBg}>
        <SidebarContent />
      </aside>

      {/* Mobile overlay */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden"
          style={{ background: "rgba(0,0,0,0.55)" }}
          onClick={() => setDrawerOpen(false)}
        />
      )}

      {/* Mobile drawer */}
      <aside
        className="fixed top-0 left-0 h-full z-50 flex flex-col w-64 md:hidden transition-transform duration-300"
        style={{
          ...sidebarBg,
          transform: drawerOpen ? "translateX(0)" : "translateX(-100%)",
        }}
      >
        <div className="absolute top-3 right-3">
          <button
            onClick={() => setDrawerOpen(false)}
            className="p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <SidebarContent onClose={() => setDrawerOpen(false)} />
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile top bar */}
        <header
          className="md:hidden flex items-center gap-3 px-4 py-3 flex-shrink-0"
          style={{
            background: "rgba(6,18,40,0.97)",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <button
            onClick={() => setDrawerOpen(true)}
            className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2" style={{ color: "#F2B544" }}>
            <StampIcon />
            <span className="text-white font-semibold text-sm">Sistema Sellos</span>
          </div>
        </header>

        <main className="flex-1 overflow-auto bg-[#EFF4FB]">
          {children}
        </main>
      </div>
    </div>
  );
}
