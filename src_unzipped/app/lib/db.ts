/**
 * Capa de servicio que refleja el schema de base de datos.
 * Actualmente persiste en localStorage.
 * Para conectar un backend real, reemplaza las funciones con fetch() a tu API.
 *
 * Schema:
 *   Usuarios, Tipos, Empresas, Anexos, Rol, Permiso, Rol_Permiso,
 *   Privilegio, Privilegio_Permiso, Solicitud, Marcas
 */

// ── Tipos (interfaces que replican las tablas) ───────────────────────────────

export interface Tipo {
  id_tipos: number;
  nombre: string;
}

export interface Empresa {
  id_empresa: number;
  nombre: string;
  contacto: string;
  localidad: string;
  correo: string;
}

export interface Rol {
  id_rol: number;
  nombre: string;
  id_empresa: number;
}

export interface Permiso {
  id_permiso: number;
  nombre: string;
}

export interface RolPermiso {
  id_rol: number;
  id_permiso: number;
}

export interface Privilegio {
  id_privilegio: number;
  nombre: string;
}

export interface PrivilegioPermiso {
  id_privilegio: number;
  id_permiso: number;
}

export interface Usuario {
  id_usuario: number;
  nombre: string;
  correo: string;
  contrasena: string;
  telefono: string;
  rut: string;
  id_rol: number;
  id_empresa: number;
  id_tipos: number;
}

export interface Anexo {
  id_anexos: number;
  rut: string;
  rut_representante: string;
  cedula_representante: string;
  registro_oficial: string;
  camara_de_comercio: string;
}

export interface Solicitud {
  codigo_solicitud: number;
  imagen: string;
  fecha_solicitud: string;
  fecha_vencimiento: string;
  descripcion: string;
  estado: "en_proceso" | "aprobada" | "no_aprobada" | "cancelada";
  id_empresa: number;
  id_anexos: number;
}

export interface Marca {
  id_marcas: number;
  img: string;
  direccion_notificacion: string;
  palabra_clave: string;
  correo: string;
  telefono: string;
  fecha: string;
  atendido_por: number;
  representante: number;
  codigo_solicitud: number;
  id_empresa: number;
  estado: string;
}

// ── Datos iniciales (seed) ───────────────────────────────────────────────────

const seed = {
  tipos: [
    { id_tipos: 1, nombre: "Administrador" },
    { id_tipos: 2, nombre: "Analista Jurídico" },
    { id_tipos: 3, nombre: "Cliente" },
  ] as Tipo[],

  empresas: [
    { id_empresa: 1, nombre: "Tech Solutions S.A.S", contacto: "+57 300 1234567", localidad: "Bogotá", correo: "contacto@techsolutions.com" },
    { id_empresa: 2, nombre: "Innovar Colombia Ltda", contacto: "+57 310 9876543", localidad: "Medellín", correo: "info@innovar.com.co" },
    { id_empresa: 3, nombre: "Distribuidora El Sol", contacto: "+57 320 5551234", localidad: "Cali", correo: "ventas@elsol.com" },
    { id_empresa: 4, nombre: "Servicios Integrales JM", contacto: "+57 315 4445678", localidad: "Barranquilla", correo: "servicios@jm.com" },
    { id_empresa: 5, nombre: "HEYDY CODE ACADEMY SAS", contacto: "+57 301 0000001", localidad: "Bogotá", correo: "admin@heydycode.com" },
  ] as Empresa[],

  roles: [
    { id_rol: 1, nombre: "Administrador", id_empresa: 5 },
    { id_rol: 2, nombre: "Analista Jurídico", id_empresa: 5 },
    { id_rol: 3, nombre: "Cliente", id_empresa: 1 },
  ] as Rol[],

  permisos: [
    { id_permiso: 1, nombre: "Ver Usuarios" },
    { id_permiso: 2, nombre: "Crear Usuarios" },
    { id_permiso: 3, nombre: "Editar Usuarios" },
    { id_permiso: 4, nombre: "Eliminar Usuarios" },
    { id_permiso: 5, nombre: "Ver Empresas" },
    { id_permiso: 6, nombre: "Crear Empresas" },
    { id_permiso: 7, nombre: "Editar Empresas" },
    { id_permiso: 8, nombre: "Eliminar Empresas" },
    { id_permiso: 9, nombre: "Ver Solicitudes" },
    { id_permiso: 10, nombre: "Crear Solicitudes" },
    { id_permiso: 11, nombre: "Editar Solicitudes" },
    { id_permiso: 12, nombre: "Eliminar Solicitudes" },
    { id_permiso: 13, nombre: "Ver Marcas" },
    { id_permiso: 14, nombre: "Crear Marcas" },
    { id_permiso: 15, nombre: "Editar Marcas" },
    { id_permiso: 16, nombre: "Eliminar Marcas" },
    { id_permiso: 17, nombre: "Ver Roles" },
    { id_permiso: 18, nombre: "Gestionar Roles" },
  ] as Permiso[],

  rol_permiso: [
    // Administrador — todos los permisos
    ...[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18].map(p => ({ id_rol: 1, id_permiso: p })),
    // Analista — ver y editar casi todo, no eliminar
    ...[1,5,7,9,10,11,13,14,15,17].map(p => ({ id_rol: 2, id_permiso: p })),
    // Cliente — solo ver y crear solicitudes/marcas
    ...[9,10,13,14].map(p => ({ id_rol: 3, id_permiso: p })),
  ] as RolPermiso[],

  usuarios: [
    { id_usuario: 1, nombre: "Ana García", correo: "ana.garcia@heydycode.com", contrasena: "hashed", telefono: "+57 300 1111111", rut: "12345678-9", id_rol: 1, id_empresa: 5, id_tipos: 1 },
    { id_usuario: 2, nombre: "Carlos Ruiz", correo: "carlos.ruiz@heydycode.com", contrasena: "hashed", telefono: "+57 310 2222222", rut: "98765432-1", id_rol: 2, id_empresa: 5, id_tipos: 2 },
    { id_usuario: 3, nombre: "María López", correo: "maria.lopez@techsolutions.com", contrasena: "hashed", telefono: "+57 320 3333333", rut: "11223344-5", id_rol: 3, id_empresa: 1, id_tipos: 3 },
    { id_usuario: 4, nombre: "Juan Pérez", correo: "juan.perez@innovar.com.co", contrasena: "hashed", telefono: "+57 315 4444444", rut: "55667788-9", id_rol: 3, id_empresa: 2, id_tipos: 3 },
  ] as Usuario[],

  anexos: [] as Anexo[],

  solicitudes: [
    { codigo_solicitud: 1, imagen: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=200&h=200&fit=crop", fecha_solicitud: "2025-01-15", fecha_vencimiento: "2026-01-15", descripcion: "Sello circular con estrella", estado: "en_proceso", id_empresa: 1, id_anexos: 0 },
    { codigo_solicitud: 2, imagen: "https://images.unsplash.com/photo-1614624532983-4ce03382d63d?w=200&h=200&fit=crop", fecha_solicitud: "2025-02-20", fecha_vencimiento: "2026-02-20", descripcion: "Marca comercial premium", estado: "aprobada", id_empresa: 2, id_anexos: 0 },
    { codigo_solicitud: 3, imagen: "https://images.unsplash.com/photo-1635322966219-b75ed372eb01?w=200&h=200&fit=crop", fecha_solicitud: "2025-03-10", fecha_vencimiento: "2026-03-10", descripcion: "Logotipo empresarial", estado: "no_aprobada", id_empresa: 1, id_anexos: 0 },
    { codigo_solicitud: 4, imagen: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=200&h=200&fit=crop", fecha_solicitud: "2025-04-05", fecha_vencimiento: "2026-04-05", descripcion: "Sello de calidad", estado: "cancelada", id_empresa: 3, id_anexos: 0 },
  ] as Solicitud[],

  marcas: [
    { id_marcas: 1, img: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=200&h=200&fit=crop", direccion_notificacion: "Calle 123 #45-67, Bogotá", palabra_clave: "TechSeal", correo: "marca@techsolutions.com", telefono: "+57 300 1234567", fecha: "2025-01-15", atendido_por: 2, representante: 3, codigo_solicitud: 2, id_empresa: 2, estado: "aprobada" },
    { id_marcas: 2, img: "https://images.unsplash.com/photo-1614624532983-4ce03382d63d?w=200&h=200&fit=crop", direccion_notificacion: "Carrera 50 #20-10, Medellín", palabra_clave: "InnovarMark", correo: "marca@innovar.com.co", telefono: "+57 310 9876543", fecha: "2025-02-20", atendido_por: 2, representante: 4, codigo_solicitud: 2, id_empresa: 2, estado: "aprobada" },
  ] as Marca[],
};

// ── LocalStorage helpers ─────────────────────────────────────────────────────

function load<T>(key: string, fallback: T[]): T[] {
  try {
    const raw = localStorage.getItem(`sellos_db_${key}`);
    if (raw) return JSON.parse(raw) as T[];
  } catch {}
  // First load: seed the data
  localStorage.setItem(`sellos_db_${key}`, JSON.stringify(fallback));
  return fallback;
}

function save<T>(key: string, data: T[]): void {
  localStorage.setItem(`sellos_db_${key}`, JSON.stringify(data));
}

function nextId<T extends Record<string, any>>(items: T[], idField: string): number {
  return items.length > 0 ? Math.max(...items.map(i => i[idField])) + 1 : 1;
}

// ── API de Tipos ─────────────────────────────────────────────────────────────

export const TiposService = {
  getAll: (): Tipo[] => load("tipos", seed.tipos),
};

// ── API de Empresas ──────────────────────────────────────────────────────────

export const EmpresasService = {
  getAll: (): Empresa[] => load("empresas", seed.empresas),
  getById: (id: number): Empresa | undefined => load<Empresa>("empresas", seed.empresas).find(e => e.id_empresa === id),
  create: (data: Omit<Empresa, "id_empresa">): Empresa => {
    const items = load<Empresa>("empresas", seed.empresas);
    const nuevo = { ...data, id_empresa: nextId(items, "id_empresa") };
    save("empresas", [...items, nuevo]);
    return nuevo;
  },
  update: (id: number, data: Partial<Empresa>): Empresa | null => {
    const items = load<Empresa>("empresas", seed.empresas);
    const idx = items.findIndex(e => e.id_empresa === id);
    if (idx === -1) return null;
    items[idx] = { ...items[idx], ...data };
    save("empresas", items);
    return items[idx];
  },
  delete: (id: number): boolean => {
    const items = load<Empresa>("empresas", seed.empresas);
    const filtered = items.filter(e => e.id_empresa !== id);
    save("empresas", filtered);
    return filtered.length < items.length;
  },
};

// ── API de Roles ─────────────────────────────────────────────────────────────

export const RolesService = {
  getAll: (): Rol[] => load("roles", seed.roles),
  getById: (id: number): Rol | undefined => load<Rol>("roles", seed.roles).find(r => r.id_rol === id),
  create: (data: Omit<Rol, "id_rol">): Rol => {
    const items = load<Rol>("roles", seed.roles);
    const nuevo = { ...data, id_rol: nextId(items, "id_rol") };
    save("roles", [...items, nuevo]);
    return nuevo;
  },
  update: (id: number, data: Partial<Rol>): Rol | null => {
    const items = load<Rol>("roles", seed.roles);
    const idx = items.findIndex(r => r.id_rol === id);
    if (idx === -1) return null;
    items[idx] = { ...items[idx], ...data };
    save("roles", items);
    return items[idx];
  },
  // Permisos del rol
  getPermisos: (id_rol: number): Permiso[] => {
    const rp = load<RolPermiso>("rol_permiso", seed.rol_permiso).filter(x => x.id_rol === id_rol);
    const permisos = load<Permiso>("permisos", seed.permisos);
    return rp.map(x => permisos.find(p => p.id_permiso === x.id_permiso)!).filter(Boolean);
  },
  setPermisos: (id_rol: number, permiso_ids: number[]): void => {
    const rp = load<RolPermiso>("rol_permiso", seed.rol_permiso).filter(x => x.id_rol !== id_rol);
    const nuevos = permiso_ids.map(id_permiso => ({ id_rol, id_permiso }));
    save("rol_permiso", [...rp, ...nuevos]);
  },
};

// ── API de Permisos ──────────────────────────────────────────────────────────

export const PermisosService = {
  getAll: (): Permiso[] => load("permisos", seed.permisos),
};

// ── API de Usuarios ──────────────────────────────────────────────────────────

export const UsuariosService = {
  getAll: (): Usuario[] => load("usuarios", seed.usuarios),
  getById: (id: number): Usuario | undefined => load<Usuario>("usuarios", seed.usuarios).find(u => u.id_usuario === id),
  getByCorreo: (correo: string): Usuario | undefined => load<Usuario>("usuarios", seed.usuarios).find(u => u.correo === correo),
  create: (data: Omit<Usuario, "id_usuario">): Usuario => {
    const items = load<Usuario>("usuarios", seed.usuarios);
    const nuevo = { ...data, id_usuario: nextId(items, "id_usuario") };
    save("usuarios", [...items, nuevo]);
    return nuevo;
  },
  update: (id: number, data: Partial<Usuario>): Usuario | null => {
    const items = load<Usuario>("usuarios", seed.usuarios);
    const idx = items.findIndex(u => u.id_usuario === id);
    if (idx === -1) return null;
    items[idx] = { ...items[idx], ...data };
    save("usuarios", items);
    return items[idx];
  },
  delete: (id: number): boolean => {
    const items = load<Usuario>("usuarios", seed.usuarios);
    const filtered = items.filter(u => u.id_usuario !== id);
    save("usuarios", filtered);
    return filtered.length < items.length;
  },
  login: (correo: string, _contrasena: string): Usuario | null => {
    // En producción: comparar hash
    return load<Usuario>("usuarios", seed.usuarios).find(u => u.correo === correo) ?? null;
  },
};

// ── API de Anexos ────────────────────────────────────────────────────────────

export const AnexosService = {
  getAll: (): Anexo[] => load("anexos", seed.anexos),
  create: (data: Omit<Anexo, "id_anexos">): Anexo => {
    const items = load<Anexo>("anexos", seed.anexos);
    const nuevo = { ...data, id_anexos: nextId(items, "id_anexos") };
    save("anexos", [...items, nuevo]);
    return nuevo;
  },
};

// ── API de Solicitudes ───────────────────────────────────────────────────────

export const SolicitudesService = {
  getAll: (): Solicitud[] => load("solicitudes", seed.solicitudes),
  getById: (id: number): Solicitud | undefined => load<Solicitud>("solicitudes", seed.solicitudes).find(s => s.codigo_solicitud === id),
  getByEmpresa: (id_empresa: number): Solicitud[] => load<Solicitud>("solicitudes", seed.solicitudes).filter(s => s.id_empresa === id_empresa),
  create: (data: Omit<Solicitud, "codigo_solicitud">): Solicitud => {
    const items = load<Solicitud>("solicitudes", seed.solicitudes);
    const nuevo = { ...data, codigo_solicitud: nextId(items, "codigo_solicitud") };
    save("solicitudes", [...items, nuevo]);
    return nuevo;
  },
  updateEstado: (id: number, estado: Solicitud["estado"]): Solicitud | null => {
    const items = load<Solicitud>("solicitudes", seed.solicitudes);
    const idx = items.findIndex(s => s.codigo_solicitud === id);
    if (idx === -1) return null;
    items[idx] = { ...items[idx], estado };
    save("solicitudes", items);
    return items[idx];
  },
  delete: (id: number): boolean => {
    const items = load<Solicitud>("solicitudes", seed.solicitudes);
    const filtered = items.filter(s => s.codigo_solicitud !== id);
    save("solicitudes", filtered);
    return filtered.length < items.length;
  },
  // Estadísticas para el dashboard
  stats: () => {
    const all = load<Solicitud>("solicitudes", seed.solicitudes);
    return {
      en_proceso:   all.filter(s => s.estado === "en_proceso").length,
      aprobada:     all.filter(s => s.estado === "aprobada").length,
      no_aprobada:  all.filter(s => s.estado === "no_aprobada").length,
      cancelada:    all.filter(s => s.estado === "cancelada").length,
      total:        all.length,
    };
  },
};

// ── API de Marcas ────────────────────────────────────────────────────────────

export const MarcasService = {
  getAll: (): Marca[] => load("marcas", seed.marcas),
  getById: (id: number): Marca | undefined => load<Marca>("marcas", seed.marcas).find(m => m.id_marcas === id),
  getBySolicitud: (codigo: number): Marca | undefined => load<Marca>("marcas", seed.marcas).find(m => m.codigo_solicitud === codigo),
  getByEmpresa: (id_empresa: number): Marca[] => load<Marca>("marcas", seed.marcas).filter(m => m.id_empresa === id_empresa),
  create: (data: Omit<Marca, "id_marcas">): Marca => {
    const items = load<Marca>("marcas", seed.marcas);
    const nuevo = { ...data, id_marcas: nextId(items, "id_marcas") };
    save("marcas", [...items, nuevo]);
    return nuevo;
  },
  update: (id: number, data: Partial<Marca>): Marca | null => {
    const items = load<Marca>("marcas", seed.marcas);
    const idx = items.findIndex(m => m.id_marcas === id);
    if (idx === -1) return null;
    items[idx] = { ...items[idx], ...data };
    save("marcas", items);
    return items[idx];
  },
  updateEstado: (id: number, estado: string): Marca | null => {
    return MarcasService.update(id, { estado });
  },
};

// ── Helper: resetear toda la BD (útil para testing) ─────────────────────────

export function resetDB(): void {
  ["tipos","empresas","roles","permisos","rol_permiso","usuarios","anexos","solicitudes","marcas"]
    .forEach(k => localStorage.removeItem(`sellos_db_${k}`));
}
