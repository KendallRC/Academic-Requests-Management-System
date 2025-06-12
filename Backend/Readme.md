# API Backend

## Arquitectura de la API

El backend está desarrollado con **Flask**, un framework web ligero de Python, y utiliza una arquitectura en capas basada en principios de separación de responsabilidades:

- **Rutas (Routes):** Manejo de endpoints HTTP.
- **Servicios (Services):** Lógica de negocio.
- **Dominio (Domain):** Representación de datos y entidades.
- **Repositorios (Repositories):** Conexión y acceso a la base de datos.

---

## Endpoints Principales

### Anteproyectos
- `POST /anteproyectos/anteproyectos_excel` – Registrar anteproyectos desde archivo Excel.
- `GET /anteproyectos/get_all` – Obtener todos los anteproyectos.
- `POST /anteproyectos/agregar_anteproyecto` – Agregar anteproyecto manualmente.

### Cursos
- `POST /curso/` – Crear curso.
- `GET /curso/get_all` – Obtener todos los cursos.
- `GET /curso/codigo/` – Obtener curso por código.
- `GET /curso/by_state` – Obtener cursos por estado.
- `PUT /curso/editar/` – Editar curso.
- `DELETE /curso/` – Eliminar cursos por lista de códigos.
- `GET /curso/posibles_levantar` – Cursos levantables para uno específico.
- `GET /curso/indispensables` – Cursos indispensables para uno específico.

### Estadísticas
- `GET /estadisticas/profesor` – Dashboard de la profesora.
- `GET /estadisticas/asistente` – Dashboard de la asistente.

### Grupos
- `GET /grupos/` – Obtener todos los grupos.
- `GET /grupos/filter_by_codigo_curso` – Grupos por código de curso.
- `GET /grupos/get_grupo` – Grupo por curso y número.
- `PUT /grupos/update_grupo` – Actualizar grupo.
- `DELETE /grupos/<codigo_curso>` – Eliminar grupos.

### Login
- `POST /login` – Autenticación y generación de token.
- `GET /login/me` – Información del usuario autenticado.
- `POST /login/generar_contrasena_temporal` – Generar contraseña temporal.
- `POST /login/restablecer_contrasena` – Restablecer contraseña.
- `GET /login/role` – Obtener rol desde el token.
- `POST /login/logout` – Cerrar sesión.

### Notificaciones
- `POST /notificaciones/notificar_resultados`
- `POST /notificaciones/notificar_asistente`
- `GET /notificaciones/existen_nuevas_notificaciones`
- `GET /notificaciones/`
- `GET /notificaciones/delete`
- `GET /notificaciones/delete/int:id`

### Recepción de Solicitudes
- `PUT /recepcion/inclusion/cambiar_estado`
- `PUT /recepcion/levantamiento/cambiar_estado`
- `POST /recepcion/inclusion/asignar_fechas`
- `POST /recepcion/levantamiento/asignar_fechas`
- `GET /recepcion/inclusion/periodo_recepcion`
- `GET /recepcion/levantamiento/periodo_recepcion`
- `GET /recepcion/get_periodos_recepcion_activos`

### Reporte
- `GET /reporte/pdf`
- `GET /reporte/excel`

### Solicitudes
- `GET /solicitudes/historial/estudiante`
- `GET /solicitudes/historial`
- `DELETE /solicitudes/asistente/eliminar`
- `DELETE /solicitudes/estudiante/eliminar`
- `DELETE /solicitudes/levantamiento/eliminar`
- `DELETE /solicitudes/inclusion/eliminar`
- `POST /solicitudes/inclusion/editar`
- `POST /solicitudes/inclusion/validar_informe_matricula`
- `POST /solicitudes/inclusion/crear`
- `POST /solicitudes/levantamiento/validar_registro_notas`
- `POST /solicitudes/levantamiento/crear`
- `POST /solicitudes/levantamiento/modificar`
- `POST /solicitudes/inclusion/aprobar`
- `POST /solicitudes/inclusion/rechazar`
- `POST /solicitudes/levantamiento/aprobar`
- `POST /solicitudes/levantamiento/rechazar`
- `GET /solicitudes/inclusion/get_all`
- `GET /solicitudes/inclusion/get_cupos?id=`
- `GET /solicitudes/levantamiento/get_all`

### Usuario
- `POST /usuarios/crear_usuario`
- `POST /usuarios/usuarios_excel`
- `PUT /usuarios/`
- `DELETE /usuarios/`
- `GET /usuarios/`
- `GET /usuarios/update_perfil`
- `GET /usuarios/me`
