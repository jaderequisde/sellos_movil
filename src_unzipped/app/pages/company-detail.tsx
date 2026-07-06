import { useParams, useNavigate } from "react-router";
import { WebLayout } from "../components/web-layout";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { StatusBadge } from "../components/status-badge";
import { ArrowLeft, Edit, Building2, Mail, Phone, MapPin } from "lucide-react";
import { mockCompanies, mockRequests } from "../lib/mock-data";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";

export function CompanyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const company = mockCompanies.find(c => c.id === id);
  const companyRequests = mockRequests.filter(r => r.companyId === id);

  if (!company) {
    return (
      <WebLayout>
        <div className="p-8">
          <p>Empresa no encontrada</p>
        </div>
      </WebLayout>
    );
  }

  return (
    <WebLayout>
      <div className="p-4 md:p-8">
        <Button variant="ghost" onClick={() => navigate('/companies')} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver a Empresas
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-[#1B6FD4] rounded-lg flex items-center justify-center">
                      <Building2 className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <CardTitle>{company.name}</CardTitle>
                      <p className="text-sm text-gray-600 mt-1">NIT: {company.legalId}</p>
                    </div>
                  </div>
                  <StatusBadge status={company.status} />
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-600">Email</p>
                      <p className="font-medium">{company.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-600">Teléfono</p>
                      <p className="font-medium">{company.phone}</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gray-400 mt-1" />
                  <div>
                    <p className="text-sm text-gray-600">Dirección</p>
                    <p className="font-medium">{company.address}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Historial de Solicitudes</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Sello</TableHead>
                      <TableHead>Estado</TableHead>
                      <TableHead>Fecha</TableHead>
                      <TableHead>Similitud</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {companyRequests.map((request) => (
                      <TableRow key={request.id}>
                        <TableCell className="font-medium">{request.sealName}</TableCell>
                        <TableCell>
                          <StatusBadge status={request.status} size="sm" />
                        </TableCell>
                        <TableCell>{request.createdAt}</TableCell>
                        <TableCell>
                          <span className={`font-semibold ${
                            request.similarity < 40 ? 'text-green-600' : 
                            request.similarity < 70 ? 'text-yellow-600' : 
                            'text-red-600'
                          }`}>
                            {request.similarity}%
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Acciones</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full" onClick={() => navigate(`/companies/${id}/edit`)}>
                  <Edit className="w-4 h-4 mr-2" />
                  Editar Empresa
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Estadísticas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <p className="text-3xl font-bold text-[#1B6FD4]">{company.requestCount}</p>
                  <p className="text-sm text-gray-600 mt-1">Total de Solicitudes</p>
                </div>
                <div className="grid grid-cols-2 gap-2 text-center text-sm">
                  <div className="p-3 bg-green-50 rounded">
                    <p className="font-bold text-green-600">
                      {companyRequests.filter(r => r.status === 'approved').length}
                    </p>
                    <p className="text-xs text-gray-600">Aprobadas</p>
                  </div>
                  <div className="p-3 bg-yellow-50 rounded">
                    <p className="font-bold text-yellow-600">
                      {companyRequests.filter(r => r.status === 'pending').length}
                    </p>
                    <p className="text-xs text-gray-600">En Proceso</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </WebLayout>
  );
}
