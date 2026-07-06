import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { WebLayout } from "../components/web-layout";
import { dashboardStats, mockRequests, RequestStatus } from "../lib/mock-data";
import {
  FileCheck, CheckCircle, XCircle, Ban,
  TrendingUp, ArrowRight, Stamp, Building2, Users, BarChart3,
  X, Eye,
} from "lucide-react";
import { StatusBadge } from "../components/status-badge";

function useCurrentUser() {
  try {
    const raw = localStorage.getItem("sellos_user");
    if (raw) return JSON.parse(raw) as { name: string; email: string };
  } catch {}
  return { name: "Administrador", email: "" };
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Buenos días";
  if (h < 18) return "Buenas tardes";
  return "Buenas noches";
}

function HorizontalBar({ value, max, color }: { value: number; max: number; color: string }) {
  const pct = max > 0 ? (value / max) * 100 : 0;
  return (
    <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: "rgba(0,0,0,0.06)" }}>
      <div
        className="h-full rounded-full transition-all duration-500"
        style={{ width: `${pct}%`, background: color }}
      />
    </div>
  );
}

export function Dashboard() {
  const user = useCurrentUser();
  const navigate = useNavigate();
  const recentRequests = mockRequests.slice(0, 5);
  const total = dashboardStats.pending + dashboardStats.approved + dashboardStats.rejected + dashboardStats.cancelled;
  const maxClient = dashboardStats.topClients[0]?.requests ?? 1;

  const [activeKpi, setActiveKpi] = useState<null | {
    label: string; color: string; bg: string; border: string; statusKey: RequestStatus;
  }>(null);

  const kpis = [
    {
      label: "En Proceso",
      statusKey: "pending" as RequestStatus,
      value: dashboardStats.pending,
      icon: FileCheck,
      color: "#d97706",
      bg: "rgba(217,119,6,0.1)",
      border: "#fbbf24",
      pct: Math.round((dashboardStats.pending / total) * 100),
    },
    {
      label: "Aprobadas",
      statusKey: "approved" as RequestStatus,
      value: dashboardStats.approved,
      icon: CheckCircle,
      color: "#059669",
      bg: "rgba(5,150,105,0.1)",
      border: "#34d399",
      pct: Math.round((dashboardStats.approved / total) * 100),
    },
    {
      label: "No Aprobadas",
      statusKey: "rejected" as RequestStatus,
      value: dashboardStats.rejected,
      icon: XCircle,
      color: "#dc2626",
      bg: "rgba(220,38,38,0.1)",
      border: "#f87171",
      pct: Math.round((dashboardStats.rejected / total) * 100),
    },
    {
      label: "Canceladas",
      statusKey: "cancelled" as RequestStatus,
      value: dashboardStats.cancelled,
      icon: Ban,
      color: "#64748b",
      bg: "rgba(100,116,139,0.1)",
      border: "#94a3b8",
      pct: Math.round((dashboardStats.cancelled / total) * 100),
    },
  ];

  const quickLinks = [
    { to: "/validation", icon: Stamp, label: "Validar Sello", sub: "ML en tiempo real", accent: "#1B6FD4" },
    { to: "/requests", icon: FileCheck, label: "Solicitudes", sub: `${total} en total`, accent: "#059669" },
    { to: "/companies", icon: Building2, label: "Empresas", sub: "Clientes registrados", accent: "#d97706" },
    { to: "/reports", icon: BarChart3, label: "Reportes", sub: "Exportar datos", accent: "#7c3aed" },
  ];

  return (
    <WebLayout>
      <div className="p-4 md:p-8 space-y-6">

        {/* ── Welcome banner ── */}
        <div
          className="relative rounded-2xl overflow-hidden px-6 py-8 md:px-10"
          style={{
            background: "linear-gradient(135deg, #0A1830 0%, #1B6FD4 60%, #2563eb 100%)",
          }}
        >
          {/* decorative circles */}
          <div className="pointer-events-none absolute -top-12 -right-12 w-56 h-56 rounded-full"
            style={{ background: "rgba(255,255,255,0.06)" }} />
          <div className="pointer-events-none absolute -bottom-8 right-24 w-32 h-32 rounded-full"
            style={{ background: "rgba(242,181,68,0.12)" }} />
          <div className="pointer-events-none absolute top-4 right-48 w-16 h-16 rounded-full"
            style={{ background: "rgba(255,255,255,0.05)" }} />

          <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <p className="text-sm font-medium mb-1" style={{ color: "rgba(180,210,255,0.7)" }}>
                {getGreeting()} 👋
              </p>
              <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                {user.name}
              </h1>
              <p className="mt-1 text-sm" style={{ color: "rgba(180,210,255,0.65)" }}>
                Panel de Medición y Desempeño · Sistema Sellos
              </p>
            </div>

            <div className="flex gap-3">
              <div className="rounded-xl px-5 py-3 text-center" style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(8px)" }}>
                <p className="text-2xl font-bold text-white">{total}</p>
                <p className="text-xs mt-0.5" style={{ color: "rgba(180,210,255,0.7)" }}>Total solicitudes</p>
              </div>
              <div className="rounded-xl px-5 py-3 text-center" style={{ background: "rgba(242,181,68,0.18)", backdropFilter: "blur(8px)" }}>
                <p className="text-2xl font-bold" style={{ color: "#F2B544" }}>
                  {Math.round((dashboardStats.approved / total) * 100)}%
                </p>
                <p className="text-xs mt-0.5" style={{ color: "rgba(242,181,68,0.8)" }}>Tasa aprobación</p>
              </div>
            </div>
          </div>
        </div>

        {/* ── KPI cards ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.map((k) => {
            const Icon = k.icon;
            return (
              <button
                key={k.label}
                type="button"
                onClick={() => setActiveKpi({ label: k.label, color: k.color, bg: k.bg, border: k.border, statusKey: k.statusKey })}
                className="bg-white rounded-2xl p-5 text-left w-full transition-all duration-150 hover:shadow-md hover:-translate-y-0.5 active:scale-[0.98]"
                style={{
                  border: "1px solid #D5E0F0",
                  boxShadow: "0 1px 4px rgba(15,30,60,0.06)",
                  borderTop: `3px solid ${k.border}`,
                }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="rounded-xl p-2.5" style={{ background: k.bg }}>
                    <Icon style={{ color: k.color }} className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
                    style={{ background: k.bg, color: k.color }}>
                    {k.pct}%
                  </span>
                </div>
                <p className="text-3xl font-bold text-gray-900">{k.value}</p>
                <p className="text-xs mt-1" style={{ color: k.color }}>{k.label}</p>
                <p className="text-[10px] text-gray-400 mt-1">Ver detalle →</p>
              </button>
            );
          })}
        </div>

        {/* ── Charts row ── */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

          {/* Top clients */}
          <div className="lg:col-span-3 bg-white rounded-2xl p-6"
            style={{ border: "1px solid #D5E0F0", boxShadow: "0 1px 4px rgba(15,30,60,0.06)" }}>
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="font-semibold text-gray-900">Top Clientes</h2>
                <p className="text-xs text-gray-400 mt-0.5">Por número de solicitudes</p>
              </div>
              <TrendingUp className="w-4 h-4 text-gray-300" />
            </div>
            <div className="space-y-3">
              {dashboardStats.topClients.slice(0, 7).map((c, i) => (
                <div key={c.name} className="flex items-center gap-3">
                  <span className="text-xs font-bold w-4 text-right flex-shrink-0"
                    style={{ color: i === 0 ? "#1B6FD4" : "#94a3b8" }}>
                    {i + 1}
                  </span>
                  <span className="text-sm text-gray-700 w-36 truncate flex-shrink-0">{c.name}</span>
                  <HorizontalBar value={c.requests} max={maxClient} color={i === 0 ? "#1B6FD4" : "#93c5fd"} />
                  <span className="text-xs font-semibold text-gray-600 w-6 text-right flex-shrink-0">{c.requests}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Monthly trend */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-6"
            style={{ border: "1px solid #D5E0F0", boxShadow: "0 1px 4px rgba(15,30,60,0.06)" }}>
            <div className="mb-5">
              <h2 className="font-semibold text-gray-900">Tendencia mensual</h2>
              <p className="text-xs text-gray-400 mt-0.5">Solicitudes por mes</p>
            </div>
            <div className="flex items-end gap-2 h-36">
              {dashboardStats.monthlyTrend.map((m, i) => {
                const maxVal = Math.max(...dashboardStats.monthlyTrend.map(x => x.requests));
                const pct = (m.requests / maxVal) * 100;
                const isLast = i === dashboardStats.monthlyTrend.length - 1;
                return (
                  <div key={m.month} className="flex-1 flex flex-col items-center gap-1">
                    <span className="text-[10px] font-semibold" style={{ color: isLast ? "#1B6FD4" : "#94a3b8" }}>
                      {m.requests}
                    </span>
                    <div className="w-full rounded-t-lg transition-all duration-500"
                      style={{
                        height: `${pct}%`,
                        minHeight: 6,
                        background: isLast
                          ? "linear-gradient(180deg,#1B6FD4,#3b82f6)"
                          : "linear-gradient(180deg,#bfdbfe,#dbeafe)",
                      }} />
                    <span className="text-[10px] text-gray-400">{m.month}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Bottom row ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Recent requests */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-6"
            style={{ border: "1px solid #D5E0F0", boxShadow: "0 1px 4px rgba(15,30,60,0.06)" }}>
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="font-semibold text-gray-900">Solicitudes Recientes</h2>
                <p className="text-xs text-gray-400 mt-0.5">Últimas registradas en el sistema</p>
              </div>
              <Link to="/requests"
                className="text-xs font-medium flex items-center gap-1 transition-colors hover:text-[#155db8]"
                style={{ color: "#1B6FD4" }}>
                Ver todas <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="space-y-3">
              {recentRequests.map((r) => (
                <Link
                  key={r.id}
                  to={`/requests/${r.id}`}
                  className="flex items-center gap-3 p-3 rounded-xl transition-colors hover:bg-slate-50 group"
                >
                  <img
                    src={r.sealImage}
                    alt={r.sealName}
                    className="w-10 h-10 rounded-lg object-cover flex-shrink-0 border border-slate-100"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">{r.sealName}</p>
                    <p className="text-xs text-gray-400 truncate">{r.companyName}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1 flex-shrink-0">
                    <StatusBadge status={r.status} size="sm" />
                    <span className="text-[10px] text-gray-400">{r.createdAt}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Quick access */}
          <div className="bg-white rounded-2xl p-6"
            style={{ border: "1px solid #D5E0F0", boxShadow: "0 1px 4px rgba(15,30,60,0.06)" }}>
            <div className="mb-5">
              <h2 className="font-semibold text-gray-900">Accesos Rápidos</h2>
              <p className="text-xs text-gray-400 mt-0.5">Módulos principales</p>
            </div>
            <div className="space-y-2.5">
              {quickLinks.map((q) => {
                const Icon = q.icon;
                return (
                  <Link
                    key={q.to}
                    to={q.to}
                    className="flex items-center gap-3 p-3 rounded-xl transition-all hover:shadow-sm group"
                    style={{ border: "1px solid #E8EFF9" }}
                    onMouseEnter={e => (e.currentTarget.style.borderColor = q.accent + "55")}
                    onMouseLeave={e => (e.currentTarget.style.borderColor = "#E8EFF9")}
                  >
                    <div className="rounded-xl p-2.5 flex-shrink-0 transition-colors"
                      style={{ background: q.accent + "15" }}>
                      <Icon className="w-4 h-4" style={{ color: q.accent }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-800">{q.label}</p>
                      <p className="text-xs text-gray-400">{q.sub}</p>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-gray-400 transition-colors flex-shrink-0" />
                  </Link>
                );
              })}
            </div>

            {/* Users shortcut */}
            <Link
              to="/users"
              className="mt-4 flex items-center justify-between p-4 rounded-xl"
              style={{ background: "linear-gradient(135deg,#0A1830,#1B6FD4)" }}
            >
              <div>
                <p className="text-sm font-semibold text-white">Gestión de Usuarios</p>
                <p className="text-xs mt-0.5" style={{ color: "rgba(180,210,255,0.7)" }}>Administrar accesos</p>
              </div>
              <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(255,255,255,0.15)" }}>
                <Users className="w-4 h-4 text-white" />
              </div>
            </Link>
          </div>
        </div>

      </div>

      {/* ── KPI Detail Modal ── */}
      {activeKpi && (() => {
        const filtered = mockRequests.filter(r => r.status === activeKpi.statusKey);
        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: "rgba(10,24,48,0.55)", backdropFilter: "blur(4px)" }}
            onClick={() => setActiveKpi(null)}
          >
            <div
              className="relative bg-white rounded-2xl w-full max-w-2xl max-h-[80vh] flex flex-col overflow-hidden"
              style={{ boxShadow: "0 24px 60px rgba(10,24,48,0.25)", borderTop: `4px solid ${activeKpi.border}` }}
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: activeKpi.bg }}>
                    <StatusBadge status={activeKpi.statusKey} size="sm" />
                  </div>
                  <div>
                    <h2 className="font-bold text-gray-900 text-lg">{activeKpi.label}</h2>
                    <p className="text-xs text-gray-400">{filtered.length} solicitud{filtered.length !== 1 ? "es" : ""} encontrada{filtered.length !== 1 ? "s" : ""}</p>
                  </div>
                </div>
                <button onClick={() => setActiveKpi(null)}
                  className="p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="overflow-y-auto flex-1 px-4 py-3 space-y-2">
                {filtered.length === 0 ? (
                  <div className="text-center py-12 text-gray-400">
                    <p className="text-sm">No hay solicitudes en este estado</p>
                  </div>
                ) : filtered.map(r => (
                  <div key={r.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors"
                    style={{ border: "1px solid #EFF4FB" }}>
                    <img src={r.sealImage} alt={r.sealName}
                      className="w-12 h-12 rounded-lg object-cover flex-shrink-0 border border-slate-100" />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-gray-900 truncate">{r.sealName}</p>
                      <p className="text-xs text-gray-500 truncate">{r.companyName}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{r.createdAt}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                      <span className="text-xs font-bold"
                        style={{ color: r.similarity < 40 ? "#059669" : r.similarity < 70 ? "#d97706" : "#dc2626" }}>
                        {r.similarity}% similar
                      </span>
                      <button
                        onClick={() => { setActiveKpi(null); navigate(`/requests/${r.id}`); }}
                        className="flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-lg transition-colors"
                        style={{ background: activeKpi.bg, color: activeKpi.color }}>
                        <Eye className="w-3 h-3" /> Ver
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="px-6 py-3 border-t border-gray-100 flex justify-between items-center">
                <button onClick={() => setActiveKpi(null)}
                  className="text-sm text-gray-400 hover:text-gray-600 transition-colors">
                  Cerrar
                </button>
                <button
                  onClick={() => { setActiveKpi(null); navigate("/requests"); }}
                  className="flex items-center gap-1.5 text-sm font-medium px-4 py-2 rounded-xl text-white transition-colors"
                  style={{ background: activeKpi.color }}>
                  Ver todas en Solicitudes <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        );
      })()}
    </WebLayout>
  );
}
