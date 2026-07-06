import { useNavigate } from "react-router";
import { MobileLayout } from "../../components/mobile-layout";
import { Card, CardContent } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { StatusBadge } from "../../components/status-badge";
import { Stamp, FileCheck, Clock, AlertCircle } from "lucide-react";
import { mockRequests } from "../../lib/mock-data";

export function MobileHome() {
  const navigate = useNavigate();
  
  // Simular solicitudes del cliente actual
  const myRequests = mockRequests.slice(0, 3);
  
  const stats = [
    { label: 'Activas', value: 2, icon: Clock, color: 'bg-[#f59e0b]' },
    { label: 'Aprobadas', value: 1, icon: FileCheck, color: 'bg-[#10b981]' },
  ];

  return (
    <MobileLayout>
      <div className="p-4 space-y-4">
        {/* Welcome Card */}
        <Card className="bg-gradient-to-br from-[#1B6FD4] to-[#0A4B8F] text-white" style={{ border: "none" }}>
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold mb-2">¡Bienvenido!</h2>
            <p className="text-blue-100">María López</p>
            <p className="text-sm text-blue-200 mt-2">Tech Solutions S.A.S</p>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className={`${stat.color} p-2 rounded-lg`}>
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-2xl font-semibold">{stat.value}</span>
                  </div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Quick Action */}
        <Button 
          className="w-full bg-[#10b981] hover:bg-[#059669] h-14"
          onClick={() => navigate('/mobile/verify')}
        >
          <Stamp className="w-5 h-5 mr-2" />
          Verificar Nuevo Sello
        </Button>

        {/* Recent Requests */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">Mis Solicitudes Recientes</h3>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => navigate('/mobile/requests')}
            >
              Ver todas
            </Button>
          </div>

          <div className="space-y-3">
            {myRequests.map((request) => (
              <Card key={request.id} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex gap-3">
                    <img 
                      src={request.sealImage} 
                      alt={request.sealName}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium">{request.sealName}</h4>
                      <p className="text-sm text-gray-600 mt-1">{request.companyName}</p>
                      <div className="flex items-center justify-between mt-2">
                        <StatusBadge status={request.status} size="sm" />
                        <span className="text-xs text-gray-500">{request.createdAt}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Info Banner */}
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-4 flex gap-3">
            <AlertCircle className="w-5 h-5 text-[#1B6FD4] flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-[#1B6FD4]">Digitalización de registros</p>
              <p className="text-xs text-gray-600 mt-1">
                Sistema inteligente con ML que reemplaza la búsqueda manual en más de 100 libros físicos
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </MobileLayout>
  );
}
