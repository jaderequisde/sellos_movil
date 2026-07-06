import { useParams, useNavigate } from "react-router";
import { WebLayout } from "../components/web-layout";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { StatusBadge } from "../components/status-badge";
import { ArrowLeft, Download, Upload, X, CheckCircle, Trash2, File, AlertTriangle } from "lucide-react";
import { mockRequests } from "../lib/mock-data";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { useState, useRef } from "react";
import { Badge } from "../components/ui/badge";
import { toast } from "sonner";

export function RequestDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const request = mockRequests.find(r => r.id === id);
  const [status, setStatus] = useState(request?.status || 'pending');
  const [savedStatus, setSavedStatus] = useState(request?.status || 'pending');
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);
  const [attachedDocs, setAttachedDocs] = useState<{name: string; size: string}[]>([
    { name: "Solicitud_original.pdf", size: "245 KB" },
    { name: "RUT_empresa.pdf", size: "180 KB" },
  ]);
  const docInputRef = useRef<HTMLInputElement>(null);

  if (!request) {
    return (
      <WebLayout>
        <div className="p-8">
          <p>Solicitud no encontrada</p>
        </div>
      </WebLayout>
    );
  }

  const daysUntilExpiry = request.expiryDate 
    ? Math.floor((new Date(request.expiryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
    : null;

  return (
    <WebLayout>
      <div className="p-4 md:p-8">
        <Button variant="ghost" onClick={() => navigate('/requests')} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver a Solicitudes
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle>{request.sealName}</CardTitle>
                    <p className="text-sm text-gray-600 mt-1">ID: {request.id}</p>
                  </div>
                  <StatusBadge status={request.status} />
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Empresa</p>
                    <p className="font-medium">{request.companyName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Fecha de Solicitud</p>
                    <p className="font-medium">{request.createdAt}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Última Actualización</p>
                    <p className="font-medium">{request.updatedAt}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Similitud Detectada</p>
                    <p className={`font-semibold ${
                      request.similarity < 40 ? 'text-green-600' : 
                      request.similarity < 70 ? 'text-yellow-600' : 
                      'text-red-600'
                    }`}>
                      {request.similarity}%
                    </p>
                  </div>
                </div>

                {request.expiryDate && (
                  <div className={`p-4 rounded-lg ${
                    daysUntilExpiry && daysUntilExpiry < 90 
                      ? 'bg-yellow-50 border border-yellow-200' 
                      : 'bg-green-50 border border-green-200'
                  }`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Vigencia del Certificado</p>
                        <p className="text-sm text-gray-600 mt-1">Vence: {request.expiryDate}</p>
                      </div>
                      {daysUntilExpiry !== null && (
                        <Badge variant={daysUntilExpiry < 90 ? "destructive" : "default"}>
                          {daysUntilExpiry} días restantes
                        </Badge>
                      )}
                    </div>
                  </div>
                )}

                <div className="flex justify-center">
                  <img src={request.sealImage} alt={request.sealName} className="w-64 h-64 object-contain rounded-lg border" />
                </div>
              </CardContent>
            </Card>

            {/* Timeline */}
            <Card>
              <CardHeader>
                <CardTitle>Línea de Tiempo</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {request.timeline.map((event, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className={`w-3 h-3 rounded-full ${
                          event.status === 'approved' ? 'bg-green-500' :
                          event.status === 'rejected' ? 'bg-red-500' :
                          event.status === 'cancelled' ? 'bg-gray-500' :
                          'bg-yellow-500'
                        }`} />
                        {index < request.timeline.length - 1 && (
                          <div className="w-0.5 h-12 bg-gray-200 my-1" />
                        )}
                      </div>
                      <div className="flex-1 pb-4">
                        <div className="flex items-center gap-2 mb-1">
                          <StatusBadge status={event.status} size="sm" />
                          <span className="text-sm text-gray-600">{event.date}</span>
                        </div>
                        <p className="text-sm text-gray-700">{event.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Actions Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Acciones</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Actualizar Estado</label>
                  <Select value={status} onValueChange={setStatus}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">En Proceso</SelectItem>
                      <SelectItem value="approved">Aprobada</SelectItem>
                      <SelectItem value="rejected">No Aprobada</SelectItem>
                      <SelectItem value="cancelled">Cancelada</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  className="w-full bg-[#1B6FD4] hover:bg-[#155db8]"
                  onClick={() => {
                    setSavedStatus(status);
                    toast.success(`Estado actualizado a "${
                      status === 'pending' ? 'En Proceso' :
                      status === 'approved' ? 'Aprobada' :
                      status === 'rejected' ? 'No Aprobada' : 'Cancelada'
                    }"`);
                  }}
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Actualizar Estado
                </Button>

                <div className="border-t pt-4 space-y-2">
                  <input ref={docInputRef} type="file" accept=".pdf,image/*" className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) {
                        const kb = (f.size / 1024).toFixed(0);
                        setAttachedDocs(prev => [...prev, { name: f.name, size: kb + " KB" }]);
                        toast.success("Documento adjuntado correctamente");
                        if (docInputRef.current) docInputRef.current.value = "";
                      }
                    }} />
                  <Button variant="outline" className="w-full" onClick={() => docInputRef.current?.click()}>
                    <Upload className="w-4 h-4 mr-2" />
                    Adjuntar Documento
                  </Button>
                  <Button variant="outline" className="w-full"
                    onClick={() => toast.success("Certificado descargado correctamente")}>
                    <Download className="w-4 h-4 mr-2" />
                    Descargar Certificado
                  </Button>
                  <Button variant="destructive" className="w-full"
                    onClick={() => setShowCancelConfirm(true)}>
                    <X className="w-4 h-4 mr-2" />
                    Cancelar Solicitud
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Documentación ({attachedDocs.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {attachedDocs.map((doc, i) => (
                    <div key={i} className="flex items-center gap-2 p-2.5 bg-gray-50 rounded-xl border border-gray-100">
                      <File className="w-4 h-4 text-[#1B6FD4] flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-gray-700 truncate">{doc.name}</p>
                        <p className="text-[10px] text-gray-400">{doc.size}</p>
                      </div>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm" onClick={() => toast.success(`Descargando ${doc.name}`)}>
                          <Download className="w-3.5 h-3.5" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-red-400 hover:text-red-600"
                          onClick={() => { setAttachedDocs(prev => prev.filter((_, j) => j !== i)); toast.info("Documento eliminado"); }}>
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </div>
                  ))}
                  {attachedDocs.length === 0 && (
                    <p className="text-xs text-gray-400 text-center py-3">Sin documentos adjuntos</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Cancel confirmation modal */}
      {showCancelConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(10,24,48,0.5)", backdropFilter: "blur(4px)" }}>
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">¿Cancelar solicitud?</h3>
                <p className="text-xs text-gray-500 mt-0.5">Esta acción no se puede deshacer</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-5">
              La solicitud <strong>{request.sealName}</strong> será marcada como cancelada y se notificará al cliente.
            </p>
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setShowCancelConfirm(false)}>
                Mantener
              </Button>
              <Button variant="destructive" className="flex-1"
                onClick={() => {
                  setStatus('cancelled');
                  setSavedStatus('cancelled');
                  setShowCancelConfirm(false);
                  toast.error("Solicitud cancelada");
                }}>
                Sí, cancelar
              </Button>
            </div>
          </div>
        </div>
      )}
    </WebLayout>
  );
}
