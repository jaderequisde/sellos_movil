-- ============================================================
-- Schema: Sistema de Gestión de Sellos y Marcas
-- HEYDY CODE ACADEMY SAS
-- ============================================================

CREATE TABLE Tipos (
  id_tipos    SERIAL PRIMARY KEY,
  nombre      VARCHAR(100) NOT NULL
);

CREATE TABLE Empresas (
  id_empresa  SERIAL PRIMARY KEY,
  nombre      VARCHAR(200) NOT NULL,
  contacto    VARCHAR(100),
  localidad   VARCHAR(150),
  correo      VARCHAR(150)
);

CREATE TABLE Rol (
  id_rol      SERIAL PRIMARY KEY,
  nombre      VARCHAR(100) NOT NULL,
  id_empresa  INT REFERENCES Empresas(id_empresa)
);

CREATE TABLE Permiso (
  id_permiso  SERIAL PRIMARY KEY,
  nombre      VARCHAR(150) NOT NULL
);

CREATE TABLE Rol_Permiso (
  id_rol      INT REFERENCES Rol(id_rol) ON DELETE CASCADE,
  id_permiso  INT REFERENCES Permiso(id_permiso) ON DELETE CASCADE,
  PRIMARY KEY (id_rol, id_permiso)
);

CREATE TABLE Privilegio (
  id_privilegio SERIAL PRIMARY KEY,
  nombre        VARCHAR(150) NOT NULL
);

CREATE TABLE Privilegio_Permiso (
  id_privilegio INT REFERENCES Privilegio(id_privilegio) ON DELETE CASCADE,
  id_permiso    INT REFERENCES Permiso(id_permiso) ON DELETE CASCADE,
  PRIMARY KEY (id_privilegio, id_permiso)
);

CREATE TABLE Usuarios (
  id_usuario  SERIAL PRIMARY KEY,
  nombre      VARCHAR(200) NOT NULL,
  correo      VARCHAR(150) UNIQUE NOT NULL,
  contrasena  VARCHAR(255) NOT NULL,
  telefono    VARCHAR(20),
  rut         VARCHAR(20) UNIQUE,
  id_rol      INT REFERENCES Rol(id_rol),
  id_empresa  INT REFERENCES Empresas(id_empresa),
  id_tipos    INT REFERENCES Tipos(id_tipos)
);

CREATE TABLE Anexos (
  id_anexos             SERIAL PRIMARY KEY,
  rut                   VARCHAR(255),
  rut_representante     VARCHAR(255),
  cedula_representante  VARCHAR(255),
  registro_oficial      VARCHAR(255),
  camara_de_comercio    VARCHAR(255)
);

CREATE TABLE Solicitud (
  codigo_solicitud  SERIAL PRIMARY KEY,
  imagen            TEXT,
  fecha_solicitud   TIMESTAMP DEFAULT NOW(),
  fecha_vencimiento TIMESTAMP,
  descripcion       VARCHAR(500),
  estado            VARCHAR(50) CHECK (estado IN ('en_proceso','aprobada','no_aprobada','cancelada')),
  id_empresa        INT REFERENCES Empresas(id_empresa),
  id_anexos         INT REFERENCES Anexos(id_anexos)
);

CREATE TABLE Marcas (
  id_marcas               SERIAL PRIMARY KEY,
  img                     VARCHAR(255),
  direccion_notificacion  VARCHAR(300),
  palabra_clave           VARCHAR(200),
  correo                  VARCHAR(150),
  telefono                VARCHAR(20),
  fecha                   TIMESTAMP DEFAULT NOW(),
  atendido_por            INT REFERENCES Usuarios(id_usuario),
  representante           INT REFERENCES Usuarios(id_usuario),
  codigo_solicitud        INT REFERENCES Solicitud(codigo_solicitud),
  id_empresa              INT REFERENCES Empresas(id_empresa),
  estado                  VARCHAR(50)
);

-- ── Datos iniciales ──────────────────────────────────────────

INSERT INTO Tipos (nombre) VALUES ('Administrador'), ('Analista Jurídico'), ('Cliente');

INSERT INTO Empresas (nombre, contacto, localidad, correo) VALUES
  ('Tech Solutions S.A.S',    '+57 300 1234567', 'Bogotá',       'contacto@techsolutions.com'),
  ('Innovar Colombia Ltda',   '+57 310 9876543', 'Medellín',     'info@innovar.com.co'),
  ('Distribuidora El Sol',    '+57 320 5551234', 'Cali',         'ventas@elsol.com'),
  ('Servicios Integrales JM', '+57 315 4445678', 'Barranquilla', 'servicios@jm.com'),
  ('HEYDY CODE ACADEMY SAS',  '+57 301 0000001', 'Bogotá',       'admin@heydycode.com');

INSERT INTO Rol (nombre, id_empresa) VALUES
  ('Administrador',    5),
  ('Analista Jurídico',5),
  ('Cliente',          1);

INSERT INTO Permiso (nombre) VALUES
  ('Ver Usuarios'),('Crear Usuarios'),('Editar Usuarios'),('Eliminar Usuarios'),
  ('Ver Empresas'),('Crear Empresas'),('Editar Empresas'),('Eliminar Empresas'),
  ('Ver Solicitudes'),('Crear Solicitudes'),('Editar Solicitudes'),('Eliminar Solicitudes'),
  ('Ver Marcas'),('Crear Marcas'),('Editar Marcas'),('Eliminar Marcas'),
  ('Ver Roles'),('Gestionar Roles');

-- Administrador: todos los permisos
INSERT INTO Rol_Permiso (id_rol, id_permiso)
  SELECT 1, id_permiso FROM Permiso;

-- Analista: permisos limitados
INSERT INTO Rol_Permiso (id_rol, id_permiso) VALUES
  (2,1),(2,5),(2,7),(2,9),(2,10),(2,11),(2,13),(2,14),(2,15),(2,17);

-- Cliente: solo ver/crear solicitudes y marcas
INSERT INTO Rol_Permiso (id_rol, id_permiso) VALUES
  (3,9),(3,10),(3,13),(3,14);
