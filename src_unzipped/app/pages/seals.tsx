import { useState } from "react";
import { useNavigate } from "react-router";
import { WebLayout } from "../components/web-layout";
import { Card, CardContent, CardHeader } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { StatusBadge } from "../components/status-badge";
import { Plus, Search, Eye } from "lucide-react";
import { mockSeals } from "../lib/mock-data";

export function Seals() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const filteredSeals = mockSeals.filter(seal => 
    seal.name.toLowerCase().includes(search.toLowerCase()) ||
    seal.companyName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <WebLayout>
      <div className="p-4 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 md:mb-8">
          <div>
            <h1 className="text-3xl font-semibold text-gray-900">Gestión de Sellos/Marcas</h1>
            <p className="text-gray-600 mt-2">Registro único de sellos aprobados</p>
          </div>
          <Button className="bg-[#1B6FD4] hover:bg-[#155db8]" onClick={() => navigate('/validation')}>
            <Plus className="w-4 h-4 mr-2" />
            Registrar Nuevo Sello
          </Button>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Buscar por nombre de sello o empresa..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardHeader>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredSeals.map((seal) => (
            <Card key={seal.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-square bg-gray-100 flex items-center justify-center p-4">
                <img src={seal.imageUrl} alt={seal.name} className="w-full h-full object-contain" />
              </div>
              <CardContent className="p-4 space-y-3">
                <div>
                  <h3 className="font-semibold text-lg">{seal.name}</h3>
                  <p className="text-sm text-gray-600">{seal.companyName}</p>
                </div>
                
                <div className="flex items-center justify-between">
                  <StatusBadge status={seal.status} size="sm" />
                  {seal.certificateNumber && (
                    <span className="text-xs text-gray-500">{seal.certificateNumber}</span>
                  )}
                </div>

                <div className="text-sm space-y-1">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Registro:</span>
                    <span className="font-medium">{seal.registrationDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Vencimiento:</span>
                    <span className="font-medium">{seal.expiryDate}</span>
                  </div>
                </div>

                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => navigate(`/seals/${seal.id}`)}
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Ver Detalles
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </WebLayout>
  );
}
