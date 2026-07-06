import { useParams, useNavigate } from "react-router";
import { WebLayout } from "../components/web-layout";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { StatusBadge } from "../components/status-badge";
import { ArrowLeft, Edit, ShieldCheck, Check, X } from "lucide-react";
import { mockRoles } from "../lib/mock-data";

const crudCols = [
  { key: "canView",   label: "Consultar" },
  { key: "canCreate", label: "Registrar" },
  { key: "canEdit",   label: "Actualizar" },
  { key: "canDelete", label: "Eliminar" },
] as const;

export function RoleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const role = mockRoles.find((r) => r.id === id);

  if (!role) {
    return (
      <WebLayout>
        <div className="p-8">
          <p className="text-gray-600">Rol no encontrado.</p>
          <Button variant="ghost" onClick={() => navigate("/roles")} className="mt-4">
            <ArrowLeft className="w-4 h-4 mr-2" /> Volver
          </Button>
        </div>
      </WebLayout>
    );
  }

  return (
    <WebLayout>
      <div className="p-4 md:p-8">
        <Button variant="ghost" onClick={() => navigate("/roles")} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" /> Volver a Roles
        </Button>

        <div className="max-w-3xl space-y-6">
          {/* Header card */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{ background: "linear-gradient(135deg,#1B6FD4,#0A4B8F)" }}>
                    <ShieldCheck className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900">{role.name}</h1>
                    <p className="text-sm text-gray-500 mt-0.5">{role.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <StatusBadge status={role.status} />
                  <Button
                    className="bg-[#1B6FD4] hover:bg-[#155db8]"
                    onClick={() => navigate(`/roles/${id}/edit`)}
                  >
                    <Edit className="w-4 h-4 mr-2" /> Editar
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Permissions matrix (read-only) */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#1B6FD4]" />
                Matriz de Permisos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr>
                      <th className="text-left text-sm font-semibold text-gray-600 py-3 pr-4 pl-2">Módulo</th>
                      {crudCols.map((c) => (
                        <th key={c.key} className="text-center text-xs font-semibold text-gray-600 py-3 px-4">
                          {c.label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {role.permissions.map((perm) => (
                      <tr key={perm.module} className="border-t border-gray-100">
                        <td className="py-3 pr-4 pl-2 text-sm font-medium text-gray-800">{perm.module}</td>
                        {crudCols.map((c) => (
                          <td key={c.key} className="py-3 px-4 text-center">
                            <div className="w-7 h-7 mx-auto rounded-lg flex items-center justify-center"
                              style={{
                                background: perm[c.key] ? "#1B6FD4" : "transparent",
                                border: perm[c.key] ? "2px solid #1B6FD4" : "2px solid #CBD5E1",
                              }}>
                              {perm[c.key]
                                ? <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />
                                : <X className="w-3 h-3 text-slate-300" strokeWidth={2.5} />
                              }
                            </div>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </WebLayout>
  );
}
