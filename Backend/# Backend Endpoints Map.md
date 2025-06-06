# Backend Endpoints Map

This document outlines the API endpoints for the backend, detailing their purpose, required roles, request parameters/body, and expected responses.

## Authentication
- `POST /login` - Login authentication (Public)
    - **Asks:**
        - Body (JSON): `{"carne": "string", "contrasena": "string"}`
    - **Returns (200 OK):**
        - Body (JSON): `{"token": "string", "user": {"carne": "string", "nombre": "string", "apellido": "string", "rol": "string", "email": "string"}}`
    - **Returns (400 Bad Request / 401 Unauthorized):**
        - Body (JSON): `{"error": "mensaje descriptivo"}`

## Solicitudes (Requests)
- `GET /solicitudes/historial/estudiante` - Get current student's request history (Estudiante, Asistente, Admin)
    - **Asks:**
        - Headers: `Authorization: Bearer <jwt_token>`
    - **Returns (200 OK):**
        - Body (JSON): `[{"id": int, "tipo": "string", "estado": "string", "curso_matricular": "string", "periodo": "string", "anho": int, "situacion_especial": "string", "retroalimentacion": "string", ...}]`
    - **Returns (401 Unauthorized / 403 Forbidden):**
        - Body (JSON): `{"error": "mensaje descriptivo"}`

- `GET /solicitudes/historial` - List all requests (Asistente)
    - **Asks:**
        - Headers: `Authorization: Bearer <jwt_token>`
    - **Returns (200 OK):**
        - Body (JSON): Array of all solicitations, similar structure to `/historial/estudiante`.

- `POST /solicitudes/levantamiento/validar_registro_notas` - Validate grade report (Estudiante)
    - **Asks:**
        - Headers: `Authorization: Bearer <jwt_token>`
        - Form-data: `archivo` (file: PDF), `carne` (string)
    - **Returns (200 OK / 400 Bad Request):**
        - Body (JSON): `{"valor": true|false, "mensaje": "mensaje descriptivo"}`

- `POST /solicitudes/levantamiento/crear` - Create prerequisite waiver request (Estudiante)
    - **Asks:**
        - Headers: `Authorization: Bearer <jwt_token>`
        - Body (JSON): `{"carne": "string", "periodo": int, "anho": int, "curso_matricular": "string", "curso_levantar": "string", "situacion_especial": "string"}`
    - **Returns (201 Created / 400 Bad Request):**
        - Body (JSON): `{"valor": true|false, "mensaje": "mensaje descriptivo", "id_solicitud_creada": int (optional)}`

- `POST /solicitudes/levantamiento/modificar` - Modify prerequisite waiver request (Estudiante)
    - **Asks:**
        - Headers: `Authorization: Bearer <jwt_token>`
        - Body (JSON): `{"id_solicitud": int, "nuevo_curso_matricular": "string", "nuevo_curso_levantar": "string"}`
    - **Returns (200 OK / 400 Bad Request):**
        - Body (JSON): `{"valor": true|false, "mensaje": "mensaje descriptivo"}`

- `POST /solicitudes/levantamiento/eliminar` - Delete prerequisite waiver request (Asistente, Estudiante)
    - **Asks:**
        - Headers: `Authorization: Bearer <jwt_token>`
        - Body (JSON): `{"id_solicitud": int}`
    - **Returns (200 OK / 400 Bad Request / 404 Not Found):**
        - Body (JSON): `{"valor": true|false, "mensaje": "mensaje descriptivo"}`

- `POST /solicitudes/levantamiento/aprobar` - Approve prerequisite waiver request (Asistente)
    - **Asks:**
        - Headers: `Authorization: Bearer <jwt_token>`
        - Body (JSON): `{"id_solicitud": int}`
    - **Returns (200 OK / 400 Bad Request):**
        - Body (JSON): `{"valor": true|false, "mensaje": "mensaje descriptivo"}`

- `POST /solicitudes/levantamiento/rechazar` - Reject prerequisite waiver request (Asistente)
    - **Asks:**
        - Headers: `Authorization: Bearer <jwt_token>`
        - Body (JSON): `{"id_solicitud": int, "retroalimentacion": "string"}`
    - **Returns (200 OK / 400 Bad Request):**
        - Body (JSON): `{"valor": true|false, "mensaje": "mensaje descriptivo"}`

- `POST /solicitudes/inclusion/validar_informe_matricula` - Validate enrollment report (Estudiante)
    - **Asks:**
        - Headers: `Authorization: Bearer <jwt_token>`
        - Form-data: `archivo` (file: PDF), `carne` (string), `periodo` (int), `anho` (int)
    - **Returns (200 OK / 400 Bad Request):**
        - Body (JSON): `{"valor": true|false, "mensaje": "mensaje descriptivo"}`

- `POST /solicitudes/inclusion/crear` - Create inclusion request (Estudiante)
    - **Asks:**
        - Headers: `Authorization: Bearer <jwt_token>`
        - Body (JSON): `{"carne": "string", "periodo": int, "anho": int, "curso_matricular": "string", "grupo": "string", "curso_levantar": "string" (optional, if requiere_levantamiento is true), "situacion_especial": "string"}`
    - **Returns (201 Created / 400 Bad Request):**
        - Body (JSON): `{"valor": true|false, "mensaje": "mensaje descriptivo", "id_solicitud_creada": int (optional)}`

- `POST /solicitudes/inclusion/editar` - Edit inclusion request (Estudiante)
    - **Asks:**
        - Headers: `Authorization: Bearer <jwt_token>`
        - Body (JSON): `{"id_solicitud": int, "curso": "string", "grupo": "string", "situacion_especial": "string", "requiere_levantamiento": "string" ("si" or "no")}`
    - **Returns (200 OK / 400 Bad Request):**
        - Body (JSON): `{"valor": true|false, "mensaje": "mensaje descriptivo"}`

- `POST /solicitudes/inclusion/eliminar` - Delete inclusion request (Asistente, Estudiante)
    - **Asks:**
        - Headers: `Authorization: Bearer <jwt_token>`
        - Body (JSON): `{"id_solicitud": int}`
    - **Returns (200 OK / 400 Bad Request / 404 Not Found):**
        - Body (JSON): `{"valor": true|false, "mensaje": "mensaje descriptivo"}`

- `POST /solicitudes/inclusion/aprobar` - Approve inclusion request (Asistente)
    - **Asks:**
        - Headers: `Authorization: Bearer <jwt_token>`
        - Body (JSON): `{"id_solicitud": int}`
    - **Returns (200 OK / 400 Bad Request):**
        - Body (JSON): `{"valor": true|false, "mensaje": "mensaje descriptivo"}`

- `POST /solicitudes/inclusion/rechazar` - Reject inclusion request (Asistente)
    - **Asks:**
        - Headers: `Authorization: Bearer <jwt_token>`
        - Body (JSON): `{"id_solicitud": int, "retroalimentacion": "string"}`
    - **Returns (200 OK / 400 Bad Request):**
        - Body (JSON): `{"valor": true|false, "mensaje": "mensaje descriptivo"}`

## Usuarios (Users)
- `GET /usuarios/me` - Get current user's details (Estudiante, Asistente, Profesora, Admin)
    - **Asks:**
        - Headers: `Authorization: Bearer <jwt_token>`
    - **Returns (200 OK):**
        - Body (JSON): `{"carne": "string", "nombre": "string", "apellido": "string", "email": "string", "rol": "string"}`
    - **Returns (401 Unauthorized):**
        - Body (JSON): `{"error": "Token inválido o expirado"}`

- `POST /usuarios/crear_usuario` - Create user manually (Asistente)
    - **Asks:**
        - Headers: `Authorization: Bearer <jwt_token>`
        - Body (JSON): `{"carne": "string", "nombre": "string", "apellido": "string", "email": "string", "contrasena": "string", "rol": int}`
    - **Returns (201 Created):**
        - Body (JSON): `{"mensaje": "Usuario creado exitosamente", "usuario": {"carne": "string", "nombre": "string", ...}}`
    - **Returns (400 Bad Request):**
        - Body (JSON): `{"error": "mensaje descriptivo"}`

- `POST /usuarios/usuarios_excel` - Create users from Excel (Asistente)
    - **Asks:**
        - Headers: `Authorization: Bearer <jwt_token>`
        - Form-data: `archivo` (file: Excel)
    - **Returns (201 Created / 200 OK for partial success):**
        - Body (JSON): `{"mensaje": "Usuarios procesados", "creados": [], "errores": []}`
    - **Returns (400 Bad Request / 500 Internal Server Error):**
        - Body (JSON): `{"error": "mensaje descriptivo"}`

- `PUT /usuarios/<carne>` - Modify user (Asistente)
    - **Asks:**
        - Headers: `Authorization: Bearer <jwt_token>`
        - URL Parameter: `carne` (string)
        - Body (JSON): `{"nombre": "string" (optional), "apellido": "string" (optional), "email": "string" (optional), "rol": int (optional), "activo": boolean (optional)}`
    - **Returns (200 OK):**
        - Body (JSON): `{"mensaje": "Usuario actualizado", "usuario": {"carne": "string", ...}}`
    - **Returns (400 Bad Request / 404 Not Found):**
        - Body (JSON): `{"error": "mensaje descriptivo"}`

- `DELETE /usuarios/<carne>` - Delete user (Asistente)
    - **Asks:**
        - Headers: `Authorization: Bearer <jwt_token>`
        - URL Parameter: `carne` (string)
    - **Returns (200 OK):**
        - Body (JSON): `{"mensaje": "Usuario desactivado/eliminado"}`
    - **Returns (400 Bad Request / 404 Not Found):**
        - Body (JSON): `{"error": "mensaje descriptivo"}`

## Cursos (Courses)
- `POST /curso/` - Create course (Asistente)
    - **Asks:**
        - Headers: `Authorization: Bearer <jwt_token>`
        - Body (JSON): `{"codigo": "string", "nombre": "string", "estado": boolean (optional, default: true), "tipo": int (optional)}`
    - **Returns (201 Created):**
        - Body (JSON): `{"mensaje": "Curso creado", "curso": {"codigo": "string", "nombre": "string", "estado": boolean, "tipo": int, ...}}`
    - **Returns (400 Bad Request):**
        - Body (JSON): `{"error": "mensaje descriptivo"}`

- `GET /curso/get_all` - Get all courses (Asistente, Estudiante)
    - **Asks:**
        - Headers: `Authorization: Bearer <jwt_token>`
    - **Returns (200 OK):**
        - Body (JSON): `[{"codigo": "string", "nombre": "string", "estado": boolean, "tipo": int, "activo": boolean, ...}]`

- `GET /curso/codigo/<codigo>` - Get course by code (Asistente)
    - **Asks:**
        - Headers: `Authorization: Bearer <jwt_token>`
        - URL Parameter: `codigo` (string)
    - **Returns (200 OK):**
        - Body (JSON): `{"codigo": "string", "nombre": "string", "estado": boolean, "tipo": int, "activo": boolean, ...}`
    - **Returns (404 Not Found):**
        - Body (JSON): `{"error": "Curso no encontrado"}`

- `GET /curso/by_state` - Get courses by state (Asistente, Estudiante)
    - **Asks:**
        - Headers: `Authorization: Bearer <jwt_token>`
        - Query Parameter: `estado=true` or `estado=false` (or `estado=1` / `estado=0`)
    - **Returns (200 OK):**
        - Body (JSON): Array of courses filtered by `estado`.

- `PUT /curso/editar/<codigo>` - Edit course (Asistente)
    - **Asks:**
        - Headers: `Authorization: Bearer <jwt_token>`
        - URL Parameter: `codigo` (string)
        - Body (JSON): `{"nombre": "string" (optional), "estado": boolean (optional), "tipo": int (optional), "activo": boolean (optional), "nuevo_codigo": "string" (optional)}`
    - **Returns (200 OK):**
        - Body (JSON): `{"mensaje": "Curso actualizado", "curso": {"codigo": "string", ...}}`
    - **Returns (400 Bad Request / 404 Not Found):**
        - Body (JSON): `{"error": "mensaje descriptivo"}`

- `DELETE /curso/eliminar/<codigo>` - Delete course (Asistente)
    - **Asks:**
        - Headers: `Authorization: Bearer <jwt_token>`
        - URL Parameter: `codigo` (string)
    - **Returns (200 OK):**
        - Body (JSON): `{"mensaje": "Curso desactivado/eliminado"}`
    - **Returns (400 Bad Request / 404 Not Found):**
        - Body (JSON): `{"error": "mensaje descriptivo"}`

## Grupos (Groups)
- `POST /grupos/crear_grupo` - Create group (Asistente)
    - **Asks:**
        - Headers: `Authorization: Bearer <jwt_token>`
        - Body (JSON): `{"codigo_curso": "string", "numero": int, "cupos": int, "horarios": [{"dia": "string", "hora_entrada": "HH:MM:SS", "hora_salida": "HH:MM:SS"}, ...]}`
    - **Returns (201 Created):**
        - Body (JSON): `{"mensaje": "Grupo creado", "grupo": {"id": int, "codigo_curso": "string", ...}}`
    - **Returns (400 Bad Request):**
        - Body (JSON): `{"error": "mensaje descriptivo"}`

- `GET /grupos/` - Get all groups (Asistente)
    - **Asks:**
        - Headers: `Authorization: Bearer <jwt_token>`
    - **Returns (200 OK):**
        - Body (JSON): `[{"id": int, "codigo_curso": "string", "numero": int, "cupos": int, "horarios": [...]}]`

- `POST /grupos/modificar_grupo` - Modify group (Asistente)
    - **Asks:**
        - Headers: `Authorization: Bearer <jwt_token>`
        - Body (JSON): `{"id": int (group_id), "codigo_curso": "string" (optional), "numero": int (optional), "cupos": int (optional), "horarios": [{"id": int (horario_id, optional), "dia": "string", ...}] (optional)}`
    - **Returns (200 OK):**
        - Body (JSON): `{"mensaje": "Grupo modificado", "grupo": {"id": int, ...}}`
    - **Returns (400 Bad Request / 404 Not Found):**
        - Body (JSON): `{"error": "mensaje descriptivo"}`

- `DELETE /grupos/<codigo_curso>/<int:numero_grupo>` - Delete group (Asistente)
    - **Asks:**
        - Headers: `Authorization: Bearer <jwt_token>`
        - URL Parameters: `codigo_curso` (string), `numero_grupo` (int)
    - **Returns (200 OK):**
        - Body (JSON): `{"mensaje": "Grupo eliminado"}`
    - **Returns (400 Bad Request / 404 Not Found):**
        - Body (JSON): `{"error": "mensaje descriptivo"}`

## Anteproyectos (Pre-projects)
- `POST /anteproyectos/anteproyectos_excel` - Register pre-projects from Excel (Profesora)
    - **Asks:**
        - Headers: `Authorization: Bearer <jwt_token>`
        - Form-data: `archivo` (file: Excel)
    - **Returns (201 Created / 200 OK for partial success):**
        - Body (JSON): `{"anteproyectos_creados": [], "errores": []}`
    - **Returns (400 Bad Request / 500 Internal Server Error):**
        - Body (JSON): `{"error": "mensaje descriptivo"}`

- `GET /anteproyectos/get_all` - Get all pre-projects (Profesora, Asistente)
    - **Asks:**
        - Headers: `Authorization: Bearer <jwt_token>`
    - **Returns (200 OK):**
        - Body (JSON): `[{"carne": "string", "estado": int, "empresa": "string", "contexto": "string"}]`

## Recepción de Solicitudes (Request Reception)
- `PUT /recepcion/levantamiento/toggle` - Toggle prerequisite waiver reception status for current period (Asistente)
    - **Asks:**
        - Headers: `Authorization: Bearer <jwt_token>`
    - **Returns (200 OK):**
        - Body (JSON): `{"mensaje": "Estado actualizado correctamente.", "nuevo_estado": true|false}`
    - **Returns (404 Not Found):**
        - Body (JSON): `{"error": "No se encontró un registro para el periodo y año actual."}`

- `PUT /recepcion/inclusion/toggle` - Toggle inclusion reception status for current period (Asistente)
    - **Asks:**
        - Headers: `Authorization: Bearer <jwt_token>`
    - **Returns (200 OK):**
        - Body (JSON): `{"mensaje": "Estado actualizado correctamente.", "nuevo_estado": true|false}`
    - **Returns (404 Not Found):**
        - Body (JSON): `{"error": "No se encontró un registro para el periodo y año actual."}`

- `PUT /recepcion/inclusion/toggle_param` - Toggle inclusion reception with parameters (Asistente)
    - **Asks:**
        - Headers: `Authorization: Bearer <jwt_token>`
        - Body (JSON): `{"periodo": int, "anho": int, "estado": boolean}`
    - **Returns (200 OK):**
        - Body (JSON): `{"mensaje": "Estado de recepción de inclusiones actualizado", "nuevo_estado": boolean, "periodo": int, "anho": int}`
    - **Returns (400 Bad Request / 404 Not Found):**
        - Body (JSON): `{"error": "mensaje descriptivo"}`

- `PUT /recepcion/levantamiento/toggle_param` - Toggle prerequisite waiver reception with parameters (Asistente)
    - **Asks:**
        - Headers: `Authorization: Bearer <jwt_token>`
        - Body (JSON): `{"periodo": int, "anho": int, "estado": boolean}`
    - **Returns (200 OK):**
        - Body (JSON): `{"mensaje": "Estado de recepción de levantamientos actualizado", "nuevo_estado": boolean, "periodo": int, "anho": int}`
    - **Returns (400 Bad Request / 404 Not Found):**
        - Body (JSON): `{"error": "mensaje descriptivo"}`

- `POST /recepcion/inclusion/asignar_fechas` - Assign inclusion reception dates (Asistente)
    - **Asks:**
        - Headers: `Authorization: Bearer <jwt_token>`
        - Body (JSON): `{"periodo": int, "anho": int, "fecha_inicial": "YYYY-MM-DD HH:MM:SS" (string), "fecha_final": "YYYY-MM-DD HH:MM:SS" (string), "estado": boolean (optional)}`
    - **Returns (200 OK):**
        - Body (JSON): `{"mensaje": "Fechas de recepción de inclusiones asignadas", "recepcion": {"periodo": int, ...}}`
    - **Returns (400 Bad Request):**
        - Body (JSON): `{"error": "mensaje descriptivo"}`

- `POST /recepcion/levantamiento/asignar_fechas` - Assign prerequisite waiver reception dates (Asistente)
    - **Asks:**
        - Headers: `Authorization: Bearer <jwt_token>`
        - Body (JSON): `{"periodo": int, "anho": int, "fecha_inicial": "YYYY-MM-DD HH:MM:SS" (string), "fecha_final": "YYYY-MM-DD HH:MM:SS" (string), "estado": boolean (optional)}`
    - **Returns (200 OK):**
        - Body (JSON): `{"mensaje": "Fechas de recepción de levantamientos asignadas", "recepcion": {"periodo": int, ...}}`
    - **Returns (400 Bad Request):**
        - Body (JSON): `{"error": "mensaje descriptivo"}`

## Reportes (Reports)
- `GET /reporte/levantamientos/pdf` - Download prerequisite waiver report PDF (Public)
    - **Asks:**
        - (Optional) Query Parameters: e.g., `?periodo=1&anho=2025&estado=Aprobada`
    - **Returns (200 OK):**
        - File: PDF document
    - **Returns (500 Internal Server Error):**
        - Body (JSON): `{"error": "Error al generar el reporte"}`

- `GET /reporte/inclusiones/pdf` - Download inclusion report PDF (Public)
    - **Asks:**
        - (Optional) Query Parameters: e.g., `?periodo=1&anho=2025&estado=Aprobada`
    - **Returns (200 OK):**
        - File: PDF document
    - **Returns (500 Internal Server Error):**
        - Body (JSON): `{"error": "Error al generar el reporte"}`

- `GET /reporte/inclusiones/excel` - Download inclusion report Excel (Public)
    - **Asks:**
        - (Optional) Query Parameters: e.g., `?periodo=1&anho=2025&estado=Aprobada`
    - **Returns (200 OK):**
        - File: Excel (.xlsx) document
    - **Returns (500 Internal Server Error):**
        - Body (JSON): `{"error": "Error al generar el reporte"}`

- `GET /reporte/levantamientos/excel` - Download prerequisite waiver report Excel (Public)
    - **Asks:**
        - (Optional) Query Parameters: e.g., `?periodo=1&anho=2025&estado=Aprobada`
    - **Returns (200 OK):**
        - File: Excel (.xlsx) document
    - **Returns (500 Internal Server Error):**
        - Body (JSON): `{"error": "Error al generar el reporte"}`

## Estadísticas (Statistics)
- `GET /estadisticas/profesor` - Get professor dashboard statistics (Public)
    - **Asks:**
        - (Optional) Query Parameters: e.g., `?periodo=1&anho=2025`
    - **Returns (200 OK):**
        - Body (JSON): `{"total_anteproyectos_aprobados": int, "total_anteproyectos_pendientes": int, ...}`

- `GET /estadisticas/asistente` - Get assistant dashboard statistics (Public)
    - **Asks:**
        - (Optional) Query Parameters: e.g., `?periodo=1&anho=2025`
    - **Returns (200 OK):**
        - Body (JSON): `{"solicitudes_pendientes_inclusion": int, "solicitudes_aprobadas_levantamiento": int, ...}`

## Prueba (Testing)
- `GET /prueba/informe/<estudiante>/<periodo>/<anho>` - Get student enrollment report (Public)
    - **Asks:**
        - URL Parameters: `estudiante` (string), `periodo` (int), `anho` (int)
    - **Returns (200 OK):**
        - Body (JSON): Representation of the student's enrollment report (e.g., `{"carne": "string", "periodo": int, "anho": int, "cursos_matriculados": [...]}`)
    - **Returns (404 Not Found):**
        - Body (JSON): `{"error": "Informe no encontrado"}`

- `POST /prueba/email` - Send email (Public)
    - **Asks:**
        - Body (JSON): `{"to": "string", "subject": "string", "body": "string"}`
    - **Returns (200 OK):**
        - Body (JSON): `{"mensaje": "Email enviado (simulado)"}`
    - **Returns (500 Internal Server Error):**
        - Body (JSON): `{"error": "Error al enviar email"}`

## Role Permissions Summary

### Public (No authentication required)
- Login (`POST /login`)
- Report endpoints (`GET /reporte/*`)
- Statistics endpoints (`GET /estadisticas/*`)
- Testing endpoints (`GET /prueba/*`, `POST /prueba/email`)

### Estudiante
- View own request history (`GET /solicitudes/historial/estudiante`)
- Create prerequisite waiver request (`POST /solicitudes/levantamiento/crear`)
- Modify prerequisite waiver request (`POST /solicitudes/levantamiento/modificar`)
- Delete prerequisite waiver request (`POST /solicitudes/levantamiento/eliminar`)
- Validate grade report (`POST /solicitudes/levantamiento/validar_registro_notas`)
- Create inclusion request (`POST /solicitudes/inclusion/crear`)
- Edit inclusion request (`POST /solicitudes/inclusion/editar`)
- Delete inclusion request (`POST /solicitudes/inclusion/eliminar`)
- Validate enrollment report (`POST /solicitudes/inclusion/validar_informe_matricula`)
- View courses (`GET /curso/get_all`, `GET /curso/by_state`)
- View current user details (`GET /usuarios/me`)
- (View groups - if specific endpoint exists, otherwise implicitly via course details)

### Asistente
- All Estudiante permissions
- List all requests (`GET /solicitudes/historial`)
- Approve prerequisite waiver request (`POST /solicitudes/levantamiento/aprobar`)
- Reject prerequisite waiver request (`POST /solicitudes/levantamiento/rechazar`)
- Approve inclusion request (`POST /solicitudes/inclusion/aprobar`)
- Reject inclusion request (`POST /solicitudes/inclusion/rechazar`)
- Manage users (CRUD: `POST /usuarios/crear_usuario`, `POST /usuarios/usuarios_excel`, `PUT /usuarios/<carne>`, `DELETE /usuarios/<carne>`)
- Manage courses (CRUD: `POST /curso/`, `GET /curso/codigo/<codigo>`, `PUT /curso/editar/<codigo>`, `DELETE /curso/eliminar/<codigo>`)
- Manage groups (CRUD: `POST /grupos/crear_grupo`, `GET /grupos/`, `POST /grupos/modificar_grupo`, `DELETE /grupos/<codigo_curso>/<int:numero_grupo>`)
- Manage request reception settings (`PUT /recepcion/*`, `POST /recepcion/*/asignar_fechas`)
- Get all pre-projects (`GET /anteproyectos/get_all`)

### Profesora
- Manage pre-projects from Excel (`POST /anteproyectos/anteproyectos_excel`)
- View current user details (`GET /usuarios/me`)
- Get all pre-projects (`GET /anteproyectos/get_all`)


### Admin
- View student request history (`GET /solicitudes/historial/estudiante`) - (Can be expanded based on actual admin capabilities)
- View current user details (`GET /usuarios/me`)