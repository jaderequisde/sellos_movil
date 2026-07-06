// Constants for the Sellos system

export const COMPANY_NAME = "HEYDY CODE ACADEMY SAS";
export const APP_NAME = "Sellos";
export const APP_VERSION = "1.0";

export const STATUS_COLORS = {
  pending: {
    bg: 'bg-[#f59e0b]',
    text: 'text-[#f59e0b]',
    label: 'En Proceso',
  },
  approved: {
    bg: 'bg-[#10b981]',
    text: 'text-[#10b981]',
    label: 'Aprobada',
  },
  rejected: {
    bg: 'bg-[#dc2626]',
    text: 'text-[#dc2626]',
    label: 'No Aprobada',
  },
  cancelled: {
    bg: 'bg-[#6b7280]',
    text: 'text-[#6b7280]',
    label: 'Cancelada',
  },
  active: {
    bg: 'bg-[#10b981]',
    text: 'text-[#10b981]',
    label: 'Activo',
  },
  inactive: {
    bg: 'bg-[#6b7280]',
    text: 'text-[#6b7280]',
    label: 'Inactivo',
  },
};

export const SIMILARITY_THRESHOLDS = {
  available: 40, // Below this is considered available
  warning: 70,   // Between 40-70 needs review
  conflict: 70,  // Above this is a conflict
};

export const CERTIFICATE_VALIDITY_YEARS = 5;
export const EXPIRY_WARNING_DAYS = 90; // Show warning 90 days before expiry
