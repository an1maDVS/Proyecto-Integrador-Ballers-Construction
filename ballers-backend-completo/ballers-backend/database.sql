-- =============================================
-- BASE DE DATOS: ballers_construction_db
-- =============================================

CREATE DATABASE IF NOT EXISTS ballers_construction_db
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE ballers_construction_db;

-- ─── TABLA BASE: usuarios ───────────────────
CREATE TABLE IF NOT EXISTS usuarios (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    nombre      VARCHAR(100)  NOT NULL,
    apellido    VARCHAR(100)  NOT NULL,
    correo      VARCHAR(150)  NOT NULL UNIQUE,
    telefono    VARCHAR(20),
    direccion   VARCHAR(200),
    usuario     VARCHAR(100)  NOT NULL UNIQUE,
    contrasena  VARCHAR(255)  NOT NULL,
    rol         VARCHAR(50)   NOT NULL,
    activo      BOOLEAN       NOT NULL DEFAULT TRUE
);

-- ─── TABLA: clientes ────────────────────────
CREATE TABLE IF NOT EXISTS clientes (
    usuario_id              INT PRIMARY KEY,
    tipo_documento          VARCHAR(30),
    numero_documento        VARCHAR(30),
    fecha_registro          VARCHAR(30),
    tipo_cliente            VARCHAR(50),
    proyecto_interesado     VARCHAR(200),
    presupuesto_estimado    DOUBLE,
    forma_pago_preferida    VARCHAR(50),
    cliente_frecuente       BOOLEAN DEFAULT FALSE,
    estado_solicitud        VARCHAR(50) DEFAULT 'Pendiente',
    comentarios             TEXT,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

-- ─── TABLA: empleados ───────────────────────
CREATE TABLE IF NOT EXISTS empleados (
    usuario_id          INT PRIMARY KEY,
    cargo               VARCHAR(100),
    salario             DOUBLE,
    tipo_contrato       VARCHAR(50),
    fecha_ingreso       VARCHAR(30),
    area                VARCHAR(100),
    nivel_estudio       VARCHAR(80),
    experiencia_anios   INT,
    jefe_inmediato      VARCHAR(100),
    horario             VARCHAR(80),
    eps                 VARCHAR(100),
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

-- ─── TABLA: administradores ─────────────────
CREATE TABLE IF NOT EXISTS administradores (
    usuario_id                      INT PRIMARY KEY,
    nivel_acceso                    VARCHAR(50),
    fecha_registro                  VARCHAR(30),
    area_encargada                  VARCHAR(100),
    cantidad_usuarios_gestionados   INT,
    permisos_especiales             VARCHAR(200),
    acceso_total_sistema            BOOLEAN DEFAULT TRUE,
    horario_trabajo                 VARCHAR(80),
    ultima_sesion                   VARCHAR(50),
    codigo_empleado                 VARCHAR(50),
    observaciones                   TEXT,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

-- ─── TABLA: gerentes ────────────────────────
CREATE TABLE IF NOT EXISTS gerentes (
    usuario_id                  INT PRIMARY KEY,
    area                        VARCHAR(100),
    nivel_jerarquico            VARCHAR(50),
    proyectos_supervisados      INT,
    presupuesto_asignado        DOUBLE,
    fecha_inicio_cargo          VARCHAR(30),
    tipo_contrato               VARCHAR(50),
    departamento                VARCHAR(100),
    sede                        VARCHAR(100),
    horario_trabajo             VARCHAR(80),
    disponible_viajes           BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

-- ─── TABLA: proyectos ───────────────────────
CREATE TABLE IF NOT EXISTS proyectos (
    id                  INT AUTO_INCREMENT PRIMARY KEY,
    nombre              VARCHAR(200) NOT NULL,
    ubicacion           VARCHAR(200),
    progreso            INT          NOT NULL DEFAULT 0,
    descripcion         TEXT,
    estado              VARCHAR(50)  DEFAULT 'En progreso',
    fecha_inicio        VARCHAR(30),
    fecha_fin_estimada  VARCHAR(30),
    presupuesto_total   DOUBLE,
    gerente_encargado   VARCHAR(100)
);

-- ─── TABLA: cotizaciones ────────────────────
CREATE TABLE IF NOT EXISTS cotizaciones (
    id               INT AUTO_INCREMENT PRIMARY KEY,
    nombre           VARCHAR(150) NOT NULL,
    email            VARCHAR(150) NOT NULL,
    telefono         VARCHAR(20),
    tipo             VARCHAR(50),
    descripcion      TEXT,
    estado           VARCHAR(50)  DEFAULT 'Pendiente',
    fecha_solicitud  DATETIME     DEFAULT CURRENT_TIMESTAMP
);

-- =============================================
-- DATOS INICIALES
-- =============================================

-- Administrador por defecto
INSERT INTO usuarios (nombre, apellido, correo, telefono, direccion, usuario, contrasena, rol, activo)
VALUES ('Admin', 'Ballers', 'admin@ballers.com', '3001234567', 'Bogotá', 'admin', 'ballers123', 'Administrador', TRUE);

INSERT INTO administradores (usuario_id, nivel_acceso, fecha_registro, area_encargada, acceso_total_sistema, codigo_empleado)
VALUES (LAST_INSERT_ID(), 'Total', CURDATE(), 'Sistemas', TRUE, 'ADM-001');
