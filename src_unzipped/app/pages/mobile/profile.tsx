import { useState } from "react";
import { useNavigate } from "react-router";
import { MobileLayout } from "../../components/mobile-layout";
import { Card, CardContent } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Switch } from "../../components/ui/switch";
import { User, Building2, Mail, Phone, Bell, LogOut, ChevronRight, Edit2, Check, X } from "lucide-react";
import { toast } from "sonner";

export function MobileProfile() {
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("María López");
  const [phone, setPhone] = useState("+57 300 1234567");
  const [notifSolicitudes, setNotifSolicitudes] = useState(true);
  const [notifVencimiento, setNotifVencimiento] = useState(true);
  const [tempName, setTempName] = useState(name);
  const [tempPhone, setTempPhone] = useState(phone);

  const saveEdit = () => {
    setName(tempName);
    setPhone(tempPhone);
    setEditing(false);
    toast.success("Perfil actualizado correctamente");
  };

  const cancelEdit = () => {
    setTempName(name);
    setTempPhone(phone);
    setEditing(false);
  };

  return (
    <MobileLayout>
      <div className="p-4 space-y-4">
        <div>
          <h1 className="text-2xl font-semibold">Mi Perfil</h1>
          <p className="text-gray-600 mt-1 text-sm">Configuración de cuenta</p>
        </div>

        {/* User Info Card */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-[#1B6FD4] rounded-full flex items-center justify-center flex-shrink-0">
                <User className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                {editing ? (
                  <Input value={tempName} onChange={(e) => setTempName(e.target.value)} className="mb-1 h-8 text-sm font-semibold" />
                ) : (
                  <h3 className="font-semibold text-lg truncate">{name}</h3>
                )}
                <p className="text-sm text-gray-500">Cliente</p>
              </div>
              {!editing ? (
                <button onClick={() => { setTempName(name); setTempPhone(phone); setEditing(true); }}
                  className="p-2 rounded-xl hover:bg-blue-50 text-[#1B6FD4] transition-colors">
                  <Edit2 className="w-4 h-4" />
                </button>
              ) : (
                <div className="flex gap-1">
                  <button onClick={saveEdit} className="p-2 rounded-xl bg-emerald-50 text-emerald-600"><Check className="w-4 h-4" /></button>
                  <button onClick={cancelEdit} className="p-2 rounded-xl bg-red-50 text-red-500"><X className="w-4 h-4" /></button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Company Info */}
        <Card>
          <CardContent className="p-0">
            <div className="p-4 border-b flex items-center gap-3">
              <Building2 className="w-5 h-5 text-gray-400" />
              <div className="flex-1">
                <p className="text-xs text-gray-600">Empresa</p>
                <p className="font-medium">Tech Solutions S.A.S</p>
              </div>
            </div>

            <div className="p-4 border-b flex items-center gap-3">
              <Mail className="w-5 h-5 text-gray-400" />
              <div className="flex-1">
                <p className="text-xs text-gray-600">Email</p>
                <p className="font-medium">maria.lopez@techsolutions.com</p>
              </div>
            </div>

            <div className="p-4 flex items-center gap-3">
              <Phone className="w-5 h-5 text-gray-400" />
              <div className="flex-1">
                <p className="text-xs text-gray-600">Teléfono</p>
                {editing
                  ? <Input value={tempPhone} onChange={(e) => setTempPhone(e.target.value)} className="h-8 text-sm mt-0.5" />
                  : <p className="font-medium">{phone}</p>}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardContent className="p-0">
            <div className="p-4 border-b">
              <h3 className="font-semibold mb-3">Notificaciones</h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Bell className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="font-medium text-sm">Actualizaciones de solicitudes</p>
                      <p className="text-xs text-gray-600">Recibir notificaciones de cambios</p>
                    </div>
                  </div>
                  <Switch checked={notifSolicitudes} onCheckedChange={(v) => { setNotifSolicitudes(v); toast.success(v ? "Notificaciones activadas" : "Notificaciones desactivadas"); }} />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Bell className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="font-medium text-sm">Alertas de vencimiento</p>
                      <p className="text-xs text-gray-600">Avisos 90 días antes del vencimiento</p>
                    </div>
                  </div>
                  <Switch checked={notifVencimiento} onCheckedChange={(v) => { setNotifVencimiento(v); toast.success(v ? "Alertas de vencimiento activadas" : "Alertas de vencimiento desactivadas"); }} />
                </div>
              </div>
            </div>

            <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50"
              onClick={() => { setTempName(name); setTempPhone(phone); setEditing(true); }}>
              <span className="font-medium text-sm">Editar perfil</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </CardContent>
        </Card>

        {/* Stats */}
        <Card>
          <CardContent className="p-4">
            <h3 className="font-semibold mb-3">Mis Estadísticas</h3>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div>
                <p className="text-2xl font-bold text-[#1B6FD4]">4</p>
                <p className="text-xs text-gray-600">Total</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-green-600">1</p>
                <p className="text-xs text-gray-600">Aprobadas</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-yellow-600">2</p>
                <p className="text-xs text-gray-600">En Proceso</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Logout */}
        <Button 
          variant="outline" 
          className="w-full h-12 text-red-600 border-red-200 hover:bg-red-50"
          onClick={() => navigate('/')}
        >
          <LogOut className="w-4 h-4 mr-2" />
          Cerrar Sesión
        </Button>

        {/* Footer Info */}
        <div className="text-center text-xs text-gray-500 pb-4">
          <p>HEYDY CODE ACADEMY SAS</p>
          <p className="mt-1">Sistema de Gestión de Sellos v1.0</p>
        </div>
      </div>
    </MobileLayout>
  );
}
