from flask import Blueprint, jsonify, request
from repositories.solicitudes_repository import SolicitudesRepository
from application.dtos.solicitud_dto import SolicitudDTO
from application.services.inclusiones_service import InclusionesService
from application.services.levantamientos_service import LevantamientosService

solicitud_bp = Blueprint('solicitudes', __name__, url_prefix='/solicitudes')

@solicitud_bp.route('/estudiante', methods=['GET'])
def historial_solicitudes():
    data = request.get_json()
    carne = data.get('carne')
    solicitudes = SolicitudesRepository.obtener_solicitudes_por_estudiante(carne)

    solicitudes_dto = [SolicitudDTO(s).to_dict() for s in solicitudes]

    return jsonify(solicitudes_dto), 200

@solicitud_bp.route('/historial', methods=['GET'])
def listar_solicitudes():
    solicitudes = SolicitudesRepository.obtener_todas_solicitudes()
    solicitudes_dto = [SolicitudDTO(s).to_dict() for s in solicitudes]
    return jsonify(solicitudes_dto), 200



@solicitud_bp.route('/inclusion/validar_informe_matricula', methods=['POST'])
def validar_informe_matricula():
    archivo = request.files.get('informe')
    carne = request.form.get('carne')
    semestre = request.form.get('semestre')
    anho = request.form.get('anho')

    if not archivo or archivo.filename == '' or not archivo.filename.lower().endswith('.pdf'):
        return {'error': 'Archivo PDF inválido o faltante'}, 400

    solicitud = InclusionesService()
    valido = solicitud.validate_informe_matricula(archivo, carne, semestre, anho)

    return {'mensaje': 'Informe procesado', 'valido': valido}



@solicitud_bp.route('/inclusion/crear', methods=['POST'])
def crear_solicitud_inclusion():
    
    carne = request.form.get('carne')
    semestre = request.form.get('semestre')
    anho = request.form.get('anho')
    curso_matricular = request.form.get('curso_matricular')
    grupo = request.form.get('grupo')
    curso_levantar = request.form.get('curso_levantar')
    situacion_especial = request.form.get('situacion_especial')
    
    response = InclusionesService.create_solicitud(carne, semestre, anho, curso_matricular, grupo,
                                        curso_levantar, situacion_especial)
    
    if response:
        return {'mensaje': 'Solicitud creada con exito'}
    else:
        return {'mensaje': 'Error al crear solicitud'}, 400
    
    
    
@solicitud_bp.route('/levantamiento/validar_registro_notas', methods=['POST'])
def validar_registro_notas():
    archivo = request.files.get('registro_notas')
    carne = request.form.get('carne')
    
    response = LevantamientosService.validate_estudiante(archivo, carne)
    
    if response:
        return {'mensaje': 'Registro de notas procesado con exito'}
    else:
        return {'mensaje': 'Error al procesar registro de notas'}, 400
    

@solicitud_bp.route('/levantamiento/crear', methods=['POST'])
def crear_solicitud_levantamiento():
    
    carne = request.form.get('carne')
    semestre = request.form.get('semestre')
    anho = request.form.get('anho')
    curso_matricular = request.form.get('curso_matricular')
    curso_levantar = request.form.get('curso_levantar')
    situacion_especial = request.form.get('situacion_especial')
    
    response = LevantamientosService.create_solicitud(None, carne, semestre, anho, curso_matricular,
                                        curso_levantar, situacion_especial)
    
    if response:
        return {'mensaje': 'Solicitud creada con exito'}
    else:
        return {'mensaje': 'Error al crear solicitud'}, 400
    
    
@solicitud_bp.route('/levantamiento/aprobar_rechazar', methods=['POST'])
def aprobar_rechazar_solicitud():
    
    id_solicitud = request.form.get('id_solicitud')
    
    solicitud = LevantamientosService()
    
    response = solicitud.aprobar_rechazar_solicitud(id_solicitud)
    
    if response != False:
        return {'mensaje': 'Solicitud creada con exito'}
    else:
        return {'mensaje': 'Error al aprobar o rechazar solicitud'}, 400