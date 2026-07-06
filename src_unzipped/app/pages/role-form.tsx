import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { WebLayout } from "../components/web-layout";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { ArrowLeft, Save, ShieldCheck } from "lucide-react";
import { mockRoles } from "../lib/mock-data";

export function RoleForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id) && id !== "new";
  const existing = mockRoles.find((r) => r.id === id);

  const [name, setName] = useState(existing?.name || "");
  const [description, setDescription] = useState(existing?.description || "");
  const [status, setStatus] = useState<string>(existing?.status || "active");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/roles");
  };

  return (
    <WebLayout>
      <div className="p-4 md:p-8">
        <Button variant="ghost" onClick={() => navigate("/roles")} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" /> Volver a Roles
        </Button>

        <Card className="max-w-lg">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: "linear-gradient(135deg,#1B6FD4,#0A4B8F)" }}>
                <ShieldCheck className="w-5 h-5 text-white" />
              </div>
              <CardTitle>{isEditing ? "Editar Rol" : "Nuevo Rol"}</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="name">Nombre del Rol</Label>
                <Input
                  id="name"
                  placeholder="Ej: Analista Jurídico"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Descripción</Label>
                <Input
                  id="description"
                  placeholder="Descripción de las responsabilidades del rol"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="status">Estado</Label>
                <Select value={status} onValueChange={setStatus}>
                  <SelectTrigger id="status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Activo</SelectItem>
                    <SelectItem value="inactive">Inactivo</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <p className="text-xs text-gray-400">
                Los permisos se configuran desde la matriz de permisos en la pantalla principal de Roles.
              </p>

              <div className="flex gap-3 pt-2">
                <Button type="submit" className="bg-[#1B6FD4] hover:bg-[#155db8]">
                  <Save className="w-4 h-4 mr-2" />
                  {isEditing ? "Guardar Cambios" : "Crear Rol"}
                </Button>
                <Button type="button" variant="outline" onClick={() => navigate("/roles")}>
                  Cancelar
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </WebLayout>
  );
}
