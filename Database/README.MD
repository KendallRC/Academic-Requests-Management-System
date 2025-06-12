# Base de Datos MySQL

La base de datos está diseñada para gestionar usuarios, roles, solicitudes, cursos, grupos, horarios, anteproyectos, notificaciones y otros elementos relacionados con el sistema.

## Tablas principales

### roles
- `id` (INT, PK, AUTO_INCREMENT)
- `descripcion` (VARCHAR(255), NOT NULL)

### usuarios
- `carne` (VARCHAR(20), PK)
- `nombre` (VARCHAR(255), NOT NULL)
- `apellido` (VARCHAR(255), NOT NULL)
- `email` (VARCHAR(255), NOT NULL, UNIQUE)
- `contrasena` (VARCHAR(255), NOT NULL)
- `rol` (INT, NOT NULL, FK → roles.id)
- `activo` (BOOLEAN, NOT NULL, DEFAULT 1)

### estado_solicitudes
- `id` (INT, PK, AUTO_INCREMENT)
- `nombre` (VARCHAR(255), NOT NULL)

### tipo_solicitudes
- `id` (INT, PK, AUTO_INCREMENT)
- `nombre` (VARCHAR(255), NOT NULL)

### periodos
- `id` (INT, PK)
- `nombre` (VARCHAR(20), NOT NULL)

### recepcion_solicitudes_levantamiento
- `periodo` (INT, PK, FK → periodos.id)
- `anho` (INT, PK)
- `fecha_inicial` (DATETIME)
- `fecha_final` (DATETIME)
- `estado` (BOOLEAN, NOT NULL)

### recepcion_solicitudes_inclusion
- `periodo` (INT, PK, FK → periodos.id)
- `anho` (INT, PK)
- `fecha_inicial` (DATETIME)
- `fecha_final` (DATETIME)
- `estado` (BOOLEAN, NOT NULL)

### solicitudes
- `id` (INT, PK, AUTO_INCREMENT)
- `tipo` (INT, NOT NULL, FK → tipo_solicitudes.id)
- `carne_estudiante` (VARCHAR(20), NOT NULL, FK → usuarios.carne)
- `estado` (INT, NOT NULL, FK → estado_solicitudes.id)
- `anho` (YEAR, NOT NULL)
- `periodo` (INT, NOT NULL, FK → periodos.id)
- `situacion_especial` (VARCHAR(500), NOT NULL, DEFAULT '')
- `retroalimentacion` (VARCHAR(500), NOT NULL, DEFAULT '')

### cursos
- `codigo` (VARCHAR(255), PK)
- `nombre` (VARCHAR(255), NOT NULL)
- `estado` (BOOLEAN, NOT NULL)
- `activo` (BOOLEAN, NOT NULL, DEFAULT 1)

### tipo_cursos
- `id` (INT, PK, AUTO_INCREMENT)
- `tipo` (VARCHAR(255), NOT NULL)

### cursos_levantamiento
- `curso_matricular` (VARCHAR(255), PK, FK → cursos.codigo)
- `curso_levantar` (VARCHAR(255), PK, FK → cursos.codigo)
- `tipo` (INT, NOT NULL, FK → tipo_cursos.id)
- `activo` (BOOLEAN, NOT NULL, DEFAULT 1)

### solicitudes_levantamiento
- `solicitud` (INT, PK, FK → solicitudes.id)
- `curso_matricular` (VARCHAR(255), NOT NULL)
- `curso_levantar` (VARCHAR(255), NOT NULL)
- `estado` (INT, NOT NULL, FK → estado_solicitudes.id)

### grupos
- `codigo_curso` (VARCHAR(255), PK, FK → cursos.codigo)
- `numero` (INT, PK)
- `cupos` (INT, NOT NULL)
- `activo` (BOOLEAN, NOT NULL, DEFAULT 1)

### horarios
- `id` (INT, PK, AUTO_INCREMENT)
- `dia` (VARCHAR(20), NOT NULL)
- `hora_entrada` (TIME, NOT NULL)
- `hora_salida` (TIME, NOT NULL)

### horarios_grupos
- `codigo_curso` (VARCHAR(255), FK → grupos.codigo_curso)
- `numero_grupo` (INT, FK → grupos.numero)
- `id_horario` (INT, FK → horarios.id)

### solicitudes_inclusion
- `solicitud` (INT, PK, FK → solicitudes.id)
- `curso` (VARCHAR(255), NOT NULL, FK → cursos.codigo)
- `numero_grupo` (INT, NOT NULL, FK → grupos.numero)
- `levantamiento` (BOOLEAN, NOT NULL)

### estado_anteproyectos
- `id` (INT, PK, AUTO_INCREMENT)
- `descripcion` (VARCHAR(255), NOT NULL)

### anteproyectos
- `carne` (VARCHAR(20), PK, FK → usuarios.carne)
- `estado` (INT, NOT NULL, FK → estado_anteproyectos.id)
- `empresa` (VARCHAR(255), NOT NULL)
- `contexto` (TEXT, NOT NULL)

### registro_cursos_estudiante
- `estudiante` (VARCHAR(20), PK, FK → usuarios.carne)
- `curso` (VARCHAR(255), PK, FK → cursos.codigo)
- `nota` (DECIMAL(5,2))
- `estado` (VARCHAR(10), NOT NULL)

### informe_matricula_estudiante
- `id` (INT, PK, AUTO_INCREMENT)
- `estudiante` (VARCHAR(20), NOT NULL, FK → usuarios.carne)
- `periodo` (INT, NOT NULL, FK → periodos.id)
- `anho` (YEAR, NOT NULL)
- UNIQUE(estudiante, periodo, anho)

### horarios_estudiante
- `id_informe` (INT, PK, FK → informe_matricula_estudiante.id)
- `id_horario` (INT, PK, FK → horarios.id)

### notificaciones
- `id` (SERIAL, PK)
- `usuario` (VARCHAR(255), NOT NULL, FK → usuarios.carne)
- `texto` (VARCHAR(255), NOT NULL)
- `fecha` (DATE, NOT NULL)
- `hora` (TIME, NOT NULL)
- `activa` (BOOLEAN, DEFAULT 0)
- UNIQUE(usuario, texto, fecha, hora)
