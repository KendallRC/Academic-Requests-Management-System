# Manual Técnico - Sistema de Levantamiento de Requisitos e Inclusiones

## Tabla de Contenidos
1. [Introducción](#introducción)
2. [Arquitectura del Sistema](#arquitectura-del-sistema)
3. [Tecnologías Utilizadas](#tecnologías-utilizadas)
4. [Estructura del Proyecto](#estructura-del-proyecto)
5. [Base de Datos](#base-de-datos)
6. [API Backend](#api-backend)
7. [Frontend](#frontend)
8. [Requisitos](#requisitos)
9. [Restricciones](#restricciones)
10. [Ejecución del Sistema](#ejecución-del-sistema)
11. [Integración y despliegue (CI/CD)](#integración-y-despliegue-cicd)
12. [Seguridad](#seguridad)
13. [Apendices](#apéndices)

---

## Introducción

El Sistema de Levantamiento de Requisitos e Inclusiones es una aplicación web full-stack desarrollada para la Escuela de Ingeniería en Producción Industrial del Instituto Tecnológico de Costa Rica. El sistema permite gestionar solicitudes de levantamiento de prerequisitos e inclusiones de cursos de manera automatizada.

### Propósito del Sistema
- Automatizar el proceso de solicitudes de levantamiento de prerequisitos
- Gestionar solicitudes de inclusión en cursos llenos
- Validar automáticamente documentos PDF (registro de notas e informe de matrícula)
- Generar reportes y estadísticas
- Administrar usuarios, cursos y períodos de recepción

---

## Arquitectura del Sistema

### Arquitectura General
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│                 │    │                 │    │                 │
│    Frontend     │◄──►│     Backend     │◄──►│   Base de       │
│   (React.js)    │    │   (Flask API)   │    │   Datos         │
│                 │    │                 │    │   (MySQL)       │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Componentes Principales
1. **Frontend**: Aplicación React.js con interfaz responsiva
2. **Backend**: API REST desarrollada en Flask (Python)
3. **Base de Datos**: MySQL con diseño normalizado

---

## Tecnologías Utilizadas

### Frontend
- **React.js 18+**: Framework principal
- **React Router**: Navegación entre páginas
- **Axios**: Cliente HTTP para comunicación con API
- **React Select**: Componentes de selección avanzados
- **CSS3**: Estilos y diseño responsivo
- **React Icons**: Iconografía

### Backend
- **Flask 2.3+**: Framework web de Python
- **Flask-CORS**: Manejo de CORS
- **Flask-JWT-Extended**: Autenticación JWT
- **SQLAlchemy**: ORM para base de datos
- **PyMySQL**: Conector MySQL
- **PyMuPDF (fitz)**: Procesamiento de archivos PDF
- **ReportLab**: Generación de reportes PDF
- **openpyxl**: Manejo de archivos Excel

### Database
- **MySQL 8.0+**: Sistema de gestión de base de datos
- **Diseño normalizado**: Tercera forma normal (3NF)

### Infraestructura
- **Azure Static Web Apps**: Hosting del frontend
- **Maquina Virtual | Ubuntu**: Hosting del backend 
- **Azure Database for MySQL**: Base de datos en la nube

---

## Estructura del Proyecto

```
Levantamiento-de-Requisitos-e-Inclusiones/
├── Frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── anteproyectos/
│   │   │   ├── cursos/
│   │   │   ├── inclusion/
│   │   │   ├── levantamiento/
│   │   │   ├── perfil/
│   │   │   ├── solicitudes/
│   │   │   ├── tabla/
│   │   │   └── usuarios/
│   │   ├── pages/
│   │   ├── styles/
│   │   └── utils/
│   ├── public/
│   └── package.json
├── Backend/
│   ├── app/
│   │   ├── application/
│   │   │   └── services/
│   │   ├── domain/
│   │   │   
│   │   ├── routes/
│   │   │  
│   │   └── repositories/
│   ├── config.py
│   ├── requirements.txt
│   └── extensions.py
│   └── app.py
└── README.md
```

### Frontend - Estructura Detallada

#### Componentes por Módulo
```
components/
├── anteproyectos/
│   └── Anteproyecto.jsx          # Gestión de anteproyectos
├── cursos/
│   ├── CrearCurso.jsx            # Creación de cursos
│   ├── EditCurso.jsx             # Edición de cursos
│   └── Cursos.jsx                # Lista de cursos
├── inclusion/
│   └── CrearInclusionForm.jsx    # Formulario de inclusión
├── levantamiento/
│   └── CrearLevantamientoForm.jsx # Formulario de levantamiento
├── perfil/
│   └── Perfil.jsx                # Gestión de perfil de usuario
├── solicitudes/
│   └── Historial.jsx             # Historial de solicitudes
├── tabla/
│   ├── DetalleSolicitud.jsx      # Detalle de solicitudes
│   └── Tabla.jsx                 # Componente de tabla genérico
└── usuarios/
    ├── CrearUsuario.jsx          # Creación de usuarios
    ├── EditarUsuario.jsx         # Edición de usuarios
    └── Usuarios.jsx              # Lista de usuarios
```

#### Páginas Principales
```
pages/
├── Dashboard.jsx                 # Panel principal
├── Home.jsx                     # Página de inicio
├── Login.jsx                    # Página de autenticación
├── ModalMessage.jsx             # Modal de mensajes
└── Programacion.jsx             # Configuración de períodos
```

### Backend - Estructura Detallada

#### Servicios de Aplicación
```
application/services/
├── anteproyectos_service.py           # Lógica de anteproyectos
├── correo_service.py                  # Lógica de correo
├── cursos_service.py                  # Lógica de cursos
├── inclusiones_service.py             # Lógica de inclusiones
├── levantamientos_service.py          # Lógica de levantamientos
├── login_service.py                   # Lógica de autenticación
├── notificaciones_service.py          # Lógica de notificaciones
├── recepcion_solicitudes_service.py   # Lógica de períodos de recepción
├── reportes_service.py                # Generación de reportes
├── usuarios_service.py                # Lógica de usuarios
├── solicitudes_service.py             # Lógica de solicitudes
└── extracted_files/
    ├── get_historial_notas.py            # Extracción de registro de notas
    └── get_horario_informe_matricula.py  # Extracción de informe matrícula
    └── get_estudiantes_excel.py          # Extracción de   estudiantes en formato excel
    └── get_info_anteproyecto.py          # Extracción de información de anteproyecto

```

#### Modelos de Dominio
```
domain/
├── anteproyecto.py              # Modelo de anteproyecto
├── curso.py                     # Modelo de curso
├── estudiante.py                # Modelo de estudiante
├── grupo.py                     # Modelo de grupo
├── horario.py                   # Modelo de horarios
├── horario_grupo.py             # Modelo de horarios de grupo
├── notificaciones.py            # Modelo de notificaciones
├── recepcion_solicitudes.py     # Modelo de recepcion de solicitudes y periodos
├── rol.py                       # Modelo de roles
├── solicitudes.py               # Modelo de solicitudes
└── usuario.py                   # Modelo de usuario
```

#### Rutas de API
```
routes/
├── anteproyecto_route.py             # Endpoints para gestión de anteproyectos
├── curso_route.py                    # Endpoints para administración de cursos
├── estadisticas_route.py             # Endpoints para visualización de estadísticas
├── grupos_route.py                   # Endpoints para manejo de grupos
├── login_route.py                    # Endpoints para autenticación de usuarios
├── notificaciones_route.py           # Endpoints para notificaciones del sistema
├── recepcion_solicitudes_route.py    # Endpoints para recepción y validación de solicitudes
├── reporte_route.py                  # Endpoints para generación de reportes generales
├── solicitudes_route.py              # Endpoints para gestión de solicitudes
└── usuario_route.py                  # Endpoints para administración de usuarios
```

#### Repositories

```
repositories/
├── anteproyectos_repository.py     # Acceso a datos de anteproyectos
├── curso_repository.py             # Operaciones de base de datos para cursos
├── estadistica_repository.py       # Consultas y procesamiento de estadísticas
├── estudiante_repository.py        # Gestión de estudiantes y sus relaciones
├── grupo_repository.py             # Acceso y actualización de datos de grupos
├── horarios_repository.py          # Manejo de horarios
├── notificaciones_repository.py    # Lógica de persistencia para notificaciones
├── recepcion_repository.py         # Acceso a datos de recepción de solicitudes
├── solicitudes_repository.py       # Operaciones CRUD para solicitudes
└── usuario_repository.py           # Gestión de datos de usuarios
```

## Base de Datos

### Modelo de Datos

#### Tablas Principales
- **usuarios**: Información de los usuarios del sistema.
- **cursos**: Cursos del sistema.
- **grupos**: Grupos de cursos con cupos disponibles y horarios asignados.
- **solicitudes**: Registro de solicitudes de inclusión o levantamiento.
- **anteproyectos**: Anteproyectos registrados de los estudiantes
- **recepcion_solicitudes**: Periodos de recepción de solicitudes
- **notificaciones**: Notificaciones enviados a los usuarios.
- **horarios**: Franja horaria general utilizada en cursos y matrícula.
- **registro_cursos_estudiante**: Historial académico de cada estudiante.

#### Tablas de Apoyo

- **roles**: Tipos de usuario (estudiante, asistente, profesora, administrador.).
- **estado_solicitudes**: Estados de una solicitud (pendiente, aprobada, rechazada).
- **tipo_solicitudes**: Tipos de solicitud (levantamiento, inclusión).
- **periodos**: Identificadores de periodo (Semestre I, Semestre II, Verano).
- **tipo_cursos**: Clasificación de cursos por tipo (levantable, indispensable).
- **estado_anteproyectos**: Estados del anteproyecto (esperando correcciones, aprobado, rechazado).

#### Tablas Relacionales

- **recepcion_solicitudes_levantamiento** y **recepcion_solicitudes_inclusion**: Control de fechas por periodo y año.
- **cursos_levantamiento**: Relación entre curso a matricular y curso a levantar.
- **solicitudes_levantamiento** y **solicitudes_inclusion**: Detalles específicos de cada tipo de solicitud.
- **horarios_grupos**: Horarios asignados a grupos específicos.
- **horarios_estudiante**: Horarios asignados a estudiantes según matrícula.
- **informe_matricula_estudiante**: Registro semestral de matrícula y horarios del estudiante.

### Relaciones Clave

- `usuarios` se relaciona con `roles`, `anteproyectos`, `solicitudes`, `registro_cursos_estudiante`, `informe_matricula_estudiante` y `notificaciones`.
- `solicitudes` se relaciona con `tipo_solicitudes`, `estado_solicitudes`, `usuarios`, `periodos`, `solicitudes_levantamiento`, `solicitudes_inclusion`.
- `cursos` se relaciona con `grupos`, `registro_cursos_estudiante`, `cursos_levantamiento`, `solicitudes_inclusion`.
- `periodos` se relaciona con `recepcion_solicitudes_*`, `solicitudes`, `informe_matricula_estudiante`.

---

### Valores Predefinidos

#### Roles de Usuario
```sql
INSERT INTO roles VALUES 
('Estudiante'), 
('Asistente'), 
('Profesora'), 
('Administrador');
```

#### Estados de Solicitud
```sql
INSERT INTO estados_solicitud VALUES 
('Pendiente'), 
('Aprobada'), 
('Rechazada');
```

#### Tipos de Solicitud
```sql
INSERT INTO tipos_solicitud VALUES 
('Levantamiento'), 
('Inclusion');
```

#### Períodos Académicos
```sql
INSERT INTO periodos VALUES 
('Verano'), 
('Semestre I'), 
('Semestre II');
```


#### Estado Anteproyectos
```sql
INSERT INTO estado_anteproyecto VALUES 
('Esperando Correcciones'), 
('Aprobada'), 
('Rechazada');
```

### Scripts de Base de Datos

#### Creación de Tablas
```sql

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
    dia VARCHAR(20) NOT NULL,        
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
    estudiante VARCHAR(20),         
    curso VARCHAR(255),             
    nota DECIMAL(5,2),                       
    estado VARCHAR(10) NOT NULL,             
    PRIMARY KEY (estudiante, curso),         
    FOREIGN KEY (curso) REFERENCES cursos(codigo),  
    FOREIGN KEY (estudiante) REFERENCES usuarios(carne)
);

CREATE TABLE informe_matricula_estudiante (
	id INT AUTO_INCREMENT PRIMARY KEY,
	estudiante VARCHAR(20) NOT NULL ,         estudiante
    periodo INT NOT NULL,         
    anho YEAR NOT NULL,                     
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
    id SERIAL PRIMARY KEY,        
    usuario VARCHAR(255) NOT NULL,
    texto VARCHAR(255) NOT NULL,
    fecha DATE NOT NULL,    
    hora TIME NOT NULL,
    activa BOOLEAN DEFAULT 0,
    FOREIGN KEY (usuario) REFERENCES usuarios(carne),
    UNIQUE (usuario, texto, fecha, hora)
);

```

---

## API Backend

### Arquitectura de la API

#### Patrón de Diseño
El backend utiliza una arquitectura en capas:
- **Rutas (Routes)**: Manejo de endpoints HTTP
- **Servicios (Services)**: Lógica de negocio
- **Dominio (Domain)**: Representación de datos
- **Repositorios (Repositories)**: Conexión a base de datos

### Endpoints Principales

#### Anteproyectos

- POST /anteproyectos/anteproyectos_excel       # Registrar anteproyectos desde archivo Excel
- GET /anteproyectos/get_all                    # Obtener todos los anteproyectos
- POST /anteproyectos/agregar_anteproyecto      # Agregar anteproyecto manualmente


#### Cursos

- POST /curso/                             # Crear curso
- GET /curso/get_all                       # Obtener todos los cursos
- GET /curso/codigo/<codigo>               # Obtener curso por código
- GET /curso/by_state                      # Obtener cursos por estado
- PUT /curso/editar/<codigo>               # Editar curso
- DELETE /curso/                           # Eliminar cursos (por lista de códigos)

- GET /curso/posibles_levantar             # Obtener cursos levantables para un curso específico
- GET /curso/indispensables                # Obtener cursos indispensables para un curso específico

#### Estadisticas

- GET /estadisticas/profesor      # Datos para el dashboard de la profesora
- GET /estadisticas/asistente     # Datos para el dashboard de la asistente

#### Grupos

- GET /grupos/                                   # Obtener todos los grupos
- GET /grupos/filter_by_codigo_curso             # Obtener grupos por código de curso (query param: codigo_curso)
- GET /grupos/get_grupo                          # Obtener grupo por código de curso y número (query params: codigo_curso, numero_grupo)
- PUT /grupos/update_grupo                       # Actualizar grupo (JSON: codigo_curso, numero, cupos, horarios)
- DELETE /grupos/<codigo_curso>                  # Eliminar grupos (JSON: grupos)


#### Login
- POST /login                                   # Autenticación de usuario y generación de token JWT  
- GET /login/me                                # Obtener información del usuario autenticado actual  
- POST /login/generar_contraseña_temporal      # Generar contraseña temporal (JSON: email)  
- POST /login/restablecer_contraseña            # Restablecer contraseña (JSON: email, new_password, old_password)  
- GET /login/role                              # Obtener rol del usuario desde token JWT  
- POST /login/logout                           # Cerrar sesión y eliminar token JWT  

#### Notificaciones

- POST /notificaciones/notificar_resultados             # Notificar a todos los estudiantes los resultados de solicitudes (JSON: solicitudes)
- POST /notificaciones/notificar_asistente              # Notificar a la asistente sobre una nueva solicitud (JSON: carne_estudiante, tipo_solicitud)
- GET /notificaciones/existen_nuevas_notificaciones     # Verificar si hay nuevas notificaciones para el usuario autenticado (JWT en cookies)
- GET /notificaciones/                                   # Obtener las notificaciones del usuario autenticado (JWT en cookies)
- GET /notificaciones/delete                             # Eliminar todas las notificaciones del usuario autenticado (JWT en cookies)
- GET /notificaciones/delete/int:id                   # Eliminar una notificación específica del usuario autenticado (JWT en cookies)

#### Recepción Solicitudes

- PUT /recepcion/inclusion/cambiar_estado                  # Alternar estado de recepción de solicitudes de inclusión (JSON: periodo)
- PUT /recepcion/levantamiento/cambiar_estado               # Alternar estado de recepción de solicitudes de levantamiento (JSON: periodo)
- POST /recepcion/inclusion/asignar_fechas                  # Asignar fechas para recepción de inclusión y programar job (JSON: fecha_inicial, fecha_final, periodo)
- POST /recepcion/levantamiento/asignar_fechas              # Asignar fechas para recepción de levantamiento y programar job (JSON: fecha_inicial, fecha_final, periodo)
- GET /recepcion/inclusion/periodo_recepcion                 # Obtener periodo de recepción de inclusión (query param: periodo)
- GET /recepcion/levantamiento/periodo_recepcion             # Obtener periodo de recepción de levantamiento (query param: periodo)
- GET /recepcion/get_periodos_recepcion_activos              # Obtener periodos activos de recepción para levantamiento e inclusión

#### Reporte

- GET /reporte/pdf            # Descargar reporte de solicitudes en formato PDF (Roles permitidos: Asistente, Administrador)
- GET /reporte/excel          # Descargar reporte de solicitudes en formato Excel (Roles permitidos: Asistente, Administrador)


#### Solicitudes

- GET /solicitudes/historial/estudiante  
  Obtener historial de solicitudes del estudiante autenticado.  
  Roles permitidos: Administrador, Estudiante

- GET /solicitudes/historial  
  Listar todas las solicitudes existentes.  
  Roles permitidos: Administrador, Asistente

- DELETE /solicitudes/asistente/eliminar  
  Eliminar solicitudes (Asistente o Administrador).  
  JSON body: { "id_solicitudes": [...] }

- DELETE /solicitudes/estudiante/eliminar  
  Estudiante elimina sus propias solicitudes.  
  JSON body: { "id_solicitudes": [...] }

- DELETE /solicitudes/levantamiento/eliminar  
  Eliminar solicitudes de levantamiento.  
  JSON body: { "id_solicitudes": [...] }  
  Roles permitidos: Administrador, Asistente, Estudiante

- DELETE /solicitudes/inclusion/eliminar  
  Eliminar solicitudes de inclusión.  
  JSON body: { "id_solicitudes": [...] }  
  Roles permitidos: Administrador, Asistente, Estudiante

- POST /solicitudes/inclusion/editar  
  Modificar solicitud de inclusión (Estudiante).  
  JSON body con campos: id_solicitud, curso, grupo, situacion_especial, requiere_levantamiento, curso_levantar

- POST /solicitudes/inclusion/validar_informe_matricula  
  Validar archivo PDF informe matrícula.  
  FormData con archivo `informe` y campos `carne`, `periodo`, `anho`

- POST /solicitudes/inclusion/crear  
  Crear nueva solicitud de inclusión.  
  JSON body con carne, curso_matricular, grupo, curso_levantar, situacion_especial

- POST /solicitudes/levantamiento/validar_registro_notas  
  Validar archivo registro de notas para levantamiento.  
  FormData con archivo `registro_notas` y campo `carne`

- POST /solicitudes/levantamiento/crear  
  Crear nueva solicitud de levantamiento.  
  JSON body con carne, curso_matricular, curso_levantar, situacion_especial

- POST /solicitudes/levantamiento/modificar  
  Modificar solicitud de levantamiento.  
  JSON body con id_solicitud, nuevo_curso_matricular, nuevo_curso_levantar, situacion_especial

- POST /solicitudes/inclusion/aprobar  
  Aprobar solicitud de inclusión (Asistente).  
  JSON body con id

- POST /solicitudes/inclusion/rechazar  
  Rechazar solicitud de inclusión con retroalimentación (Asistente).  
  JSON body con id, retroalimentacion

- POST /solicitudes/levantamiento/aprobar  
  Aprobar solicitud de levantamiento (Asistente).  
  JSON body con id

- POST /solicitudes/levantamiento/rechazar  
  Rechazar solicitud de levantamiento con retroalimentación (Asistente).  
  JSON body con id, retroalimentacion

- GET /solicitudes/inclusion/get_all  
  Listar todas las solicitudes de inclusión.  
  Roles permitidos: Asistente, Administrador

- GET /solicitudes/inclusion/get_cupos?id=  
  Obtener cupos de solicitud de inclusión por id.  
  Roles permitidos: Asistente, Administrador

- GET /solicitudes/levantamiento/get_all  
  Listar todas las solicitudes de levantamiento.  
  Roles permitidos: Asistente, Administrador


#### Usuario

- POST /usuarios/crear_usuario            # Crear usuario manualmente (Roles permitidos: Asistente, Administrador)
- POST /usuarios/usuarios_excel            # Registrar múltiples usuarios desde archivo Excel (Roles permitidos: Asistente, Administrador)
- PUT /usuarios/<carne>                    # Modificar usuario existente por carne (Roles permitidos: Asistente, Administrador)
- DELETE /usuarios/                        # Eliminar usuarios (Roles permitidos: Asistente, Administrador)
- GET /usuarios/                          # Obtener todos los usuarios (Roles permitidos: Asistente, Administrador)
- GET /usuarios/update_perfil             # Actualizar perfil del usuario actual (Roles permitidos: Estudiante, Asistente, Administrador)
- GET /usuarios/me                        # Obtener perfil del usuario actual (Roles permitidos: Estudiante, Administrador)


## Frontend

### Arquitectura del Frontend

#### Estructura de Componentes
El frontend utiliza una arquitectura basada en componentes funcionales de React con hooks:

```jsx
// Ejemplo de componente con hooks
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CrearLevantamientoForm = () => {
    const [cursoMatricular, setCursoMatricular] = useState('');
    const [requisitoLevantar, setRequisitoLevantar] = useState('');
    const [situacionEspecial, setSituacionEspecial] = useState('');
    
    useEffect(() => {
        // Cargar datos iniciales
        loadCursos();
    }, []);
    
    const handleSubmit = async (event) => {
        event.preventDefault();
        try {
            const response = await axios.post('/api/solicitudes/levantamiento/crear', {
                curso_matricular: cursoMatricular,
                curso_levantar: requisitoLevantar,
                situacion_especial: situacionEspecial
            });
            // Manejar respuesta
        } catch (error) {
            console.error('Error:', error);
        }
    };
    
    return (
        <form onSubmit={handleSubmit}>
            {/* Formulario */}
        </form>
    );
};
```

#### Gestión de Estado
```jsx
// Hook personalizado para gestión de usuario
const useCurrentUser = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await axios.get('/api/usuarios/current');
                setUser(response.data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        
        fetchUser();
    }, []);
    
    return { user, loading, error };
};
```

#### Comunicación con API
```jsx
// Configuración de Axios
const API_URL = process.env.NODE_ENV === 'production' 
    ? 'https://api.production.com' 
    : 'http://localhost:5000';

axios.defaults.withCredentials = true;

// Interceptor para manejo de errores
axios.interceptors.response.use(
    response => response,
    error => {
        if (error.response?.status === 401) {
            // Redirigir a login
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);
```

### Componentes Principales

#### Tabla Genérica
```jsx
const Tabla = ({ data, headers, onDoubleClick, checkbox = false }) => {
    const [selectedItems, setSelectedItems] = useState([]);
    
    const handleSelectAll = (event) => {
        if (event.target.checked) {
            setSelectedItems(data.map((_, index) => index));
        } else {
            setSelectedItems([]);
        }
    };
    
    return (
        <table className="custom-table">
            <thead>
                <tr>
                    {checkbox && (
                        <th>
                            <input 
                                type="checkbox" 
                                onChange={handleSelectAll}
                                checked={selectedItems.length === data.length}
                            />
                        </th>
                    )}
                    {headers.map((header, index) => (
                        <th key={index}>{header}</th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {data.map((item, index) => (
                    <tr 
                        key={index} 
                        onDoubleClick={() => onDoubleClick?.(item)}
                        className={selectedItems.includes(index) ? 'selected' : ''}
                    >
                        {checkbox && (
                            <td>
                                <input 
                                    type="checkbox"
                                    checked={selectedItems.includes(index)}
                                    onChange={(e) => {
                                        if (e.target.checked) {
                                            setSelectedItems([...selectedItems, index]);
                                        } else {
                                            setSelectedItems(selectedItems.filter(i => i !== index));
                                        }
                                    }}
                                />
                            </td>
                        )}
                        {Object.values(item).map((value, cellIndex) => (
                            <td key={cellIndex}>{value}</td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    );
};
```

#### Modal de Mensajes
```jsx
const ModalMessage = ({ tipo, mensaje, onClose, onConfirm }) => {
    const [isVisible, setIsVisible] = useState(false);
    
    useEffect(() => {
        if (mensaje) {
            setIsVisible(true);
        }
    }, [mensaje]);
    
    const handleClose = () => {
        setIsVisible(false);
        setTimeout(() => onClose(), 300);
    };
    
    return (
        <div className={`modal-overlay ${isVisible ? 'visible' : ''}`}>
            <div className="modal-content">
                <h3>{getModalTitle(tipo)}</h3>
                <p>{mensaje}</p>
                <div className="modal-buttons">
                    {tipo === 2 ? (
                        <>
                            <button onClick={onConfirm}>Confirmar</button>
                            <button onClick={handleClose}>Cancelar</button>
                        </>
                    ) : (
                        <button onClick={handleClose}>Aceptar</button>
                    )}
                </div>
            </div>
        </div>
    );
};
```

### Routing
```jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

const App = () => {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/historialEstudiante" element={<HistorialEstudiante />} />
                <Route path="/historial" element={<Historial />} />
                <Route path="/usuarios" element={<Usuarios />} />
                <Route path="/cursos" element={<Cursos />} />
                <Route path="/levantamiento" element={<CrearLevantamientoForm />} />
                <Route path="/inclusion" element={<CrearInclusionForm />} />
                <Route path="/anteproyectos" element={<Anteproyecto />} />
                <Route path="/programacion" element={<Programacion />} />
                <Route path="/perfil" element={<Perfil />} />
            </Routes>
        </Router>
    );
};
```

---


## Requisitos

- **Node.js**: 16.0.0 o superior
- **Python**: 3.8 o superior
- **MySQL**: 8.0 o superior
- **Git**: 2.30 o superior

## Restricciones
- No se permite el ingreso a la app desde un dispositivo Iphone, esto debido a politicas de CORS y Seguridad


## Ejecución del Sistema

Para ejecutar el sistema, se deben seguir los siguientes pasos:

### Clonación del Repositorio

```bash
git clone https://github.com/usuario/Levantamiento-de-Requisitos-e-Inclusiones.git
```

### API RESTful

### 1. Ubicación en el directorio de la API
```bash
cd Levantamiento-de-Requisitos-e-Inclusiones/Backend
```

### 2. Entorno Virtual
```bash
# Crear entorno virtual
python -m venv venv

# Activar entorno virtual
# Windows
venv\Scripts\activate
# Linux/Mac
source venv/bin/activate
```

### 3. Instalación de Dependencias
```bash
pip install -r requirements.txt
```

### 4. Configuración de Variables de Entorno
```bash
# Crear archivo .env
touch .env
```

```env
# .env file

# Base de datos
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=password
DB_NAME=levantamiento_requisitos

# JWT
JWT_SECRET_KEY=secret_key

# Credenciales Emaik
GMAIL=email
GMAIL_PASSWORD=password
GMAIL_PASSWORD_GENERATED=password_generated

```

### 5. Configuración de Cookies

#### Desarrollo 
```python
app.config['SESSION_COOKIE_SECURE'] = True
app.config['SESSION_COOKIE_HTTPONLY'] = True
app.config['SESSION_COOKIE_SAMESITE'] = 'None'
``` 
#### Producción 
```python
app.config['SESSION_COOKIE_SECURE'] = False
app.config['SESSION_COOKIE_SAMESITE'] = 'Lax'
```

### 5. Ejecutar Servidor

#### Desarrollo

```bash
python app.py
```

#### Producción

1. Gunicorn

```
gunicorn --bind 0.0.0.0:8000 --workers 4 --timeout 120 app:app
```

2. Nginx -> Proxy

```
server {
    listen 80;
    server_name tu_dominio_o_ip;

    location / {
        proxy_pass http://127.0.0.1:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

### React

#### 1. Navegación al Directorio Frontend
```bash
cd Levantamiento-de-Requisitos-e-Inclusiones/Frontend
```

#### 2. Instalación de Dependencias
```bash
npm install
```

#### 3. Configuración de Variables de Entorno
```bash
# Crear archivo .env
touch .env.local
```

```env
# .env.local
REACT_APP_API_URL=http://localhost:5000
```

#### 4. Ejecutar Servidor

##### Desarrollo

```bash
npm run dev
```

---

## Integración y despliegue CI/CD

Se utiliza **GitHub Actions** para automatizar el proceso de **Integración Continua (CI)** y **Despliegue Continuo (CD)**.

Se crearon dos workflows independientes:

- Uno para la aplicación **React**.
- Otro para la **API REST**.

Ambos workflows ".yaml" se encuentran en el directorio `.github/workflows`.


---

## Seguridad

### Autenticación y Autorización
- Se utiliza **JWT (JSON Web Tokens)** junto con **cookies seguras** para gestionar la autenticación de los usuarios.
- Las rutas protegidas en la API requieren un token válido para acceder.
- Roles y permisos definidos para restringir acceso a ciertas funcionalidades (por ejemplo, admin, usuario estándar).

### Protección de Datos
- Las contraseñas se almacenan **hasheadas** utilizando un algoritmo seguro (como bcrypt).
- Toda la comunicación entre el frontend (React) y la API se realiza mediante **HTTPS**, garantizando la confidencialidad y seguridad de los datos transmitidos.
- No se almacenan datos sensibles en texto plano.

### Seguridad en la API
- Se aplican reglas estrictas de **CORS** para limitar el acceso a dominios autorizados.

### Seguridad en el Frontend
- Se implementan medidas para prevenir ataques XSS y CSRF.
- Uso obligatorio de **HTTPS** para todas las comunicaciones entre cliente y servidor.

### Gestión de Sesiones
- La autenticación se maneja con JWT almacenados en **cookies seguras y HttpOnly** para mayor protección contra ataques.
- Los tokens tienen un tiempo de expiración definido.



## Apéndices

### A. Diccionario de Datos



#### Tabla: usuarios
| Campo | Tipo | Longitud | Nulo | Clave | Descripción |
|-------|------|----------|------|-------|-------------|
| carne | VARCHAR | 20 | NO | PK | Carné estudiantil único |
| nombre | VARCHAR | 100 | NO | | Nombre del usuario |
| apellidos | VARCHAR | 100 | NO | | Apellidos del usuario |
| correo | VARCHAR | 100 | NO | UK | Correo electrónico institucional |
| contraseña | VARCHAR | 255 | NO | | Contraseña encriptada |
| rol | ENUM | | NO | | Rol del usuario (Estudiante, Asistente, Profesora, Administrador) |
| fecha_creacion | TIMESTAMP | | NO | | Fecha de creación del registro |

#### Tabla: solicitudes
| Campo | Tipo | Longitud | Nulo | Clave | Descripción |
|-------|------|----------|------|-------|-------------|
| id | INT | | NO | PK | Identificador único de solicitud |
| carne_estudiante | VARCHAR | 20 | NO | FK | Carné del estudiante solicitante |
| tipo | ENUM | | NO | | Tipo de solicitud (Levantamiento, Inclusion) |
| curso_matricular | VARCHAR | 20 | NO | FK | Código del curso a matricular |
| curso_levantar | VARCHAR | 20 | SÍ | FK | Código del prerequisito a levantar |
| grupo | INT | | SÍ | | Número de grupo para inclusión |
| periodo | ENUM | | NO | | Período académico |
| anho | YEAR | | NO | | Año académico |
| situacion_especial | TEXT | | SÍ | | Justificación del estudiante |
| estado | ENUM | | NO | | Estado de la solicitud |
| retroalimentacion | TEXT | | SÍ | | Comentarios del asistente |
| fecha_solicitud | TIMESTAMP | | NO | | Fecha de creación |
| fecha_actualizacion | TIMESTAMP | | NO | | Fecha de última modificación |



### B. Códigos de Error

#### Errores de Autenticación (4xx)
- **401**: Token JWT inválido o expirado
- **403**: Permisos insuficientes para la operación
- **404**: Usuario no encontrado

#### Errores de Validación (4xx)
- **400**: Datos de entrada inválidos

#### Errores del Servidor (5xx)
- **500**: Error interno del servidor
- **503**: Servicio no disponible temporalmente


*Este manual técnico está sujeto a actualizaciones conforme evolucione el sistema. Mantenga la documentación actualizada con cada cambio significativo en el código.*

**Versión del Manual**: 1.0  
**Última Actualización**: Junio 2025
**Mantenido por**: Equipo de Desarrollo ProyectoX


