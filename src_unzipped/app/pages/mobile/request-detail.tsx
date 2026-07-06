import { useParams, useNavigate } from "react-router";
import { MobileLayout } from "../../components/mobile-layout";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { StatusBadge } from "../../components/status-badge";
import { ArrowLeft, Download } from "lucide-react";
import { mockRequests } from "../../lib/mock-data";
import { Badge } from "../../components/ui/badge";

export function MobileRequestDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const request = mockRequests.find(r => r.id === id);

  if (!request) {
    return (
      <MobileLayout>
        <div className="p-4">
          <p>Solicitud no encontrada</p>
        </div>
      </MobileLayout>
    );
  }

  const daysUntilExpiry = request.expiryDate 
    ? Math.floor((new Date(request.expiryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
    : null;

  return (
    <MobileLayout>
      <div className="p-4 space-y-4">
        <Button 
          variant="ghost" 
          onClick={() => navigate('/mobile/requests')}
          className="w-full justify-start -ml-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver a Solicitudes
        </Button>

        <Card>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <CardTitle className="text-lg">{request.sealName}</CardTitle>
                <p className="text-sm text-gray-600 mt-1">{request.companyName}</p>
              </div>
              <StatusBadge status={request.status} size="sm" />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <img 
              src={request.sealImage} 
              alt={request.sealName}
              className="w-full h-48 object-contain rounded-lg border"
            />

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-gray-600">Fecha de Solicitud</p>
                <p className="font-medium">{request.createdAt}</p>
              </div>
              <div>
                <p className="text-gray-600">Similitud</p>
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
              <div className={`p-3 rounded-lg ${
                daysUntilExpiry && daysUntilExpiry < 90 
                  ? 'bg-yellow-50 border border-yellow-200' 
                  : 'bg-green-50 border border-green-200'
              }`}>
                <p className="font-medium text-sm">Vigencia del Certificado</p>
                <p className="text-xs text-gray-600 mt-1">Vence: {request.expiryDate}</p>
                {daysUntilExpiry !== null && (
                  <Badge 
                    variant={daysUntilExpiry < 90 ? "destructive" : "default"}
                    className="mt-2"
                  >
                    {daysUntilExpiry} días restantes
                  </Badge>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Línea de Tiempo</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {request.timeline.map((event, index) => (
                <div key={index} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className={`w-2.5 h-2.5 rounded-full ${
                      event.status === 'approved' ? 'bg-green-500' :
                      event.status === 'rejected' ? 'bg-red-500' :
                      event.status === 'cancelled' ? 'bg-gray-500' :
                      'bg-yellow-500'
                    }`} />
                    {index < request.timeline.length - 1 && (
                      <div className="w-0.5 h-full bg-gray-200 my-1 flex-1" />
                    )}
                  </div>
                  <div className="flex-1 pb-4">
                    <div className="flex items-center gap-2 mb-1">
                      <StatusBadge status={event.status} size="sm" />
                      <span className="text-xs text-gray-600">{event.date}</span>
                    </div>
                    <p className="text-sm text-gray-700">{event.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {request.status === 'approved' && (
          <Button className="w-full bg-[#1B6FD4] hover:bg-[#155db8] h-12">
            <Download className="w-4 h-4 mr-2" />
            Descargar Certificado
          </Button>
        )}
      </div>
    </MobileLayout>
  );
}
