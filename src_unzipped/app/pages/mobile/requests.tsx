import { useState } from "react";
import { useNavigate } from "react-router";
import { MobileLayout } from "../../components/mobile-layout";
import { StatusBadge } from "../../components/status-badge";
import { Input } from "../../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Search, ChevronRight, FileSearch } from "lucide-react";
import { mockRequests } from "../../lib/mock-data";

export function MobileRequests() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredRequests = mockRequests.filter(request => {
    const matchesSearch = request.sealName.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || request.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const similarityColor = (v: number) =>
    v < 40 ? "#059669" : v < 70 ? "#d97706" : "#dc2626";

  return (
    <MobileLayout title="Mis Solicitudes">
      <div className="p-4 space-y-5">

        {/* Header */}
        <div className="pt-1">
          <p className="text-gray-500 text-sm">Seguimiento de tus registros de sellos</p>
        </div>

        {/* Filters */}
        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Buscar por nombre de sello..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger>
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

        {/* Count */}
        <p className="text-xs font-medium text-gray-400">
          {filteredRequests.length} solicitud{filteredRequests.length !== 1 ? "es" : ""}
        </p>

        {/* List */}
        <div className="space-y-4">
          {filteredRequests.map((request) => (
            <button
              key={request.id}
              type="button"
              onClick={() => navigate(`/mobile/requests/${request.id}`)}
              className="w-full text-left rounded-2xl bg-white overflow-hidden transition-all duration-150 active:scale-[0.98]"
              style={{
                border: "1px solid #D5E0F0",
                boxShadow: "0 1px 4px rgba(15,30,60,0.06), 0 4px 16px rgba(15,30,60,0.04)",
              }}
            >
              {/* Image banner */}
              <div className="relative w-full h-32 overflow-hidden bg-gray-100">
                <img
                  src={request.sealImage}
                  alt={request.sealName}
                  className="w-full h-full object-cover"
                />
                {/* Similarity pill */}
                <div
                  className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-white text-[11px] font-bold"
                  style={{ background: similarityColor(request.similarity) }}
                >
                  {request.similarity}% similar
                </div>
              </div>

              {/* Body */}
              <div className="px-4 py-3.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-900 text-[15px] leading-snug truncate">
                      {request.sealName}
                    </h4>
                    <p className="text-sm text-gray-500 mt-0.5 truncate">{request.companyName}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-300 flex-shrink-0 mt-1" />
                </div>

                <div className="flex items-center justify-between mt-3">
                  <StatusBadge status={request.status} size="sm" />
                  <span className="text-[11px] text-gray-400">{request.createdAt}</span>
                </div>
              </div>
            </button>
          ))}

          {filteredRequests.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 gap-3">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center">
                <FileSearch className="w-7 h-7 text-[#1B6FD4]" />
              </div>
              <p className="font-medium text-gray-700">Sin resultados</p>
              <p className="text-sm text-gray-400 text-center">
                No se encontraron solicitudes con ese filtro
              </p>
            </div>
          )}
        </div>

        <div className="h-2" />
      </div>
    </MobileLayout>
  );
}
