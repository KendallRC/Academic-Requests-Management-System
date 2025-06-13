# Importación de dependencias
from flask import Blueprint, jsonify, request
from application.services.solicitudes_service import SolicitudesService, LevantamientosService
from application.services.inclusiones_service import InclusionesService
from application.services.levantamientos_service import LevantamientosService
from middleware.jwt_decorators import role_required
from flask_jwt_extended import get_jwt_identity, get_jwt, verify_jwt_in_request, decode_token

# Definición del blueprint para agrupar rutas relacionadas con solicitudes
solicitud_bp = Blueprint('solicitudes', __name__, url_prefix='/solicitudes')

# -------------------------------------- Rutas Asistente y Estudiante ----------------------------------

# Ruta para obtener el historial de solicitudes de un estudiante.
# Recibe un JSON con: carne (str).

@solicitud_bp.route('/historial/estudiante', methods=['GET'])
@role_required('Administrador', 'Estudiante')
def historial_solicitudes_estudiante():
    verify_jwt_in_request(locations=["cookies"])

    carne = get_jwt_identity()

    if not carne:
        return jsonify({"error": "Falta parámetro carne"}), 400
    
    solicitudes = SolicitudesService.get_solicitudes_estudiante(carne)
    
    return jsonify(solicitudes), 200


# Ruta para listar todas las solicitudes existentes.
@solicitud_bp.route('/historial', methods=['GET'])
@role_required('Administrador','Asistente')
def listar_solicitudes():
    solicitudes = SolicitudesService.get_all_solicitudes()    
    return jsonify(solicitudes), 200


# Ruta para que la asistente elimine las solicitudes
@solicitud_bp.route('/asistente/eliminar', methods=['DELETE'])
@role_required('Asistente', "Administrador")
def asistente_eliminar_solicitudes():
    
    data = request.json
    
    id_solicitudes = data["id_solicitudes"]
   
    result, response = SolicitudesService.delete_solicitudes_asistente(id_solicitudes)
    
    if result:
        return {'valor': True, 'mensaje': response}, 200
    else:
        return {'valor': False, 'mensaje': response}, 400
    

# Ruta para que el estudiante elimine sus solicitudes, solo el estudiante tiene acceso
# Se verifica el carné en la cookie
@solicitud_bp.route('/estudiante/eliminar', methods=['DELETE'])
@role_required('Estudiante', "Administrador")
def estudiante_eliminar_solicitudes():
    
    data = request.json
    
    id_solicitudes = data["id_solicitudes"]
    
    token = request.cookies.get("access_token")
    
    decoded = decode_token(token)
    carne = decoded.get("sub")  # Aquí está el carne del usuario
   
    result, response = SolicitudesService.delete_solicitudes_estudiante(id_solicitudes, carne)
    
    if result:
        return {'valor': True, 'mensaje': response}, 200
    else:
        return {'valor': False, 'mensaje': response}, 400

# Ruta para eliminar solicitudes de levantamiento
# Recibe una lista con los id de las solicitudes
@solicitud_bp.route('/levantamiento/eliminar', methods=['DELETE'])
@role_required('Administrador','Asistente', 'Estudiante')
def eliminar_solicitud_levantamiento():
    
    data = request.json
    
    id_solicitudes = data["id_solicitudes"]
   
    result, response = LevantamientosService.delete(id_solicitudes)
    
    if result:
        return {'valor': True, 'mensaje': response}, 200
    else:
        return {'valor': False, 'mensaje': response}, 400


# Ruta para eliminar solicitudes de inclusion
# Recibe una lista con los id de las solicitudes
@solicitud_bp.route('/inclusion/eliminar', methods=['DELETE'])
@role_required('Administrador','Asistente', 'Estudiante')
def eliminar_solicitud_inclusion():
    
    data = request.json
    
    id_solicitudes = data["id_solicitudes"]
   
    result, response = InclusionesService.delete(id_solicitudes)
    
    if result:
        return {'valor': True, 'mensaje': response}, 200
    else:
        return {'valor': False, 'mensaje': response}, 400

# ----------------------------------------- Rutas Estudiante -------------------------------------------


# Ruta para modificar una solicitud de inclusion por parte del estudiante
@solicitud_bp.route('/inclusion/editar', methods=['POST'])
@role_required('Estudiante', "Administrador")
def editar_solicitud_inclusion():
    data = request.get_json()
    
    id_solicitud = data.get('id_solicitud')
    curso = data.get('curso')
    grupo = data.get('grupo')
    situacion_especial = data.get('situacion_especial')
    requiere_levantamiento = data.get('requiere_levantamiento')
    curso_levantar = data.get('curso_levantar')

    result, response = InclusionesService.update_solicitud_inclusion(
        id_solicitud, curso, grupo, situacion_especial, requiere_levantamiento, curso_levantar
    )
    
    if result:
        return {'valor': True, 'mensaje': response}, 200
    else:
        return {'valor': False, 'mensaje': response}, 400

# Ruta para validar que el archivo PDF de informe de matrícula sea válido
@solicitud_bp.route('/inclusion/validar_informe_matricula', methods=['POST'])
@role_required('Estudiante', "Administrador")
def validar_informe_matricula():
    archivo = request.files.get('informe')
    carne = request.form.get('carne')
    periodo = request.form.get('periodo')
    anho = request.form.get('anho')
    
    # Validación básica del archivo
    if not archivo or archivo.filename == '' or not archivo.filename.lower().endswith('.pdf'):
        return {'error': 'Archivo PDF inválido o faltante'}, 400

    solicitud = InclusionesService()
    result, mensaje = solicitud.validate_informe_matricula(archivo, carne, periodo, anho)
    
    if result is False:
        return {'valor': False, 'mensaje': mensaje}, 400
    
    return {'valor': True, 'mensaje': mensaje}, 200


# Ruta para crear una nueva solicitud de inclusión
@solicitud_bp.route('/inclusion/crear', methods=['POST'])
@role_required('Estudiante', "Administrador")
def crear_solicitud_inclusion():
    
    data = request.get_json()
    
    carne = data.get('carne')
    curso_matricular = data.get('curso_matricular')
    grupo = data.get('grupo')
    curso_levantar = data.get('curso_levantar')
    situacion_especial = data.get('situacion_especial')

    result, response = InclusionesService.create_solicitud(
        carne, curso_matricular, grupo, curso_levantar, situacion_especial
    )
    
    if result:
        return {'valor': True, 'mensaje': response}, 200
    else:
        return {'valor': False, 'mensaje': response}, 400


# Ruta para validar el archivo de registro de notas para solicitudes de levantamiento
@solicitud_bp.route('/levantamiento/validar_registro_notas', methods=['POST'])
@role_required('Estudiante', "Administrador")
def validar_registro_notas():
    archivo = request.files.get('registro_notas')
    carne = request.form.get('carne')
    
    result, response = LevantamientosService.validate_estudiante(archivo, carne)
    
    if result:
        return {'valor': True, 'mensaje': response}, 200
    else:
        return {'valor': False, 'mensaje': response}, 400


# Ruta para crear una nueva solicitud de levantamiento de requisitos
@solicitud_bp.route('/levantamiento/crear', methods=['POST'])
@role_required('Estudiante', "Administrador")
def crear_solicitud_levantamiento():
    data = request.get_json()

    carne = data.get('carne')
    curso_matricular = data.get('curso_matricular')
    curso_levantar = data.get('curso_levantar')
    situacion_especial = data.get('situacion_especial')

    result, response = LevantamientosService.create_solicitud(
        None, carne, None, None, curso_matricular, curso_levantar, situacion_especial
    )
    
    if result:
        return {'valor': True, 'mensaje': response}, 200
    else:
        return {'valor': False, 'mensaje': response}, 400

# Ruta para modificar una solicitud de levantamiento por parte del estudiante
@solicitud_bp.route('/levantamiento/modificar', methods=['POST'])
@role_required('Estudiante', "Administrador")
def modificar_solicitud_levantamiento():
    data = request.get_json()

    id_solicitud = data.get('id_solicitud')
    nuevo_curso_matricular = data.get('nuevo_curso_matricular')
    nuevo_curso_levantar = data.get('nuevo_curso_levantar')
    situacion_especial = data.get('situacion_especial')
  
    result, response = LevantamientosService.update_solicitud(
        id_solicitud, situacion_especial, nuevo_curso_matricular, nuevo_curso_levantar
    )
    
    if result:
        return {'valor': True, 'mensaje': response}, 200
    else:
        return {'valor': False, 'mensaje': response}, 400


# ----------------------------------------- Rutas Asistente -------------------------------------------

# Ruta para aprobar una solicitud de inclusión

@solicitud_bp.route('/inclusion/aprobar', methods=['POST'])
@role_required('Asistente', "Administrador")
def aceptar_solicitud_inclusion():
    data = request.get_json()
    
    id = data.get('id')
    
    result, response = InclusionesService.aprobar_solicitud(id)
    
    if result:
        return {'valor': True, 'mensaje': response}, 200
    else:
        print(response)
        return {'valor': False, 'mensaje': response}, 400


# Ruta para rechazar una solicitud de inclusión con retroalimentación

@solicitud_bp.route('/inclusion/rechazar', methods=['POST'])
@role_required('Asistente', "Administrador")
def rechazar_solicitud_inclusion():
    data = request.get_json()
    
    id = data.get('id')
    retroalimentacion = data.get('retroalimentacion')
    
    
    result, response = InclusionesService.rechazar_solicitud(
        id, retroalimentacion
    )
    
    if result:
        return {'valor': True, 'mensaje': response}, 200
    else:
        return {'valor': False, 'mensaje': response}, 400


# Ruta para aprobar una solicitud de levantamiento

@solicitud_bp.route('/levantamiento/aprobar', methods=['POST'])
@role_required('Asistente', "Administrador")
def aceptar_solicitud_levantamiento():
    data = request.get_json()
    
    id = data.get('id')
    
    result, response = LevantamientosService.aprobar_solicitud(
        id
    )
    
    if result:
        return {'valor': True, 'mensaje': response}, 200
    else:
        return {'valor': False, 'mensaje': response}, 400


# Ruta para rechazar una solicitud de levantamiento con retroalimentación

@solicitud_bp.route('/levantamiento/rechazar', methods=['POST'])
@role_required('Asistente', "Administrador")
def rechazar_solicitud_levantamiento():
    data = request.get_json()
    
    id = data.get('id')
    retroalimentacion = data.get('retroalimentacion')
    
    result, response = LevantamientosService.rechazar_solicitud(
        id, retroalimentacion
    )
    
    if result:
        return {'valor': True, 'mensaje': response}, 200
    else:
        return {'valor': False, 'mensaje': response}, 400
    
    
# Ruta para listar todas las solicitudes de inclusion
@solicitud_bp.route('/inclusion/get_all', methods=['GET'])
@role_required('Asistente', "Administrador")
def get_all_solicitudes_inclusion():
    return jsonify(SolicitudesService.obtener_solicitudes_con_inclusion()), 201


# Ruta para listar todas las solicitudes de inclusion
@solicitud_bp.route('/inclusion/get_cupos', methods=['GET'])
@role_required('Asistente', "Administrador")
def get_cupos_solicitud():
    id = request.args.get('id')
    return jsonify(SolicitudesService.get_cupos_solicitud(id)), 201

# Ruta para listar todas las solicitudes de inclusion
@solicitud_bp.route('/levantamiento/get_all', methods=['GET'])
@role_required('Asistente', "Administrador")
def get_all_solicitudes_levantamiento():
    return jsonify(SolicitudesService.obtener_solicitudes_con_levantamiento()), 201