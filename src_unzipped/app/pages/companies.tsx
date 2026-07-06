import { useState } from "react";
import { useNavigate } from "react-router";
import { WebLayout } from "../components/web-layout";
import { Card, CardContent, CardHeader } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { StatusBadge } from "../components/status-badge";
import { Plus, Search, Eye, Edit } from "lucide-react";
import { mockCompanies } from "../lib/mock-data";

export function Companies() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const filteredCompanies = mockCompanies.filter(company => 
    company.name.toLowerCase().includes(search.toLowerCase()) ||
    company.legalId.includes(search)
  );

  return (
    <WebLayout>
      <div className="p-4 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 md:mb-8">
          <div>
            <h1 className="text-3xl font-semibold text-gray-900">Gestión de Empresas</h1>
            <p className="text-gray-600 mt-2">Administra clientes corporativos</p>
          </div>
          <Button className="bg-[#1B6FD4] hover:bg-[#155db8]" onClick={() => navigate('/companies/new')}>
            <Plus className="w-4 h-4 mr-2" />
            Nueva Empresa
          </Button>
        </div>

        <Card>
          <CardHeader>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Buscar por nombre o NIT..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Empresa</TableHead>
                  <TableHead>NIT</TableHead>
                  <TableHead>Contacto</TableHead>
                  <TableHead>Teléfono</TableHead>
                  <TableHead>Solicitudes</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCompanies.map((company) => (
                  <TableRow key={company.id}>
                    <TableCell className="font-medium">{company.name}</TableCell>
                    <TableCell>{company.legalId}</TableCell>
                    <TableCell>{company.email}</TableCell>
                    <TableCell>{company.phone}</TableCell>
                    <TableCell>
                      <span className="inline-flex items-center justify-center w-8 h-8 bg-blue-100 text-[#1B6FD4] rounded-full font-semibold text-sm">
                        {company.requestCount}
                      </span>
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={company.status} size="sm" />
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="sm" onClick={() => navigate(`/companies/${company.id}`)}>
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => navigate(`/companies/${company.id}/edit`)}>
                          <Edit className="w-4 h-4" />
                        </Button>
                      </div>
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
