import { useParams, useNavigate } from "react-router";
import { WebLayout } from "../components/web-layout";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { StatusBadge } from "../components/status-badge";
import { ArrowLeft, Edit, User as UserIcon, Mail, Calendar } from "lucide-react";
import { mockUsers } from "../lib/mock-data";

export function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = mockUsers.find(u => u.id === id);

  if (!user) {
    return (
      <WebLayout>
        <div className="p-8">
          <p>Usuario no encontrado</p>
        </div>
      </WebLayout>
    );
  }

  return (
    <WebLayout>
      <div className="p-4 md:p-8">
        <Button variant="ghost" onClick={() => navigate('/users')} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver a Usuarios
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-[#1B6FD4] rounded-full flex items-center justify-center">
                      <UserIcon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <CardTitle>{user.name}</CardTitle>
                      <p className="text-sm text-gray-600 mt-1">{user.role}</p>
                    </div>
                  </div>
                  <StatusBadge status={user.status} />
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-600">Email</p>
                      <p className="font-medium">{user.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-600">Fecha de Registro</p>
                      <p className="font-medium">{user.createdAt}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card>
              <CardHeader>
                <CardTitle>Acciones</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full" onClick={() => navigate(`/users/${id}/edit`)}>
                  <Edit className="w-4 h-4 mr-2" />
                  Editar Usuario
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </WebLayout>
  );
}
