create database PIS
USE PIS

CREATE TABLE roles (
    id INT PRIMARY KEY,
    descripcion VARCHAR(255)
);

CREATE TABLE permisos (
    id INT PRIMARY KEY,
    descripcion VARCHAR(255)
);

CREATE TABLE roles_permisos (
    rol INT,
    permiso INT,
    PRIMARY KEY (rol, permiso),
    FOREIGN KEY (rol) REFERENCES roles(id),
    FOREIGN KEY (permiso) REFERENCES permisos(id)
);

CREATE TABLE usuarios (
    carne VARCHAR(20) PRIMARY KEY,
    nombre VARCHAR(255),
    apellido VARCHAR(255),
    email VARCHAR(255),
    contrasena VARCHAR(255),
    rol INT,
    FOREIGN KEY (rol) REFERENCES roles(id)
);

CREATE TABLE estado_solicitudes (
    id INT PRIMARY KEY,
    descripcion VARCHAR(255)
);

CREATE TABLE tipo_solicitudes (
    id INT PRIMARY KEY,
    descripcion VARCHAR(255)
);

CREATE TABLE recepción_solicitudes (
  semestre INT, 
  anho YEAR,
  fecha_inicial DATE,
  fecha_final DATE,
  estado BOOLEAN,
  PRIMARY KEY (anho, semestre)
);

CREATE TABLE solicitudes (
    id INT PRIMARY KEY,
    tipo INT,
    estudiante VARCHAR(20),
    estado VARCHAR(255),
    anho YEAR,
	semestre int,
    retroalimentacion VARCHAR(255),
    FOREIGN KEY (tipo) REFERENCES tipo_solicitudes(id),
    FOREIGN KEY (estado) REFERENCES estado_solicitudes(id),
    FOREIGN KEY (estudiante) REFERENCES usuarios(carne),
    FOREIGN KEY (anho, semestre) REFERENCES recepción_solicitudes(anho, semestre)
);

CREATE TABLE cursos (
    codigo VARCHAR(255) PRIMARY KEY,
    nombre VARCHAR(255),
    estado BIT
);

CREATE TABLE tipo_cursos (
    id INT PRIMARY KEY,
    tipo VARCHAR(255)
);

CREATE TABLE cursos_levantamiento (
    curso_matricular VARCHAR(255),
    curso_levantar VARCHAR(255),
    tipo INT,
    PRIMARY KEY (curso_matricular, curso_levantar),
    FOREIGN KEY (curso_matricular) REFERENCES cursos(codigo),
    FOREIGN KEY (curso_levantar) REFERENCES cursos(codigo),
    FOREIGN KEY (tipo) REFERENCES tipo_cursos(id)
);

CREATE TABLE solicitudes_levantamiento (
    solicitud INT,
    curso_matricular VARCHAR(255),
    curso_levantar VARCHAR(255),
    estado VARCHAR(255),
    FOREIGN KEY(estado) REFERENCES estado_solicitudes(descripcion),
    FOREIGN KEY (solicitud) REFERENCES solicitudes(id),
    FOREIGN KEY (curso_matricular, curso_levantar) REFERENCES cursos_levantamiento(curso_matricular, curso_levantar),
    PRIMARY KEY (solicitud, curso_matricular, curso_levantar)
);

CREATE TABLE grupos (
    codigo VARCHAR(255),
    numero INT,
    cupos INT,
    PRIMARY KEY (codigo, numero),
    FOREIGN KEY (codigo) REFERENCES cursos(codigo)
);

CREATE TABLE solicitudes_inclusion (
    id INT PRIMARY KEY,
    solicitud INT,
    curso VARCHAR(255),
    grupo_numero INT,
    levantamiento boolean,
    estado VARCHAR(255),
    FOREIGN KEY(estado) REFERENCES estado_solicitudes(descripcion),
    FOREIGN KEY (solicitud) REFERENCES solicitudes(id),
    FOREIGN KEY (curso) REFERENCES cursos(codigo),
	FOREIGN KEY (curso, grupo_numero) REFERENCES grupos(codigo, numero)
);


CREATE TABLE estado_anteproyectos (
    id INT PRIMARY KEY,
    descripcion VARCHAR(255)
);

CREATE TABLE anteproyectos (
    carne_estudiante VARCHAR(20) PRIMARY KEY,
    estado INT,
    FOREIGN KEY (carne_estudiante) REFERENCES usuarios(carne),
    FOREIGN KEY (estado) REFERENCES estado_anteproyectos(id)
);




----------------------------------------------------------------------INSERTS
USE PIS;

-- Roles
INSERT INTO roles (id, descripcion) VALUES 
(1, 'Administrador'),
(2, 'Estudiante');

-- Permisos
INSERT INTO permisos (id, descripcion) VALUES 
(1, 'Ver solicitudes'),
(2, 'Crear solicitudes'),
(3, 'Aprobar solicitudes');

-- Relaci�n roles-permisos
INSERT INTO roles_permisos (rol, permiso) VALUES 
(1, 1),
(1, 2),
(1, 3),
(2, 1),
(2, 2);

-- Usuarios
INSERT INTO usuarios (carne, nombre, apellido, email, contrasena, rol) VALUES 
('20220001', 'Ana', 'P�rez', 'ana.perez@example.com', '1234', 2),
('20220002', 'Luis', 'G�mez', 'luis.gomez@example.com', 'abcd', 2),
('admin1', 'Carlos', 'Ram�rez', 'carlos.ramirez@example.com', 'adminpass', 1);

-- Estado de solicitudes
INSERT INTO estado_solicitudes (id, descripcion) VALUES 
(1, 'Pendiente'),
(2, 'Aprobada'),
(3, 'Rechazada');

-- Tipo de solicitudes
INSERT INTO tipo_solicitudes (id, descripcion) VALUES 
(1, 'Levantamiento'),
(2, 'Inclusi�n');

INSERT INTO recepción_solicitudes(semestre, anho, fecha_inicial, fecha_final, estado) VALUES
(1,2025, NULL, NULL, FALSE),
(2, 2025, NULL, NULL, FALSE);

-- Solicitudes
INSERT INTO solicitudes (id, tipo, estado, estudiante, anho ,semestre, retroalimentacion) VALUES 
(1, 1, 1, '20220001',2025,2, NULL),
(2, 2, 2, '20220002', 2025,1, 'Aprobada por cumplimiento de requisitos');

-- Cursos
INSERT INTO cursos (codigo, nombre, estado) VALUES 
('INF101', 'Introducci�n a la Inform�tica', 1),
('MAT201', 'Matem�tica Discreta', 1),
('BD301', 'Bases de Datos', 1);

-- Tipo de cursos
INSERT INTO tipo_cursos (id, tipo) VALUES 
(1, 'Indispensable'),
(2, 'Levantable');

-- Cursos levantamiento
INSERT INTO cursos_levantamiento (curso_matricular, curso_levantar, tipo) VALUES 
('BD301', 'MAT201', 1),
('MAT201', 'INF101', 2);

-- Solicitudes levantamiento
INSERT INTO solicitudes_levantamiento (solicitud, curso_matricular, curso_levantar) VALUES 
(1, 'BD301', 'MAT201');

-- Grupos
INSERT INTO grupos (codigo, numero, cupos) VALUES 
('INF101', 1, 30),
('MAT201', 1, 25),
('BD301', 1, 20);

-- Solicitudes inclusi�n,
INSERT INTO solicitudes_inclusion (id, solicitud, curso,grupo_numero) VALUES 
(1, 2, 'INF101', 1);

-- Estado de anteproyectos
INSERT INTO estado_anteproyectos (id, descripcion) VALUES 
(1, 'En revisi�n'),
(2, 'Aprobado');

-- Anteproyectos
INSERT INTO anteproyectos (carne_estudiante, estado) VALUES 
('20220001', 1),
('20220002', 2);
