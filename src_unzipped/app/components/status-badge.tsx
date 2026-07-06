import { Badge } from "./ui/badge";
import { RequestStatus } from "../lib/mock-data";

interface StatusBadgeProps {
  status: RequestStatus | 'active' | 'inactive';
  size?: 'sm' | 'default';
}

export function StatusBadge({ status, size = 'default' }: StatusBadgeProps) {
  const getStatusConfig = () => {
    switch (status) {
      case 'pending':
        return { label: 'En Proceso', className: 'bg-[#f59e0b] text-white hover:bg-[#d97706]' };
      case 'approved':
        return { label: 'Aprobada', className: 'bg-[#10b981] text-white hover:bg-[#059669]' };
      case 'rejected':
        return { label: 'No Aprobada', className: 'bg-[#dc2626] text-white hover:bg-[#b91c1c]' };
      case 'cancelled':
        return { label: 'Cancelada', className: 'bg-[#6b7280] text-white hover:bg-[#4b5563]' };
      case 'active':
        return { label: 'Activo', className: 'bg-[#10b981] text-white hover:bg-[#059669]' };
      case 'inactive':
        return { label: 'Inactivo', className: 'bg-[#6b7280] text-white hover:bg-[#4b5563]' };
      default:
        return { label: status, className: 'bg-gray-200 text-gray-800' };
    }
  };

  const config = getStatusConfig();

  return (
    <Badge className={`${config.className} ${size === 'sm' ? 'text-xs px-2 py-0.5' : ''}`}>
      {config.label}
    </Badge>
  );
}
