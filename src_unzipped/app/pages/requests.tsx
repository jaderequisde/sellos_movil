import { useState } from "react";
import { useNavigate } from "react-router";
import { WebLayout } from "../components/web-layout";
import { Card, CardContent, CardHeader } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { StatusBadge } from "../components/status-badge";
import { Search, Eye, FileText } from "lucide-react";
import { mockRequests, RequestStatus } from "../lib/mock-data";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";

export function Requests() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filteredRequests = mockRequests.filter(request => {
    const matchesSearch = request.sealName.toLowerCase().includes(search.toLowerCase()) ||
                         request.companyName.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || request.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <WebLayout>
      <div className="p-4 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 md:mb-8">
          <div>
            <h1 className="text-3xl font-semibold text-gray-900">Gestión de Solicitudes</h1>
            <p className="text-gray-600 mt-2">Administra y da seguimiento a todas las solicitudes</p>
          </div>
          <Button className="bg-[#1B6FD4] hover:bg-[#155db8]" onClick={() => navigate('/validation')}>
            <FileText className="w-4 h-4 mr-2" />
            Nueva Solicitud
          </Button>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Buscar por sello o empresa..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los Estados</SelectItem>
                  <SelectItem value="pending">En Proceso</SelectItem>
                  <SelectItem value="approved">Aprobadas</SelectItem>
                  <SelectItem value="rejected">No Aprobadas</SelectItem>
                  <SelectItem value="cancelled">Canceladas</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Imagen</TableHead>
                  <TableHead>Nombre del Sello</TableHead>
                  <TableHead>Empresa</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Similitud</TableHead>
                  <TableHead>Fecha</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRequests.map((request) => (
                  <TableRow key={request.id}>
                    <TableCell>
                      <img src={request.sealImage} alt={request.sealName} className="w-12 h-12 object-cover rounded" />
                    </TableCell>
                    <TableCell className="font-medium">{request.sealName}</TableCell>
                    <TableCell>{request.companyName}</TableCell>
                    <TableCell>
                      <StatusBadge status={request.status} />
                    </TableCell>
                    <TableCell>
                      <span className={`font-semibold ${
                        request.similarity < 40 ? 'text-green-600' : 
                        request.similarity < 70 ? 'text-yellow-600' : 
                        'text-red-600'
                      }`}>
                        {request.similarity}%
                      </span>
                    </TableCell>
                    <TableCell>{request.createdAt}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" onClick={() => navigate(`/requests/${request.id}`)}>
                        <Eye className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </WebLayout>
  );
}
