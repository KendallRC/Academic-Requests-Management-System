from flask import Blueprint, jsonify, request
from repositories.solicitudes_repository import SolicitudesRepository
from application.dtos.solicitud_dto import SolicitudDTO
from application.services.inclusiones_service import InclusionesService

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



@solicitud_bp.route('/inclusion/crear', methods=['POST'])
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
