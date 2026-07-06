import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { WebLayout } from "../components/web-layout";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { ArrowLeft, Save } from "lucide-react";
import { mockUsers } from "../lib/mock-data";

export function UserForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = Boolean(id);
  const existingUser = mockUsers.find(u => u.id === id);

  const [name, setName] = useState(existingUser?.name || "");
  const [email, setEmail] = useState(existingUser?.email || "");
  const [role, setRole] = useState(existingUser?.role || "");
  const [status, setStatus] = useState(existingUser?.status || "active");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // En producción, aquí se guardaría en la BD
    navigate('/users');
  };

  return (
    <WebLayout>
      <div className="p-4 md:p-8">
        <Button variant="ghost" onClick={() => navigate('/users')} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver a Usuarios
        </Button>

        <Card className="max-w-2xl">
          <CardHeader>
            <CardTitle>{isEditing ? 'Editar Usuario' : 'Nuevo Usuario'}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Nombre Completo</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Correo Electrónico</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="role">Rol</Label>
                <Select value={role} onValueChange={setRole} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccione un rol" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Administrador">Administrador</SelectItem>
                    <SelectItem value="Analista Jurídico">Analista Jurídico</SelectItem>
                    <SelectItem value="Cliente">Cliente</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="status">Estado</Label>
                <Select value={status} onValueChange={setStatus} required>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Activo</SelectItem>
                    <SelectItem value="inactive">Inactivo</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-3">
                <Button type="submit" className="bg-[#1B6FD4] hover:bg-[#155db8]">
                  <Save className="w-4 h-4 mr-2" />
                  Guardar Usuario
                </Button>
                <Button type="button" variant="outline" onClick={() => navigate('/users')}>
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
