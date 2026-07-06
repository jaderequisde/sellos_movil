import { useState } from "react";
import { WebLayout } from "../components/web-layout";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Download, Filter, Loader2, CheckCircle } from "lucide-react";
import { toast } from "sonner";

export function Reports() {
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [companyFilter, setCompanyFilter] = useState("all");
  const [exporting, setExporting] = useState<string | null>(null);
  const [filtered, setFiltered] = useState(false);

  const handleFilter = () => {
    setFiltered(true);
    toast.success("Filtros aplicados correctamente");
  };

  const handleExport = (type: string) => {
    setExporting(type);
    setTimeout(() => {
      setExporting(null);
      toast.success(`Reporte exportado como ${type} correctamente`);
    }, 1500);
  };

  return (
    <WebLayout>
      <div className="p-4 md:p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-gray-900">Reportes y Análisis</h1>
          <p className="text-gray-600 mt-2">Genera reportes personalizados exportables</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Filters */}
          <Card>
            <CardHeader>
              <CardTitle>Filtros de Reporte</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="dateFrom">Fecha Desde</Label>
                <Input id="dateFrom" type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dateTo">Fecha Hasta</Label>
                <Input id="dateTo" type="date" value={dateTo} onChange={e => setDateTo(e.target.value)} />
              </div>

              <div className="space-y-2">
                <Label>Estado</Label>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="pending">En Proceso</SelectItem>
                    <SelectItem value="approved">Aprobadas</SelectItem>
                    <SelectItem value="rejected">No Aprobadas</SelectItem>
                    <SelectItem value="cancelled">Canceladas</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Empresa</Label>
                <Select value={companyFilter} onValueChange={setCompanyFilter}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todas las Empresas</SelectItem>
                    <SelectItem value="1">Tech Solutions S.A.S</SelectItem>
                    <SelectItem value="2">Innovar Colombia Ltda</SelectItem>
                    <SelectItem value="3">Distribuidora El Sol</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button className="w-full bg-[#1B6FD4] hover:bg-[#155db8]" onClick={handleFilter}>
                {filtered ? <CheckCircle className="w-4 h-4 mr-2" /> : <Filter className="w-4 h-4 mr-2" />}
                {filtered ? "Filtros aplicados" : "Aplicar Filtros"}
              </Button>
            </CardContent>
          </Card>

          {/* Report Preview */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Vista Previa del Reporte</CardTitle>
                  <Button variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Exportar PDF
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border-b pb-4">
                    <h3 className="font-semibold mb-2">Resumen General</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Total Solicitudes:</span>
                        <span className="ml-2 font-medium">70</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Aprobadas:</span>
                        <span className="ml-2 font-medium text-green-600">42</span>
                      </div>
                      <div>
                        <span className="text-gray-600">En Proceso:</span>
                        <span className="ml-2 font-medium text-yellow-600">15</span>
                      </div>
                      <div>
                        <span className="text-gray-600">No Aprobadas:</span>
                        <span className="ml-2 font-medium text-red-600">8</span>
                      </div>
                    </div>
                  </div>

                  <div className="border-b pb-4">
                    <h3 className="font-semibold mb-2">Empresas Más Activas</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Tech Solutions S.A.S</span>
                        <span className="font-medium">25 solicitudes</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Innovar Colombia Ltda</span>
                        <span className="font-medium">18 solicitudes</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Distribuidora El Sol</span>
                        <span className="font-medium">12 solicitudes</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Tiempo Promedio de Procesamiento</h3>
                    <p className="text-2xl font-semibold text-[#1B6FD4]">12.5 días</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Export Options */}
            <Card>
              <CardHeader>
                <CardTitle>Opciones de Exportación</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Exportar PDF", type: "PDF" },
                    { label: "Exportar Excel", type: "Excel" },
                    { label: "Exportar CSV", type: "CSV" },
                  ].map(({ label, type }) => (
                    <Button key={type} variant="outline" className="h-20" onClick={() => handleExport(type)} disabled={exporting === type}>
                      <div className="text-center">
                        {exporting === type
                          ? <Loader2 className="w-6 h-6 mx-auto mb-2 animate-spin text-[#1B6FD4]" />
                          : <Download className="w-6 h-6 mx-auto mb-2" />}
                        <div className="text-sm">{exporting === type ? "Exportando..." : label}</div>
                      </div>
                    </Button>
                  ))}
                  <Button variant="outline" className="h-20" onClick={() => toast.success("Reporte enviado al correo registrado")}>
                    <div className="text-center">
                      <Download className="w-6 h-6 mx-auto mb-2" />
                      <div className="text-sm">Enviar por Email</div>
                    </div>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </WebLayout>
  );
}
