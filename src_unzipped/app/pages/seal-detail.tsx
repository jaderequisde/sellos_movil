import { useParams, useNavigate } from "react-router";
import { WebLayout } from "../components/web-layout";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { StatusBadge } from "../components/status-badge";
import { ArrowLeft, Download, Building2, Calendar, FileText } from "lucide-react";
import { mockSeals } from "../lib/mock-data";
import { Badge } from "../components/ui/badge";

export function SealDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const seal = mockSeals.find(s => s.id === id);

  if (!seal) {
    return (
      <WebLayout>
        <div className="p-8">
          <p>Sello no encontrado</p>
        </div>
      </WebLayout>
    );
  }

  const daysUntilExpiry = seal.expiryDate 
    ? Math.floor((new Date(seal.expiryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
    : null;

  return (
    <WebLayout>
      <div className="p-4 md:p-8">
        <Button variant="ghost" onClick={() => navigate('/seals')} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver a Sellos
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle>{seal.name}</CardTitle>
                    <p className="text-sm text-gray-600 mt-1">{seal.companyName}</p>
                  </div>
                  <StatusBadge status={seal.status} />
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex justify-center bg-gray-50 rounded-lg p-8">
                  <img 
                    src={seal.imageUrl} 
                    alt={seal.name}
                    className="w-full max-w-md h-auto object-contain"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <Building2 className="w-5 h-5 text-gray-400 mt-1" />
                    <div>
                      <p className="text-sm text-gray-600">Empresa Propietaria</p>
                      <p className="font-medium">{seal.companyName}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <FileText className="w-5 h-5 text-gray-400 mt-1" />
                    <div>
                      <p className="text-sm text-gray-600">Certificado</p>
                      <p className="font-medium">{seal.certificateNumber || 'N/A'}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-gray-400 mt-1" />
                    <div>
                      <p className="text-sm text-gray-600">Fecha de Registro</p>
                      <p className="font-medium">{seal.registrationDate}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-gray-400 mt-1" />
                    <div>
                      <p className="text-sm text-gray-600">Vencimiento</p>
                      <p className="font-medium">{seal.expiryDate}</p>
                    </div>
                  </div>
                </div>

                {daysUntilExpiry !== null && seal.status === 'approved' && (
                  <div className={`p-4 rounded-lg ${
                    daysUntilExpiry < 90 
                      ? 'bg-yellow-50 border border-yellow-200' 
                      : 'bg-green-50 border border-green-200'
                  }`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Estado de Vigencia</p>
                        <p className="text-sm text-gray-600 mt-1">
                          {daysUntilExpiry < 90 
                            ? 'Próximo a vencer - se requiere renovación'
                            : 'Certificado vigente y activo'}
                        </p>
                      </div>
                      <Badge variant={daysUntilExpiry < 90 ? "destructive" : "default"}>
                        {daysUntilExpiry} días
                      </Badge>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Acciones</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {seal.certificateNumber && (
                  <Button className="w-full bg-[#1B6FD4] hover:bg-[#155db8]">
                    <Download className="w-4 h-4 mr-2" />
                    Descargar Certificado
                  </Button>
                )}
                <Button variant="outline" className="w-full">
                  Ver Empresa Propietaria
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Información Legal</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="p-3 bg-gray-50 rounded">
                  <p className="text-gray-600">Clase</p>
                  <p className="font-medium">Marca Comercial</p>
                </div>
                <div className="p-3 bg-gray-50 rounded">
                  <p className="text-gray-600">Tipo de Protección</p>
                  <p className="font-medium">Registro Nacional</p>
                </div>
                <div className="p-3 bg-gray-50 rounded">
                  <p className="text-gray-600">Vigencia</p>
                  <p className="font-medium">5 años</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </WebLayout>
  );
}
