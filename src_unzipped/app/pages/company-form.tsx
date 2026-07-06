import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { WebLayout } from "../components/web-layout";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { ArrowLeft, Save, Building2 } from "lucide-react";
import { mockCompanies } from "../lib/mock-data";

export function CompanyForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = Boolean(id) && id !== "new";
  const existing = mockCompanies.find(c => c.id === id);

  const [name, setName] = useState(existing?.name || "");
  const [legalId, setLegalId] = useState(existing?.legalId || "");
  const [email, setEmail] = useState(existing?.email || "");
  const [phone, setPhone] = useState(existing?.phone || "");
  const [address, setAddress] = useState(existing?.address || "");
  const [status, setStatus] = useState<string>(existing?.status || "active");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/companies");
  };

  return (
    <WebLayout>
      <div className="p-4 md:p-8">
        <Button variant="ghost" onClick={() => navigate("/companies")} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver a Empresas
        </Button>

        <Card className="max-w-2xl">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#1B6FD4] rounded-xl flex items-center justify-center">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <CardTitle>{isEditing ? "Editar Empresa" : "Nueva Empresa"}</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="name">Razón Social</Label>
                <Input
                  id="name"
                  placeholder="Nombre legal de la empresa"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="legalId">NIT</Label>
                <Input
                  id="legalId"
                  placeholder="900.123.456-7"
                  value={legalId}
                  onChange={(e) => setLegalId(e.target.value)}
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Correo de Contacto</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="contacto@empresa.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Teléfono</Label>
                  <Input
                    id="phone"
                    placeholder="+57 300 000 0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Dirección</Label>
                <Input
                  id="address"
                  placeholder="Calle 123 # 45-67, Ciudad"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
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
                    <SelectItem value="active">Activa</SelectItem>
                    <SelectItem value="inactive">Inactiva</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-3 pt-2">
                <Button type="submit" className="bg-[#1B6FD4] hover:bg-[#155db8]">
                  <Save className="w-4 h-4 mr-2" />
                  {isEditing ? "Guardar Cambios" : "Crear Empresa"}
                </Button>
                <Button type="button" variant="outline" onClick={() => navigate("/companies")}>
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
