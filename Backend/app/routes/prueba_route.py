from flask import Blueprint, jsonify
from repositories.solicitudes_repository import SolicitudesRepository
from repositories.grupo_repository import GruposRepository
from application.services.inclusiones_service import InclusionesService
from application.services.levantamientos_service import LevantamientosService
from repositories.estudiante_repository import InformeMatriculaEstudianteRepository
from application.dtos.horario_dto import HorarioDTO

prueba_bp = Blueprint('prueba', __name__, url_prefix='/prueba')

@prueba_bp.route('/<id>', methods=['GET'])
def obtener_semestre_anho(id):
    
    data = SolicitudesRepository.get_semestre_anho(id)
   
    if data:
        # Retorna los datos del semestre y año encontrados
        return jsonify({'semestre': data.semestre, 'anho': data.anho}), 200
    else:
        # Si no se encuentra, retorna un error 404
        return jsonify({'message': 'Curso no encontrado'}), 404
    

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

    
@prueba_bp.route('/informe/<estudiante>/<semestre>/<anho>', methods=['GET'])
def obtener_informe(estudiante, semestre, anho):
    
    data = InformeMatriculaEstudianteRepository.get_informe(estudiante, semestre, anho)
       
    horarios= [HorarioDTO(horario).to_dict() for horario in data.horarios]
    
    if data:
        # Retorna los datos del semestre y año encontrados
        return jsonify({'semestre': horarios}), 200
    else:
        # Si no se encuentra, retorna un error 404
        return jsonify({'message': 'Curso no encontrado'}), 404