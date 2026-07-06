import { Link, useLocation } from "react-router";
import { Home, FileText, User, Stamp } from "lucide-react";

interface MobileLayoutProps {
  children: React.ReactNode;
  title?: string;
}

export function MobileLayout({ children, title = "Sellos" }: MobileLayoutProps) {
  const location = useLocation();

  const navItems = [
    { path: "/mobile/home", icon: Home, label: "Inicio" },
    { path: "/mobile/verify", icon: Stamp, label: "Verificar" },
    { path: "/mobile/requests", icon: FileText, label: "Solicitudes" },
    { path: "/mobile/profile", icon: User, label: "Perfil" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="flex flex-col w-full h-screen overflow-hidden" style={{ background: "#EFF4FB" }}>
      {/* Header */}
      <header
        className="flex-shrink-0 px-5 py-3.5"
        style={{
          background: "rgba(6,18,40,0.97)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <p className="text-white font-semibold text-[17px] leading-tight tracking-tight">{title}</p>
        <p className="text-[10px] tracking-widest uppercase mt-0.5" style={{ color: "rgba(180,205,240,0.45)" }}>
          HEYDY CODE ACADEMY
        </p>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-y-auto overflow-x-hidden">
        {children}
      </main>

      {/* Bottom Nav */}
      <nav
        className="flex-shrink-0 flex items-center justify-around px-1 py-2 safe-area-pb"
        style={{
          background: "rgba(6,18,40,0.97)",
          borderTop: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              className="flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all duration-200 min-w-0"
              style={{ color: active ? "#F2B544" : "rgba(180,205,240,0.5)" }}
            >
              <div className="relative">
                <Icon className="w-5 h-5" />
                {active && (
                  <span
                    className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                    style={{ background: "#F2B544" }}
                  />
                )}
              </div>
              <span className="text-[10.5px] font-medium leading-none">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
