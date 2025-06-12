create database PIS
USE PIS

CREATE TABLE roles (
    id INT PRIMARY KEY AUTO_INCREMENT,
    descripcion VARCHAR(255) NOT NULL
);


CREATE TABLE usuarios (
    carne VARCHAR(20) PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    apellido VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    contrasena VARCHAR(255) NOT NULL,
    rol INT NOT NULL,
    activo BOOLEAN NOT NULL DEFAULT 1,
    FOREIGN KEY (rol) REFERENCES roles(id)
);

CREATE TABLE estado_solicitudes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(255) NOT NULL
);

CREATE TABLE tipo_solicitudes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(255) NOT NULL
);

CREATE TABLE periodos (
    id INT PRIMARY KEY,
    nombre VARCHAR(20) NOT NULL
);


CREATE TABLE recepcion_solicitudes_levantamiento (
    periodo INT,
    anho INT,
    fecha_inicial DATETIME,
    fecha_final DATETIME,
    estado BOOLEAN NOT NULL,
    PRIMARY KEY (periodo, anho),
    FOREIGN KEY (periodo) REFERENCES periodos(id)
);

CREATE TABLE recepcion_solicitudes_inclusion (
    periodo INT,
    anho INT,
    fecha_inicial DATETIME,
    fecha_final DATETIME,
    estado BOOLEAN NOT NULL,
    PRIMARY KEY (periodo, anho),
    FOREIGN KEY (periodo) REFERENCES periodos(id)
);

CREATE TABLE solicitudes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    tipo INT NOT NULL,
    carne_estudiante VARCHAR(20) NOT NULL,
    estado INT NOT NULL,
    anho YEAR NOT NULL,
	periodo int NOT NULL,
    situacion_especial VARCHAR(500) NOT NULL DEFAULT '',
    retroalimentacion VARCHAR(500) NOT NULL DEFAULT '',
    FOREIGN KEY (tipo) REFERENCES tipo_solicitudes(id),
    FOREIGN KEY (estado) REFERENCES estado_solicitudes(id),
    FOREIGN KEY (carne_estudiante) REFERENCES usuarios(carne),
    FOREIGN KEY (periodo) REFERENCES periodos(id)
);

CREATE TABLE cursos (
    codigo VARCHAR(255) PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    estado BOOLEAN NOT NULL,
    activo BOOLEAN NOT NULL DEFAULT 1
);

CREATE TABLE tipo_cursos (
    id INT PRIMARY KEY AUTO_INCREMENT,
    tipo VARCHAR(255) NOT NULL
);

CREATE TABLE cursos_levantamiento (
    curso_matricular VARCHAR(255),
    curso_levantar VARCHAR(255),
    tipo INT NOT NULL,
    activo BOOLEAN NOT NULL DEFAULT 1,
    PRIMARY KEY (curso_matricular, curso_levantar),
    FOREIGN KEY (curso_matricular) REFERENCES cursos(codigo),
    FOREIGN KEY (curso_levantar) REFERENCES cursos(codigo),
    FOREIGN KEY (tipo) REFERENCES tipo_cursos(id)
);

CREATE TABLE solicitudes_levantamiento (
    solicitud INT PRIMARY KEY,
    curso_matricular VARCHAR(255) NOT NULL,
    curso_levantar VARCHAR(255) NOT NULL,
    estado INT NOT NULL NOT NULL,
	FOREIGN KEY (estado) REFERENCES estado_solicitudes(id),
    FOREIGN KEY (solicitud) REFERENCES solicitudes(id),
    FOREIGN KEY (curso_matricular, curso_levantar) REFERENCES cursos_levantamiento(curso_matricular, curso_levantar)
);

CREATE TABLE grupos (
    codigo_curso VARCHAR(255) NOT NULL,
    numero INT NOT NULL,
    cupos INT NOT NULL,
    activo BOOLEAN NOT NULL DEFAULT 1,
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
    id_horario INT NOT NULL,
    FOREIGN KEY (codigo_curso, numero_grupo) REFERENCES grupos(codigo_curso, numero),
    FOREIGN KEY (id_horario) REFERENCES horarios(id)

);

CREATE TABLE solicitudes_inclusion (
    solicitud INT PRIMARY KEY,
    curso VARCHAR(255) NOT NULL,
    numero_grupo INT NOT NULL,
    levantamiento boolean NOT NULL,
    FOREIGN KEY (solicitud) REFERENCES solicitudes(id),
    FOREIGN KEY (curso) REFERENCES cursos(codigo),
	FOREIGN KEY (curso, numero_grupo) REFERENCES grupos(codigo_curso, numero)
);


CREATE TABLE estado_anteproyectos (
    id INT PRIMARY KEY AUTO_INCREMENT,
    descripcion VARCHAR(255) NOT NULL
);

CREATE TABLE anteproyectos (
    carne VARCHAR(20) PRIMARY KEY,
    estado INT NOT NULL,
    empresa VARCHAR(255) NOT NULL,
    contexto TEXT NOT NULL,
    FOREIGN KEY (carne) REFERENCES usuarios(carne),
    FOREIGN KEY (estado) REFERENCES estado_anteproyectos(id)
);


CREATE TABLE registro_cursos_estudiante (
    estudiante VARCHAR(20),         -- Puede ser el número de carne o ID del estudiante
    curso VARCHAR(255),             -- Código del curso (ej: IC4301)
    nota DECIMAL(5,2),                       -- Nota final del curso
    estado VARCHAR(10) NOT NULL,             -- Estado del curso (ej: CUR, EC, etc.)
    PRIMARY KEY (estudiante, curso),         -- Clave primaria compuesta por estudiante y curso
    FOREIGN KEY (curso) REFERENCES cursos(codigo),  -- Relación con la tabla 'cursos'
    FOREIGN KEY (estudiante) REFERENCES usuarios(carne)
);

CREATE TABLE informe_matricula_estudiante (
	id INT AUTO_INCREMENT PRIMARY KEY,
	estudiante VARCHAR(20) NOT NULL ,         -- Puede ser el número de carne o ID del estudiante
    periodo INT NOT NULL,         -- Semestre (ej: S1, S2)
    anho YEAR NOT NULL,                     -- Año (ej: 2025)
    UNIQUE (estudiante, periodo, anho),
	FOREIGN KEY (estudiante) REFERENCES usuarios(carne),
    FOREIGN KEY (periodo) REFERENCES periodos(id)
);

CREATE TABLE horarios_estudiante (
	id_informe INT,
    id_horario INT,
    PRIMARY KEY (id_informe, id_horario),
    FOREIGN KEY (id_informe) REFERENCES informe_matricula_estudiante(id),
    FOREIGN KEY (id_horario) REFERENCES horarios(id)

);

CREATE TABLE notificaciones (
    id SERIAL PRIMARY KEY,        -- id autoincremental
    usuario VARCHAR(255) NOT NULL,
    texto VARCHAR(255) NOT NULL,
    fecha DATE NOT NULL,    
    hora TIME NOT NULL,
    activa BOOLEAN DEFAULT 0,
    FOREIGN KEY (usuario) REFERENCES usuarios(carne),
    UNIQUE (usuario, texto, fecha, hora)
);


----------------------------------------- INSERTS
USE PIS;

-- Roles
INSERT INTO roles (descripcion) VALUES 
('Asistente'),
('Estudiante');

-- Usuarios
INSERT INTO usuarios (carne, nombre, apellido, email, contrasena, rol) VALUES 
('2022049438', 'Kendall', 'Rodriguez', 'kenrodriguez@estudiantec.cr', '1234', 1),
('20220002', 'Luis', 'Gómez', 'luis.gomez@example.com', 'abcd', 2),
('admin1', 'Carlos', 'Ramírez', 'carlos.ramirez@example.com', 'adminpass', 1);

-- Estado de solicitudes
INSERT INTO estado_solicitudes (nombre) VALUES 
('Pendiente'),
('Aprobada'),
('Rechazada');

-- Tipo de solicitudes
INSERT INTO tipo_solicitudes (nombre) VALUES 
('Levantamiento'),
('Inclusion');

-- Periodos
INSERT INTO periodos (id, nombre) VALUES 
(0, 'Verano'),
(1, 'Semestre I'),
(2, 'Semestre II');

-- Recepción solicitudes levantamiento
INSERT INTO recepcion_solicitudes_levantamiento(periodo, anho, fecha_inicial, fecha_final, estado) VALUES
(1, 2022, '2022-01-10 00:00:00', '2022-01-20 23:59:59', TRUE),
(2, 2022, '2022-07-01 00:00:00', '2022-07-10 23:59:59', TRUE);

-- Recepción solicitudes inclusión
INSERT INTO recepcion_solicitudes_inclusion(periodo, anho, fecha_inicial, fecha_final, estado) VALUES
(1, 2022, '2022-01-15 00:00:00', '2022-01-25 23:59:59', TRUE),
(2, 2022, '2022-07-05 00:00:00', '2022-07-15 23:59:59', TRUE);

-- Cursos
INSERT INTO cursos (codigo, nombre, estado) VALUES
('PI3501', 'Costos Industriales I', TRUE),
('PI3502', 'Costos Industriales II', TRUE),
('PI2610', 'Probabilidad y estadística I', TRUE),
('PI2304', 'Estudio del trabajo I', TRUE),
('PI3611', 'Probabilidad y estadística II', TRUE),
('PI3308', 'Cálculo y álgebra lineal', TRUE),
('PI3407', 'Elementos de computación', TRUE),
('PI3512', 'Dirección de Personal', TRUE),
('PI3603', 'Investigación de Operaciones I', TRUE),
('PI3206', 'Logística y administración de la cadena de abastecimiento', TRUE),
('PI3403', 'Sistemas de Información', TRUE),
('PI4303', 'Control de la producción', TRUE),
('PI4307', 'Control de calidad', TRUE),
('PI4309', 'Planeación y diseño de instalaciones', TRUE),
('PI4306', 'Metrología y Normalización', TRUE),
('PI4505', 'Costos Industriales II', TRUE),
('PI4308', 'Electiva I', TRUE),
('PI5707', 'Ingeniería de la Confiabilidad', TRUE),
('PI4802', 'Control de Calidad', TRUE),
('PI4803', 'Control de Producción', TRUE),
('PI5302', 'Dirección de Personal', TRUE),
('PI5303', 'Ingeniería de la Confiabilidad', TRUE),
('PI5601', 'Diagnóstico Industrial', TRUE),
('PI5401', 'Simulación Industrial', TRUE),
('PI5402', 'Automatización de la manufactura', TRUE),
('PI5901', 'Proyecto de graduación', TRUE);

-- Tipo de cursos
INSERT INTO tipo_cursos (tipo) VALUES 
('Indispensable'),
('Levantable');

-- Cursos levantamiento
INSERT INTO cursos_levantamiento (curso_matricular, curso_levantar, tipo) VALUES 
('IC2101', 'IC3101', 1),
('IC3101', 'IC3101', 2);

-- Grupos
INSERT INTO grupos (codigo_curso, numero, cupos) VALUES  
('IC3101', 1, 30),
('IC2101', 1, 25),
('IC2001', 1, 20),
('IC2101', 4, 0),
('IC000', 1, 10);

-- Horarios
INSERT INTO horarios (dia, hora_entrada, hora_salida) VALUES 
('Lunes', '08:00:00', '10:00:00'),
('Martes', '10:30:00', '12:30:00'),
('Miércoles', '14:00:00', '16:00:00'),
('Jueves', '09:30:00', '11:20:00'),
('Viernes', '13:00:00', '15:00:00');

-- Horarios grupos
INSERT INTO horarios_grupos (codigo_curso, numero_grupo, id_horario) VALUES 
('IC3101', 1, 1),
('IC3101', 1, 3),
('IC2101', 1, 2),
('IC2001', 1, 4),
('IC000', 1, 5);

-- Inserción de solicitudes
-- Solicitudes (tipo: 1=Levantamiento, 2=Inclusion)
INSERT INTO solicitudes (tipo, estado, carne_estudiante, anho, periodo, situacion_especial, retroalimentacion) VALUES 
(1, 1, '2022049438', 2022, 1, '', ''),    -- id 1, Inclusion
(2, 1, '20220002', 2022, 2, '', ''), -- id 2, Inclusion
(2, 1, '20220002', 2022, 2, '', ''), -- id 3, Inclusion
(1, 1, '20220002', 2022, 1, '', ''), -- id 4, Levantamiento
(1, 1, '2022049438', 2022, 1, '', '');    -- id 5, Levantamiento

-- Solicitudes Inclusion
INSERT INTO solicitudes_inclusion (solicitud, curso, numero_grupo, levantamiento) VALUES 
(2, 'IC000', 1, FALSE),
(3, 'IC2101', 1, TRUE);

-- Solicitudes Levantamiento
INSERT INTO solicitudes_levantamiento (solicitud, curso_matricular, curso_levantar, estado) VALUES 
(1, 'IC3101', 'IC3101', 1),
(2, 'IC3101', 'IC3101', 1),
(4, 'IC3101', 'IC3101', 1),
(5, 'IC2101', 'IC3101', 1)
(3, 'IC2101', 'IC3101', 1);



-- Estado anteproyectos
INSERT INTO estado_anteproyectos (descripcion) VALUES 
('Esperando Correcciones'),
('Aprobado'),
('Rechazado');

-- Anteproyectos
INSERT INTO anteproyectos (carne, estado, empresa, contexto) VALUES 
('admin1', 2, 'Microsoft', 'Proyecto de Prueba'),
('20220002', 1, 'Google', 'Proyecto de investigación'),
('2022049438', 3, 'Amazon', 'Proyecto final de curso');

-- Informe matrícula estudiante
INSERT INTO informe_matricula_estudiante (estudiante, periodo, anho) VALUES
('2022049438', 1, 2025),
('20220002', 2, 2025);

-- Horarios estudiante
INSERT INTO horarios_estudiante (id_informe, id_horario) VALUES
(1, 1),
(1, 2),
(2, 3);

-- Registro cursos estudiante
INSERT INTO registro_cursos_estudiante (estudiante, curso, nota, estado) VALUES
('2022049438', 'IC2101', 85.5, 'CUR'),
('2022049438', 'IC3101', 90.0, 'CUR'),
('20220002', 'IC2101', 78.0, 'EC'),
('20220002', 'IC2001', 88.0, 'CUR'),
('admin1', 'IC3101', 95.0, 'CUR');

-- Notificaciones
INSERT INTO notificaciones (usuario, texto, fecha, hora, activa) VALUES
('2022049438', 'Recuerda entregar el anteproyecto el próximo viernes', '2025-06-01', '10:00:00', TRUE),
('20220002', 'Tu solicitud de inclusión fue aprobada', '2025-05-28', '14:30:00', TRUE),
('admin1', 'Se ha generado un nuevo reporte de matrículas', '2025-06-02', '08:15:00', FALSE),
('2022049438', 'Recordatorio: Fecha límite para levantamientos', '2025-06-05', '09:00:00', TRUE);
