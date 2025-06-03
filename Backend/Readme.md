## Normalización de la Base - Valores Predefinidos 

### Tabla Roles

Asistente

Estudiante

Profesora

### Estado_solicitudes

Pendiente

Aprobada

Rechazada

### Tipo de solicitudes

Levantamiento

Inclusion

### Periodos

Verano

Semestre I

Semestre II


### Tipo de cursos

Indispensable

Levantable

### Estado de anteproyectos

Esperando Correcciones

Aprobado

Rechazado



## Endpoints

### Ruta para Login 

### Autenticación de usuarios

En caso de que el usuario esté registrado en la base, se envia un JWT en el que se encuentra el rol del usuario. {"role":...}

URL: /login

Método: POST

Roles permitidos: Todos (público)

Datos enviados: JSON con
email: string
password: string

Respuesta:

200 { "token": "JWT generado" }

401 { "error": "Invalid credentials" }

### Rutas para Solicitudes

- #### Obtener historial de solicitudes de un estudiante

URL: /solicitud/historial/estudiante

Método: GET

Roles permitidos: Asistente, Estudiante, Admin

Request Body (JSON):
{ "carne": "string" }

Respuesta:
{ "solicitudes": [ { datos de cada solicitud } ] }

- #### Listar todas las solicitudes

URL: /solicitud/historial

Método: GET

Roles permitidos: Asistente

Respuesta: Lista JSON con todas las solicitudes

- #### Validar informe de matrícula (PDF)

Valida si el informe de matrícula está completo y correcto. Es llamada cuando el estudiante sube el informe 

URL: /solicitud/inclusion/validar_informe_matricula

Método: POST

Roles permitidos: Estudiante

Datos enviados: Form-data con archivo PDF (informe) y campos carne, periodo, anho

Respuesta:
{ "valor": true | false, "mensaje": "mensaje descriptivo" }

- #### Crear solicitud de inclusión

URL: /solicitud/inclusion/crear

Método: POST

Roles permitidos: Estudiante

Request Body (JSON):
{ "carne": "string", "periodo": "string", "anho": "string", "curso_matricular": "string", "grupo": "string", "curso_levantar": "string", "situacion_especial": "string" }

Respuesta:
{ "valor": true|false, "mensaje": "mensaje descriptivo" }

- #### Validar registro de notas para levantamiento

Valida si el registro de notas está completo y correcto. Es llamada cuando el estudiante sube el registro de notas

URL: /solicitud/levantamiento/validar_registro_notas

URL: /solicitud/levantamiento/validar_registro_notas

Método: POST

Roles permitidos: Estudiante

Datos enviados: Form-data con archivo (registro_notas) y campo carne

Respuesta:
{ "valor": true|false, "mensaje": "mensaje descriptivo" }

- #### Crear solicitud de levantamiento

URL: /solicitud/levantamiento/crear

Método: POST

Roles permitidos: Estudiante

Request Body (JSON):
{ "carne": "string", "periodo": "string", "anho": "string", "curso_matricular": "string", "curso_levantar": "string", "situacion_especial": "string" }

Respuesta:
{ "valor": true|false, "mensaje": "mensaje descriptivo" }

- #### Aprobar solicitud de inclusión

URL: /solicitud/inclusion/aprobar

Método: POST

Roles permitidos: Asistente

Request Body (JSON):
{ "carne": "string", "curso_matricular": "string", "grupo": "string" }

Respuesta:
{ "valor": true | false, "mensaje": "mensaje descriptivo" }

- #### Rechazar solicitud de inclusión con retroalimentación

URL: /solicitud/inclusion/rechazar

Método: POST

Roles permitidos: Asistente

Request Body (JSON):
{ "carne": "string", "curso_matricular": "string", "grupo": "string", "retroalimentacion": "string" }

Respuesta:
{ "valor": true|false, "mensaje": "mensaje descriptivo" }

- #### Aprobar solicitud de levantamiento

URL: /solicitud/levantamiento/aprobar

Método: POST

Roles permitidos: Asistente

Request Body (JSON):
{ "carne": "string", "curso_matricular": "string", "curso_levantar": "string" }

Respuesta:
{ "valor": true|false, "mensaje": "mensaje descriptivo" }

- #### Rechazar solicitud de levantamiento con retroalimentación

URL: /solicitud/levantamiento/rechazar

Método: POST

Roles permitidos: Asistente

Request Body (JSON):
{ "carne": "string", "curso_matricular": "string", "curso_levantar": "string", "retroalimentacion": "string" }

Respuesta:
{ "valor": true|false, "mensaje": "mensaje descriptivo" }

### Rutas para Usuarios

- #### Registrar un usuario manualmente

URL: /usuario/crear_usuario

Método: POST

Roles permitidos: Asistente

Request Body (JSON): datos del usuario (nombre, correo, contraseña, rol, etc.)

Respuesta: JSON con el usuario creado y código 201

- #### Registrar múltiples usuarios desde archivo Excel

URL: /usuario/usuarios_excel

Método: POST

Roles permitidos: Asistente

Datos enviados: Form-data con archivo Excel (archivo)

Respuesta: JSON con lista de usuarios creados o error con mensaje descriptivo

- #### Modificar un usuario existente (por carne)

URL: /usuario/<carne>

Método: PUT

Roles permitidos: Asistente

Request Body (JSON): campos a actualizar

Respuesta: JSON con usuario actualizado o error 404 si no existe

- #### Eliminar un usuario existente (por carne)

URL: /usuario/<carne>

Método: DELETE

Roles permitidos: Asistente

Respuesta: mensaje de éxito o error 404 si no existe

### Rutas para Anteproyectos

- #### Registrar anteproyectos desde Excel

URL: /anteproyectos_excel

Método: POST

Roles permitidos: Profesora

Datos enviados: Form-data con archivo Excel bajo la clave archivo

Respuesta:

201 con lista de anteproyectos creados

400 si no hay archivo o datos válidos

500 si ocurre error al procesar archivo

### Rutas para Cursos

- #### Crear curso

URL: /curso/

Método: POST

Roles permitidos: Asistente

Datos enviados: JSON con campos codigo (str), nombre (str), estado (bool, opcional, default true)

Respuesta:

201 { "message": "Curso creado exitosamente" }

400 { "message": "El curso ya existe" }

- #### Obtener todos los cursos

URL: /curso/get_all

Método: GET

Roles permitidos: Asistente, Estudiante

Datos enviados: Ninguno

Respuesta:

200 Lista JSON con cursos: [{"codigo": "...", "nombre": "...", "estado": true|false}, ...]

- #### Obtener curso por código

URL: /curso/codigo/<codigo>

Método: GET

Roles permitidos: Asistente

Datos enviados: Ninguno (código en URL)

Respuesta:

200 { "codigo": "...", "nombre": "...", "estado": true|false }

404 { "message": "Curso no encontrado" }

- #### Obtener cursos por estado

URL: /curso/by_state?estado=<true | false>

Método: GET

Roles permitidos: Asistente, Estudiante

Datos enviados: Parámetro de consulta estado (1 o 0)

Respuesta:

200 Lista JSON con cursos filtrados por estado

- #### Editar curso

URL: /curso/editar/<codigo>

Método: PUT

Roles permitidos: Asistente

Datos enviados: JSON con campos a modificar: nombre (str), estado (bool)

Respuesta:

200 { "message": "Curso actualizado exitosamente" }

404 { "message": "Curso no encontrado" }

- #### Eliminar curso

URL: /curso/eliminar/<codigo>

Método: DELETE

Roles permitidos: Asistente

Datos enviados: Ninguno (código en URL)

Respuesta:

200 { "message": "Curso eliminado exitosamente" }

404 { "message": "Curso no encontrado" }

### Rutas para Recepcion de solicitudes

- #### Alternar estado recepción solicitudes levantamiento

URL: /recepcion/levantamiento/toggle

Método: PUT

Roles permitidos: Asistente

Datos enviados: Ninguno

Respuesta:

200 { "mensaje": "Estado actualizado correctamente.", "nuevo_estado": true|false }

404 { "error": "No se encontró un registro para el periodo y año actual." }

- #### Alternar estado recepción solicitudes inclusión

URL: /recepcion/inclusion/toggle

Método: PUT

Roles permitidos: Asistente

Datos enviados: Ninguno

Respuesta:

200 { "mensaje": "Estado actualizado correctamente.", "nuevo_estado": true|false }

404 { "error": "No se encontró un registro para el periodo y año actual." }

- #### Alternar estado recepción inclusión con parámetros

URL: /recepcion/inclusion/toggle_param

Método: PUT

Roles permitidos: Asistente

Datos enviados: JSON con periodo (str), anho (int)

Respuesta:

200 { "mensaje": "Estado actualizado correctamente.", "nuevo_estado": true|false, "periodo": "...", "anho": 2025 }

400 { "error": "Debe proporcionar periodo y año" }

404 { "error": "No se encontró un registro con el periodo y año proporcionados." }

- #### Alternar estado recepción levantamiento con parámetros

URL: /recepcion/levantamiento/toggle_param

Método: PUT

Roles permitidos: Asistente

Datos enviados: JSON con periodo (str), anho (int)

Respuesta:

200 { "mensaje": "Estado actualizado correctamente.", "nuevo_estado": true|false, "periodo": "...", "anho": 2025 }

400 { "error": "Debe proporcionar periodo y año" }

404 { "error": "No se encontró un registro con el periodo y año proporcionados." }

- #### Asignar fechas recepción solicitudes inclusión

Es llamada cuando la asistente asigna fechas de recepción de solicitudes de inclusión manualmente.

URL: /recepcion/inclusion/asignar_fechas

Método: POST

Roles permitidos: Asistente

Datos enviados: JSON con
fecha_inicial: "dd/mm/YYYY HH:MM"
fecha_final: "dd/mm/YYYY HH:MM"
Periodo: "Verano | Semestre I | Semestre II"

Respuesta:

return jsonify({"message": response}), 500
200 { "message": "Evento creado y job programado correctamente." }

- #### Asignar fechas recepción solicitudes levantamiento

Es llamada cuando la asistente asigna fechas de recepción de solicitudes de levantamiento manualmente.

URL: /recepcion/levantamiento/asignar_fechas

Método: POST

Roles permitidos: Asistente

Datos enviados: JSON con
fecha_inicial: "dd/mm/YYYY HH:MM"
fecha_final: "dd/mm/YYYY HH:MM"
Periodo: "Verano | Semestre I | Semestre II"

Respuesta:

return jsonify({"message": response}), 500
200 { "message": "Evento creado y job programado correctamente." }


### Notas

Las rutas están organizadas por blueprint

El decorador @role_required garantiza que sólo los roles autorizados puedan acceder a cada endpoint.
