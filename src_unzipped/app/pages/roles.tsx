import { useState } from "react";
import { useNavigate } from "react-router";
import { WebLayout } from "../components/web-layout";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { StatusBadge } from "../components/status-badge";
import { Plus, Edit, Eye, Check, Save, ShieldCheck } from "lucide-react";
import { mockRoles } from "../lib/mock-data";

type Permission = {
  module: string;
  canView: boolean;
  canCreate: boolean;
  canEdit: boolean;
  canDelete: boolean;
};

type CrudKey = "canView" | "canCreate" | "canEdit" | "canDelete";

const crudCols: { key: CrudKey; label: string; short: string }[] = [
  { key: "canView",   label: "Consultar", short: "C" },
  { key: "canCreate", label: "Registrar", short: "R" },
  { key: "canEdit",   label: "Actualizar", short: "A" },
  { key: "canDelete", label: "Eliminar",  short: "E" },
];

function PermCheckbox({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onChange}
      className="w-7 h-7 mx-auto rounded-lg flex items-center justify-center transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-1"
      style={{
        background: checked ? "#1B6FD4" : "transparent",
        border: checked ? "2px solid #1B6FD4" : "2px solid #CBD5E1",
        focusRingColor: "#1B6FD4",
      }}
      aria-checked={checked}
      role="checkbox"
    >
      {checked && <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
    </button>
  );
}

export function Roles() {
  const navigate = useNavigate();
  const [selectedRoleId, setSelectedRoleId] = useState(mockRoles[0].id);
  const [saved, setSaved] = useState(false);

  // Local editable permissions keyed by roleId
  const [permissionsByRole, setPermissionsByRole] = useState<
    Record<string, Permission[]>
  >(
    Object.fromEntries(
      mockRoles.map((r) => [r.id, r.permissions.map((p) => ({ ...p }))])
    )
  );

  const selectedRole = mockRoles.find((r) => r.id === selectedRoleId)!;
  const perms = permissionsByRole[selectedRoleId];

  const toggle = (moduleIndex: number, key: CrudKey) => {
    setSaved(false);
    setPermissionsByRole((prev) => {
      const updated = prev[selectedRoleId].map((p, i) =>
        i === moduleIndex ? { ...p, [key]: !p[key] } : p
      );
      return { ...prev, [selectedRoleId]: updated };
    });
  };

  // Toggle entire column (all modules for one CRUD action)
  const toggleColumn = (key: CrudKey) => {
    setSaved(false);
    setPermissionsByRole((prev) => {
      const current = prev[selectedRoleId];
      const allOn = current.every((p) => p[key]);
      const updated = current.map((p) => ({ ...p, [key]: !allOn }));
      return { ...prev, [selectedRoleId]: updated };
    });
  };

  // Toggle entire row (all CRUD for one module)
  const toggleRow = (moduleIndex: number) => {
    setSaved(false);
    setPermissionsByRole((prev) => {
      const current = prev[selectedRoleId];
      const row = current[moduleIndex];
      const allOn = crudCols.every((c) => row[c.key]);
      const updated = current.map((p, i) =>
        i === moduleIndex
          ? { ...p, canView: !allOn, canCreate: !allOn, canEdit: !allOn, canDelete: !allOn }
          : p
      );
      return { ...prev, [selectedRoleId]: updated };
    });
  };

  const handleSave = () => {
    // In production this would persist to the backend
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const isColumnAllOn = (key: CrudKey) => perms.every((p) => p[key]);
  const isRowAllOn = (i: number) => crudCols.every((c) => perms[i][c.key]);

  return (
    <WebLayout>
      <div className="p-4 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 md:mb-8">
          <div>
            <h1 className="text-3xl font-semibold text-gray-900">Gestión de Roles y Permisos</h1>
            <p className="text-gray-500 mt-1 text-sm">Configura los permisos CRAE por rol</p>
          </div>
          <Button className="bg-[#1B6FD4] hover:bg-[#155db8]" onClick={() => navigate("/roles/new")}>
            <Plus className="w-4 h-4 mr-2" />
            Nuevo Rol
          </Button>
        </div>

        {/* Roles list */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {mockRoles.map((role) => {
            const isSelected = role.id === selectedRoleId;
            return (
              <div
                key={role.id}
                onClick={() => { setSelectedRoleId(role.id); setSaved(false); }}
                className="text-left rounded-2xl p-4 transition-all duration-150 border-2 cursor-pointer"
                style={{
                  background: isSelected ? "#EEF4FF" : "#ffffff",
                  borderColor: isSelected ? "#1B6FD4" : "#D5E0F0",
                  boxShadow: isSelected ? "0 0 0 3px rgba(27,111,212,0.12)" : "none",
                }}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: isSelected ? "#1B6FD4" : "#E8EFF9" }}
                    >
                      <ShieldCheck
                        className="w-4 h-4"
                        style={{ color: isSelected ? "#fff" : "#1B6FD4" }}
                      />
                    </div>
                    <span className="font-semibold text-sm text-gray-800">{role.name}</span>
                  </div>
                  <StatusBadge status={role.status} size="sm" />
                </div>
                <p className="text-xs text-gray-500 leading-snug">{role.description}</p>
                <div className="flex items-center gap-2 mt-3">
                  <button
                    onClick={(e) => { e.stopPropagation(); navigate(`/roles/${role.id}`); }}
                    className="p-1.5 rounded-lg hover:bg-blue-100 text-gray-400 hover:text-[#1B6FD4] transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); navigate(`/roles/${role.id}/edit`); }}
                    className="p-1.5 rounded-lg hover:bg-blue-100 text-gray-400 hover:text-[#1B6FD4] transition-colors"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Permission matrix */}
        <Card>
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#1B6FD4]" />
                  Matriz de Permisos — {selectedRole.name}
                </CardTitle>
                <p className="text-xs text-gray-400 mt-1">
                  Haz clic en cada celda para activar o desactivar el permiso. Usa el encabezado de columna o fila para seleccionar todos.
                </p>
              </div>
              <Button
                onClick={handleSave}
                className="gap-2"
                style={{
                  background: saved ? "#059669" : "#1B6FD4",
                  color: "#fff",
                }}
              >
                {saved ? (
                  <><Check className="w-4 h-4" /> Guardado</>
                ) : (
                  <><Save className="w-4 h-4" /> Guardar cambios</>
                )}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    {/* Module column header */}
                    <th className="text-left text-sm font-semibold text-gray-600 py-3 pr-4 pl-2 w-40">
                      Módulo
                    </th>
                    {crudCols.map((col) => {
                      const allOn = isColumnAllOn(col.key);
                      return (
                        <th key={col.key} className="text-center py-3 px-2">
                          <div className="flex flex-col items-center gap-1.5">
                            <span className="text-xs font-semibold text-gray-600 whitespace-nowrap">
                              {col.label}
                            </span>
                            {/* Toggle entire column */}
                            <button
                              type="button"
                              onClick={() => toggleColumn(col.key)}
                              className="w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-150 border-2"
                              style={{
                                background: allOn ? "#0A4B8F" : "transparent",
                                borderColor: allOn ? "#0A4B8F" : "#94A3B8",
                              }}
                              title={allOn ? "Quitar a todos" : "Dar a todos"}
                            >
                              {allOn && <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
                            </button>
                            <span className="text-[10px] text-gray-400">Todos</span>
                          </div>
                        </th>
                      );
                    })}
                    <th className="text-center py-3 px-2">
                      <div className="flex flex-col items-center gap-1.5">
                        <span className="text-xs font-semibold text-gray-600">Todos</span>
                        <div className="w-7 h-7" />
                        <span className="text-[10px] text-gray-400">accesos</span>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {perms.map((perm, mi) => {
                    const rowAllOn = isRowAllOn(mi);
                    return (
                      <tr
                        key={perm.module}
                        className="border-t border-gray-100 hover:bg-blue-50/40 transition-colors"
                      >
                        <td className="py-3 pr-4 pl-2">
                          <span className="text-sm font-medium text-gray-800">{perm.module}</span>
                        </td>
                        {crudCols.map((col) => (
                          <td key={col.key} className="py-3 px-2 text-center">
                            <PermCheckbox
                              checked={perm[col.key]}
                              onChange={() => toggle(mi, col.key)}
                            />
                          </td>
                        ))}
                        {/* Toggle entire row */}
                        <td className="py-3 px-2 text-center">
                          <button
                            type="button"
                            onClick={() => toggleRow(mi)}
                            className="text-[11px] font-medium px-2.5 py-1 rounded-lg transition-all duration-150 border whitespace-nowrap"
                            style={{
                              background: rowAllOn ? "#FEF3C7" : "#F1F5F9",
                              borderColor: rowAllOn ? "#F59E0B" : "#E2E8F0",
                              color: rowAllOn ? "#92400E" : "#64748B",
                            }}
                          >
                            {rowAllOn ? "Quitar todo" : "Todo"}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap gap-4 mt-5 pt-4 border-t border-gray-100">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded bg-[#1B6FD4] flex items-center justify-center">
                  <Check className="w-3 h-3 text-white" strokeWidth={3} />
                </div>
                <span className="text-xs text-gray-500">Permiso activo</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded border-2 border-slate-300 bg-transparent" />
                <span className="text-xs text-gray-500">Sin permiso</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded bg-[#0A4B8F] flex items-center justify-center">
                  <Check className="w-3 h-3 text-white" strokeWidth={3} />
                </div>
                <span className="text-xs text-gray-500">Columna completa</span>
              </div>
              <p className="text-xs text-gray-400 ml-auto italic">
                C = Consultar · R = Registrar · A = Actualizar · E = Eliminar
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </WebLayout>
  );
}
