from flask import Blueprint, jsonify, request
from repositories.solicitudes_repository import SolicitudesRepository
from application.dtos.solicitud_dto import SolicitudDTO
from application.services.inclusiones_service import InclusionesService
from application.services.levantamientos_service import LevantamientosService
from middleware.jwt_decorators import role_required

solicitud_bp = Blueprint('solicitudes', __name__, url_prefix='/solicitudes')

@role_required('Estudiante')  # Solo usuarios con rol 'admin' pueden entrar
@solicitud_bp.route('/estudiante', methods=['GET'])
def historial_solicitudes():
    data = request.get_json()
    carne = data.get('carne')
    solicitudes = SolicitudesRepository.obtener_solicitudes_por_estudiante(carne)
  
    solicitudes_dto = [SolicitudDTO(s).to_dict() for s in solicitudes]
    
    return {'solicitudes': solicitudes_dto}, 200

@solicitud_bp.route('/historial', methods=['GET'])
def listar_solicitudes():
    solicitudes = SolicitudesRepository.obtener_todas_solicitudes()
    solicitudes_dto = [SolicitudDTO(s).to_dict() for s in solicitudes]
    return jsonify(solicitudes_dto), 200



@solicitud_bp.route('/inclusion/validar_informe_matricula', methods=['POST'])
def validar_informe_matricula():
    archivo = request.files.get('informe')
    carne = request.form.get('carne')
    periodo = request.form.get('periodo')
    anho = request.form.get('anho')

    if not archivo or archivo.filename == '' or not archivo.filename.lower().endswith('.pdf'):
        return {'error': 'Archivo PDF inválido o faltante'}, 400

    solicitud = InclusionesService()
    result, mensaje = solicitud.validate_informe_matricula(archivo, carne, periodo, anho)
    
    if result is False:
        return {'valor': False, 'mensaje': mensaje}, 400
    
    return {'valor': True, 'mensaje': mensaje}, 200



@solicitud_bp.route('/inclusion/crear', methods=['POST'])
def crear_solicitud_inclusion():
    
    data = request.get_json()
    
    carne = data.get('carne')
    periodo = data.get('periodo')
    anho = data.get('anho')
    curso_matricular = data.get('curso_matricular')
    grupo = data.get('grupo')
    curso_levantar = data.get('curso_levantar')
    situacion_especial = data.get('situacion_especial')

    
    result, response = InclusionesService.create_solicitud(carne, periodo, anho, curso_matricular, grupo,
                                        curso_levantar, situacion_especial)
    
    if result:
        return {'valor': True, 'mensaje': response}, 200
    else:
        return {'valor': False, 'mensaje': response}, 400
    
    
    
@solicitud_bp.route('/levantamiento/validar_registro_notas', methods=['POST'])
def validar_registro_notas():
    archivo = request.files.get('registro_notas')
    carne = request.form.get('carne')
    
    result, response = LevantamientosService.validate_estudiante(archivo, carne)
    
    if result:
        return {'valor': True, 'mensaje': response}, 200
    else:
        return {'valor': False, 'mensaje': response}, 400
    

@solicitud_bp.route('/levantamiento/crear', methods=['POST'])
def crear_solicitud_levantamiento():
    
    data = request.get_json()

    carne = data.get('carne')
    periodo = data.get('periodo')
    anho = data.get('anho')
    curso_matricular = data.get('curso_matricular')
    curso_levantar = data.get('curso_levantar')
    situacion_especial = data.get('situacion_especial')

    
    result, response = LevantamientosService.create_solicitud(None, carne, periodo, anho, curso_matricular,
                                        curso_levantar, situacion_especial)
    
    if result:
        return {'valor': True, 'mensaje': response}, 200
    else:
        return {'valor': False, 'mensaje': response}, 400
    

# ESTA NO VA ACÁ --------------------------------------------------------
@solicitud_bp.route('/levantamiento/aprobar_rechazar', methods=['POST'])
def aprobar_rechazar_solicitud_levantamiento():
    
    data = request.get_json()
    id_solicitud = data.get('id_solicitud')
    
    solicitud = LevantamientosService()
    
    response = solicitud.aprobar_rechazar_solicitud(id_solicitud)
    
    if response != False:
        return {'mensaje': 'Solicitud creada con exito'}
    else:
        return {'mensaje': 'Error al aprobar o rechazar solicitud'}, 400
    

# ESTA NO VA ACÁ --------------------------------------------------------
@solicitud_bp.route('/inclusion/aprobar_rechazar', methods=['POST'])
def aprobar_rechazar_solicitud_inclusion():
    
    data = request.get_json()
    id_solicitud = data.get('id_solicitud')
    
    solicitud = InclusionesService()
    
    result, response = solicitud.aprobar_rechazar_solicitud(id_solicitud)
    
    if result:
        return {'valor': True, 'mensaje': response}, 200
    else:
        return {'valor': False, 'mensaje': response}, 400
    

@solicitud_bp.route('/inclusion/aprobar', methods=['POST'])
def aceptar_solicitud_inclusion():
    
    data = request.get_json()
    
    carne = data.get('carne')
    curso_matricular = data.get('curso_matricular')
    grupo = data.get('grupo')
    
    solicitud = InclusionesService()

    result, response = solicitud.aprobar_solicitud(carne, curso_matricular, grupo)
    
    if result:
        return {'valor': True, 'mensaje': response}, 200
    else:
        return {'valor': False, 'mensaje': response}, 400
    
    
@solicitud_bp.route('/inclusion/rechazar', methods=['POST'])
def rechazar_solicitud_inclusion():
    
    data = request.get_json()
    
    carne = data.get('carne')
    curso_matricular = data.get('curso_matricular')
    grupo = data.get('grupo')
    retroalimentacion = data.get('retroalimentacion')
    
    solicitud = InclusionesService()

    result, response = solicitud.rechazar_solicitud(carne, curso_matricular, grupo, retroalimentacion)
    
    if result:
        return {'valor': True, 'mensaje': response}, 200
    else:
        return {'valor': False, 'mensaje': response}, 400
    
    
@solicitud_bp.route('/levantamiento/aprobar', methods=['POST'])
def aceptar_solicitud_levantamiento():
    
    data = request.get_json()
    
    carne = data.get('carne')
    curso_matricular = data.get('curso_matricular')
    curso_levantar = data.get('curso_levantar')
    
    solicitud = LevantamientosService()

    result, response = solicitud.aprobar_solicitud(carne, curso_matricular, curso_levantar)
    
    if result:
        return {'valor': True, 'mensaje': response}, 200
    else:
        return {'valor': False, 'mensaje': response}, 400
    
    
@solicitud_bp.route('/levantamiento/rechazar', methods=['POST'])
def rechazar_solicitud_levantamiento():
    
    data = request.get_json()
    
    carne = data.get('carne')
    curso_matricular = data.get('curso_matricular')
    curso_levantar = data.get('curso_levantar')
    retroalimentacion = data.get('retroalimentacion')
    
    solicitud = LevantamientosService()

    result, response = solicitud.rechazar_solicitud(carne, curso_matricular, 
                                                    curso_levantar, retroalimentacion)
    
    if result:
        return {'valor': True, 'mensaje': response}, 200
    else:
        return {'valor': False, 'mensaje': response}, 400