create database PIS
USE PIS

CREATE TABLE roles (
    id INT PRIMARY KEY AUTO_INCREMENT,
    descripcion VARCHAR(255)
);

CREATE TABLE permisos (
    id INT PRIMARY KEY AUTO_INCREMENT, 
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
    id INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(255)
);

CREATE TABLE tipo_solicitudes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(255)
);

CREATE TABLE recepcion_solicitudes_levantamiento (
    semestre INT NOT NULL,
    anho INT NOT NULL,
    fecha_inicial DATE,
    fecha_final DATE,
    estado BOOLEAN,
    PRIMARY KEY (semestre, anho)
);

CREATE TABLE recepcion_solicitudes_inclusion (
    semestre INT NOT NULL,
    anho INT NOT NULL,
    fecha_inicial DATE,
    fecha_final DATE,
    estado BOOLEAN,
    PRIMARY KEY (semestre, anho)
);


CREATE TABLE solicitudes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    tipo INT,
    carne_estudiante VARCHAR(20),
    estado INT NOT NULL,
    anho YEAR,
	semestre int,
    retroalimentacion VARCHAR(255),
    FOREIGN KEY (tipo) REFERENCES tipo_solicitudes(id),
    FOREIGN KEY (estado) REFERENCES estado_solicitudes(id),
    FOREIGN KEY (carne_estudiante) REFERENCES usuarios(carne)
);

CREATE TABLE cursos (
    codigo VARCHAR(255) PRIMARY KEY,
    nombre VARCHAR(255),
    estado BOOLEAN
);

CREATE TABLE tipo_cursos (
    id INT PRIMARY KEY AUTO_INCREMENT,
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
    estado INT NOT NULL,
	FOREIGN KEY (estado) REFERENCES estado_solicitudes(id),
    FOREIGN KEY (solicitud) REFERENCES solicitudes(id),
    FOREIGN KEY (curso_matricular, curso_levantar) REFERENCES cursos_levantamiento(curso_matricular, curso_levantar),
    PRIMARY KEY (solicitud)
);

CREATE TABLE grupos (
    codigo_curso VARCHAR(255),
    numero INT,
    cupos INT,
    PRIMARY KEY (codigo_curso, numero),
    FOREIGN KEY (codigo_curso) REFERENCES cursos(codigo)
);

CREATE TABLE horarios (
    id INT PRIMARY KEY AUTO_INCREMENT,
    dia VARCHAR(20) NOT NULL,          -- Ej: 'Lunes', 'Martes', etc.
    hora_entrada TIME NOT NULL,
    hora_salida TIME NOT NULL
);

CREATE TABLE horarios_grupos (

	codigo_curso VARCHAR(255),
    numero_grupo INT,
    id_horario INT,
    FOREIGN KEY (codigo_curso, numero_grupo) REFERENCES grupos(codigo_curso, numero),
    FOREIGN KEY (id_horario) REFERENCES horarios(id)

);

CREATE TABLE solicitudes_inclusion (
    solicitud INT PRIMARY KEY,
    curso VARCHAR(255),
    numero_grupo INT,
    levantamiento boolean NOT NULL,
    choque_horario BOOLEAN,
    curso_choca VARCHAR(255),
    FOREIGN KEY (solicitud) REFERENCES solicitudes(id),
    FOREIGN KEY (curso) REFERENCES cursos(codigo),
	FOREIGN KEY (curso, numero_grupo) REFERENCES grupos(codigo_curso, numero)
);


CREATE TABLE estado_anteproyectos (
    id INT PRIMARY KEY AUTO_INCREMENT,
    descripcion VARCHAR(255)
);

CREATE TABLE anteproyectos (
    carne VARCHAR(20) PRIMARY KEY,
    estado INT,
    empresa VARCHAR(255),
    contexto VARCHAR(1023),
    FOREIGN KEY (carne) REFERENCES usuarios(carne),
    FOREIGN KEY (estado) REFERENCES estado_anteproyectos(id)
);


CREATE TABLE registro_cursos_estudiante (
    estudiante VARCHAR(20) NOT NULL,         -- Puede ser el número de carne o ID del estudiante
    curso VARCHAR(255) NOT NULL,             -- Código del curso (ej: IC4301)
    nota DECIMAL(5,2),                       -- Nota final del curso
    estado VARCHAR(10) NOT NULL,             -- Estado del curso (ej: CUR, EC, etc.)
    PRIMARY KEY (estudiante, curso),         -- Clave primaria compuesta por estudiante y curso
    FOREIGN KEY (curso) REFERENCES cursos(codigo),  -- Relación con la tabla 'cursos'
    FOREIGN KEY (estudiante) REFERENCES usuarios(carne)
);

CREATE TABLE informe_matricula_estudiante (
	id INT AUTO_INCREMENT PRIMARY KEY,
	estudiante VARCHAR(20) NOT NULL,         -- Puede ser el número de carne o ID del estudiante
    semestre VARCHAR(10) NOT NULL,         -- Semestre (ej: S1, S2)
    anho YEAR NOT NULL,                     -- Año (ej: 2025)
    UNIQUE (estudiante, semestre, anho),
	FOREIGN KEY (estudiante) REFERENCES usuarios(carne)
);

CREATE TABLE horarios_estudiante (
	id_informe INT,
    id_horario INT,
    PRIMARY KEY (id_informe, id_horario),
    FOREIGN KEY (id_informe) REFERENCES informe_matricula_estudiante(id),
    FOREIGN KEY (id_horario) REFERENCES horarios(id)

);


----------------------------------------- INSERTS
USE PIS;

-- Roles
INSERT INTO roles (descripcion) VALUES 
('Administrador'),
('Estudiante');

-- Permisos
INSERT INTO permisos (descripcion) VALUES 
('Ver solicitudes'),
('Crear solicitudes'),
('Aprobar solicitudes');

-- Relaci�n roles-permisos
INSERT INTO roles_permisos (rol, permiso) VALUES 
(1, 1),
(1, 2),
(1, 3),
(2, 1),
(2, 2);

-- Usuarios
INSERT INTO usuarios (carne, nombre, apellido, email, contrasena, rol) VALUES 
('2022049438', 'Ana', 'P�rez', 'ana.perez@example.com', '1234', 2),
('20220002', 'Luis', 'G�mez', 'luis.gomez@example.com', 'abcd', 2),
('admin1', 'Carlos', 'Ram�rez', 'carlos.ramirez@example.com', 'adminpass', 1);

-- Estado de solicitudes
INSERT INTO estado_solicitudes (nombre) VALUES 
('Pendiente'),
('Aprobada'),
('Rechazada');

-- Tipo de solicitudes
INSERT INTO tipo_solicitudes (nombre) VALUES 
('Levantamiento'),
('Inclusi�n');

INSERT INTO recepcion_solicitudes_levantamiento(semestre, anho, fecha_inicial, fecha_final, estado) VALUES
(1,2025, NULL, NULL, FALSE),
(2, 2025, NULL, NULL, FALSE),
(2, 2022, NULL, NULL, FALSE);

INSERT INTO recepcion_solicitudes_inclusion(semestre, anho, fecha_inicial, fecha_final, estado) VALUES
(1,2025, NULL, NULL, FALSE),
(2, 2025, NULL, NULL, FALSE),
(2, 2022, NULL, NULL, FALSE);

-- Solicitudes
INSERT INTO solicitudes (tipo, estado, carne_estudiante, anho ,semestre, retroalimentacion) VALUES 
(1, 1, '2022049438',2022,2, NULL),
(2, 2, '20220002', 2025,1, 'Aprobada por cumplimiento de requisitos'),
(2, 2, '20220002', 2025,1, 'Aprobada por cumplimiento de requisitos');

-- Cursos
INSERT INTO cursos (codigo, nombre, estado) VALUES 
('INF101', 'Introducci�n a la Inform�tica', 1),
('MAT201', 'Matem�tica Discreta', 1),
('BD301', 'Bases de Datos', 1);

-- Tipo de cursos
INSERT INTO tipo_cursos (tipo) VALUES 
('Indispensable'),
('Levantable');

-- Cursos levantamiento
INSERT INTO cursos_levantamiento (curso_matricular, curso_levantar, tipo) VALUES 
('BD301', 'MAT201', 1),
('MAT201', 'INF101', 2);

-- Solicitudes levantamiento
INSERT INTO solicitudes_levantamiento (solicitud, curso_matricular, curso_levantar, estado) VALUES 
(1, 'BD301', 'MAT201', 1);

-- Grupos
INSERT INTO grupos (codigo_curso, numero, cupos) VALUES  
('INF101', 1, 30),
('MAT201', 1, 25),
('BD301', 1, 20),
('BD301', 4, 0);

-- Solicitudes inclusi�n,
INSERT INTO solicitudes_inclusion (solicitud, curso, numero_grupo, levantamiento) VALUES 
(2, 'BD301', 1, false),
(1, 'BD301', 1, false),
(3, 'BD301', 1, false);

-- Estado de anteproyectos
INSERT INTO estado_anteproyectos (descripcion) VALUES 
('En revisi�n'),
('Aprobado');

-- Anteproyectos
INSERT INTO anteproyectos (carne, estado) VALUES 
('2022049438', 1),
('20220002', 2);

INSERT INTO horarios (dia, hora_entrada, hora_salida)
VALUES 
	('Martes', '01:00:00', '02:50:00'),
    ('Lunes', '08:00:00', '10:00:00'),
    ('Martes', '10:30:00', '12:30:00'),
    ('Miércoles', '14:00:00', '16:00:00'),
    ('Miércoles', '01:00:00', '02:50:00');


INSERT INTO horarios_grupos (codigo_curso, numero_grupo, id_horario)
VALUES 
	('BD301', 4, 3),
	('BD301', 1, 5),  -- BD301, grupo 1, horario 1
	('BD301', 1, 4),  -- BD301, grupo 1, horario 1
	('BD301', 1, 2),  -- BD301, grupo 1, horario 1
    ('BD301', 1, 1),  -- BD301, grupo 1, horario 1
    ('INF101', 1, 2), -- INF101, grupo 1, horario 2
    ('MAT201', 1, 3); -- MAT201, grupo 1, horario 3


INSERT INTO informe_matricula_estudiante (
    estudiante, semestre, anho
) VALUES (
    '2022049438', 1, 2025
);

INSERT INTO horarios_estudiante (
    id_informe, id_horario
) VALUES 
	(1, 2),
    (1, 1)
;



