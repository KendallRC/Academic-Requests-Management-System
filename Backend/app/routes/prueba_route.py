from datetime import datetime, timedelta
from flask import Blueprint, jsonify, request
from repositories.solicitudes_repository import SolicitudesRepository
from repositories.grupo_repository import GruposRepository
from application.services.inclusiones_service import InclusionesService
from application.services.levantamientos_service import LevantamientosService
from repositories.estudiante_repository import InformeMatriculaEstudianteRepository
from application.dtos.horario_dto import HorarioDTO
from repositories.recepcion_repository import RecepcionSolicitudesInclusionRepository
from application.jobs.job_recepcion_solicitudes_inclusion import job_recepcion_solicitudes_inclusion
from flask import current_app
from middleware.jwt_decorators import role_required
from application.services.correo_service import CorreoService

prueba_bp = Blueprint('prueba', __name__, url_prefix='/prueba')


@prueba_bp.route('/inclusion/<id_solicitud>', methods=['GET'])
def aceptar_solicitud_inclusion(id_solicitud):
    
    inclusiones = InclusionesService(id_solicitud)
    
    result = inclusiones.validate_informe_matricula()
    
    if not result:
        return jsonify({'message': 'No se puede realizar la operación'}), 400
    
    result = inclusiones.aprobar_rechazar_solicitud()
    
    return jsonify({'resultado': result}), 200
   

@prueba_bp.route('/levantamiento/<id_solicitud>', methods=['GET'])
def aceptar_solicitud_levantamiento(id_solicitud):
    
    levantamiento = LevantamientosService(id_solicitud)
    
    result = levantamiento.validate_estudiante()
    
    if not result:
        return jsonify({'message': 'No se puede realizar la operación'}), 400
    
    result = levantamiento.aprobar_rechazar_solicitud()
    
    return jsonify({'resultado': result}), 200

    
@prueba_bp.route('/informe/<estudiante>/<periodo>/<anho>', methods=['GET'])
def obtener_informe(estudiante, periodo, anho):
    
    data = InformeMatriculaEstudianteRepository.get_informe(estudiante, periodo, anho)
       
    horarios= [HorarioDTO(horario).to_dict() for horario in data.horarios]
    
    if data:
        # Retorna los datos del periodo y año encontrados
        return jsonify({'periodo': horarios}), 200
    else:
        # Si no se encuentra, retorna un error 404
        return jsonify({'message': 'Curso no encontrado'}), 404
    
    
from datetime import datetime, timedelta

@prueba_bp.route('/email', methods=['POST'])
def send_email():
    
    data = request.get_json()
    destinatario = data.get('destinatario')
    asunto = data.get('asunto')
    mensaje = data.get('mensaje')
    result, response = CorreoService.send_email(destinatario, asunto, mensaje)
    
    return jsonify({'message': response}), 200

