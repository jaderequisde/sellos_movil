// Mock data for the Sellos system

export type RequestStatus = 'pending' | 'approved' | 'rejected' | 'cancelled';

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive';
  createdAt: string;
}

export interface Company {
  id: string;
  name: string;
  legalId: string;
  email: string;
  phone: string;
  address: string;
  requestCount: number;
  status: 'active' | 'inactive';
}

export interface Seal {
  id: string;
  name: string;
  imageUrl: string;
  companyId: string;
  companyName: string;
  status: RequestStatus;
  registrationDate: string;
  expiryDate: string;
  certificateNumber?: string;
}

export interface Request {
  id: string;
  sealName: string;
  sealImage: string;
  companyId: string;
  companyName: string;
  status: RequestStatus;
  similarity: number;
  createdAt: string;
  updatedAt: string;
  expiryDate: string;
  timeline: {
    status: RequestStatus;
    date: string;
    description: string;
  }[];
}

export interface Role {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive';
  permissions: {
    module: string;
    canView: boolean;
    canCreate: boolean;
    canEdit: boolean;
    canDelete: boolean;
  }[];
}

export const mockUsers: User[] = [
  { id: '1', name: 'Ana García', email: 'ana.garcia@heydycode.com', role: 'Administrador', status: 'active', createdAt: '2025-01-15' },
  { id: '2', name: 'Carlos Ruiz', email: 'carlos.ruiz@heydycode.com', role: 'Analista Jurídico', status: 'active', createdAt: '2025-02-20' },
  { id: '3', name: 'María López', email: 'maria.lopez@cliente.com', role: 'Cliente', status: 'active', createdAt: '2025-03-10' },
  { id: '4', name: 'Juan Pérez', email: 'juan.perez@empresa.com', role: 'Cliente', status: 'inactive', createdAt: '2024-11-05' },
];

export const mockCompanies: Company[] = [
  { id: '1', name: 'Tech Solutions S.A.S', legalId: '900.123.456-7', email: 'contacto@techsolutions.com', phone: '+57 300 1234567', address: 'Calle 100 #15-20, Bogotá', requestCount: 25, status: 'active' },
  { id: '2', name: 'Innovar Colombia Ltda', legalId: '800.987.654-3', email: 'info@innovarcol.com', phone: '+57 310 9876543', address: 'Carrera 7 #32-40, Medellín', requestCount: 18, status: 'active' },
  { id: '3', name: 'Distribuidora El Sol', legalId: '700.555.444-1', email: 'ventas@elsol.com', phone: '+57 320 5554444', address: 'Av. 5 #12-30, Cali', requestCount: 12, status: 'active' },
  { id: '4', name: 'Servicios Integrales JM', legalId: '600.333.222-9', email: 'contacto@jmservicios.com', phone: '+57 315 3332222', address: 'Calle 45 #23-10, Barranquilla', requestCount: 8, status: 'inactive' },
];

export const mockSeals: Seal[] = [
  { id: '1', name: 'TechSolutions Pro', imageUrl: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=200&h=200&fit=crop', companyId: '1', companyName: 'Tech Solutions S.A.S', status: 'approved', registrationDate: '2024-06-15', expiryDate: '2029-06-15', certificateNumber: 'CERT-2024-001' },
  { id: '2', name: 'Innovar Logo', imageUrl: 'https://images.unsplash.com/photo-1614624532983-4ce03382d63d?w=200&h=200&fit=crop', companyId: '2', companyName: 'Innovar Colombia Ltda', status: 'approved', registrationDate: '2024-08-22', expiryDate: '2029-08-22', certificateNumber: 'CERT-2024-002' },
  { id: '3', name: 'El Sol Distribuciones', imageUrl: 'https://images.unsplash.com/photo-1635322966219-b75ed372eb01?w=200&h=200&fit=crop', companyId: '3', companyName: 'Distribuidora El Sol', status: 'pending', registrationDate: '2026-05-10', expiryDate: '2031-05-10' },
];

export const mockRequests: Request[] = [
  {
    id: '1',
    sealName: 'TechNova Innovation',
    sealImage: 'https://images.unsplash.com/photo-1635322966219-b75ed372eb01?w=200&h=200&fit=crop',
    companyId: '1',
    companyName: 'Tech Solutions S.A.S',
    status: 'pending',
    similarity: 15,
    createdAt: '2026-06-10',
    updatedAt: '2026-06-15',
    expiryDate: '2031-06-10',
    timeline: [
      { status: 'pending', date: '2026-06-10', description: 'Solicitud recibida y en revisión inicial' },
      { status: 'pending', date: '2026-06-12', description: 'Análisis de similitud completado (15% similar)' },
    ]
  },
  {
    id: '2',
    sealName: 'Distribuciones Premium',
    sealImage: 'https://images.unsplash.com/photo-1614624532983-4ce03382d63d?w=200&h=200&fit=crop',
    companyId: '2',
    companyName: 'Innovar Colombia Ltda',
    status: 'approved',
    similarity: 8,
    createdAt: '2026-05-20',
    updatedAt: '2026-06-05',
    expiryDate: '2031-05-20',
    timeline: [
      { status: 'pending', date: '2026-05-20', description: 'Solicitud recibida y en revisión inicial' },
      { status: 'pending', date: '2026-05-22', description: 'Análisis de similitud completado (8% similar)' },
      { status: 'approved', date: '2026-06-05', description: 'Solicitud aprobada - Certificado emitido' },
    ]
  },
  {
    id: '3',
    sealName: 'Global Trade Mark',
    sealImage: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=200&h=200&fit=crop',
    companyId: '3',
    companyName: 'Distribuidora El Sol',
    status: 'rejected',
    similarity: 87,
    createdAt: '2026-04-15',
    updatedAt: '2026-04-25',
    expiryDate: '',
    timeline: [
      { status: 'pending', date: '2026-04-15', description: 'Solicitud recibida y en revisión inicial' },
      { status: 'pending', date: '2026-04-18', description: 'Análisis de similitud completado (87% similar)' },
      { status: 'rejected', date: '2026-04-25', description: 'Solicitud rechazada - Alta similitud con marca existente' },
    ]
  },
  {
    id: '4',
    sealName: 'Express Solutions',
    sealImage: 'https://images.unsplash.com/photo-1635322966219-b75ed372eb01?w=200&h=200&fit=crop',
    companyId: '1',
    companyName: 'Tech Solutions S.A.S',
    status: 'cancelled',
    similarity: 25,
    createdAt: '2026-03-10',
    updatedAt: '2026-03-20',
    expiryDate: '',
    timeline: [
      { status: 'pending', date: '2026-03-10', description: 'Solicitud recibida y en revisión inicial' },
      { status: 'cancelled', date: '2026-03-20', description: 'Solicitud cancelada por el cliente' },
    ]
  },
];

export const mockRoles: Role[] = [
  {
    id: '1',
    name: 'Administrador',
    description: 'Acceso completo al sistema',
    status: 'active',
    permissions: [
      { module: 'Usuarios', canView: true, canCreate: true, canEdit: true, canDelete: true },
      { module: 'Empresas', canView: true, canCreate: true, canEdit: true, canDelete: true },
      { module: 'Solicitudes', canView: true, canCreate: true, canEdit: true, canDelete: true },
      { module: 'Sellos', canView: true, canCreate: true, canEdit: true, canDelete: true },
      { module: 'Roles', canView: true, canCreate: true, canEdit: true, canDelete: true },
    ]
  },
  {
    id: '2',
    name: 'Analista Jurídico',
    description: 'Gestión de solicitudes y validación de sellos',
    status: 'active',
    permissions: [
      { module: 'Usuarios', canView: true, canCreate: false, canEdit: false, canDelete: false },
      { module: 'Empresas', canView: true, canCreate: false, canEdit: true, canDelete: false },
      { module: 'Solicitudes', canView: true, canCreate: true, canEdit: true, canDelete: false },
      { module: 'Sellos', canView: true, canCreate: true, canEdit: true, canDelete: false },
      { module: 'Roles', canView: true, canCreate: false, canEdit: false, canDelete: false },
    ]
  },
  {
    id: '3',
    name: 'Cliente',
    description: 'Acceso limitado para clientes externos',
    status: 'active',
    permissions: [
      { module: 'Usuarios', canView: false, canCreate: false, canEdit: false, canDelete: false },
      { module: 'Empresas', canView: false, canCreate: false, canEdit: false, canDelete: false },
      { module: 'Solicitudes', canView: true, canCreate: true, canEdit: false, canDelete: false },
      { module: 'Sellos', canView: true, canCreate: false, canEdit: false, canDelete: false },
      { module: 'Roles', canView: false, canCreate: false, canEdit: false, canDelete: false },
    ]
  },
];

export const dashboardStats = {
  pending: 15,
  approved: 42,
  rejected: 8,
  cancelled: 5,
  topClients: [
    { name: 'Tech Solutions S.A.S', requests: 25 },
    { name: 'Innovar Colombia Ltda', requests: 18 },
    { name: 'Distribuidora El Sol', requests: 12 },
    { name: 'Servicios Integrales JM', requests: 8 },
    { name: 'Comercial Andina', requests: 7 },
    { name: 'Tecnología Digital', requests: 6 },
    { name: 'Importadora Nacional', requests: 5 },
    { name: 'Grupo Empresarial XYZ', requests: 4 },
    { name: 'Logística Total', requests: 3 },
    { name: 'Marketing Pro', requests: 2 },
  ],
  monthlyTrend: [
    { month: 'Ene', requests: 8 },
    { month: 'Feb', requests: 12 },
    { month: 'Mar', requests: 10 },
    { month: 'Abr', requests: 15 },
    { month: 'May', requests: 18 },
    { month: 'Jun', requests: 7 },
  ]
};
