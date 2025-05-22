import datetime
from flask import Blueprint, jsonify, request
from repositories.solicitudes_repository import SolicitudesRepository
from repositories.grupo_repository import GruposRepository
from application.services.inclusiones_service import InclusionesService
from application.services.levantamientos_service import LevantamientosService
from repositories.estudiante_repository import InformeMatriculaEstudianteRepository
from application.dtos.horario_dto import HorarioDTO
from repositories.recepcion_repository import RecepcionSolicitudesInclusionRepository

prueba_bp = Blueprint('prueba', __name__, url_prefix='/prueba')

@prueba_bp.route('/<id>', methods=['GET'])
def obtener_periodo_anho(id):
    
    data = SolicitudesRepository.get_periodo_anho(id)
   
    if data:
        # Retorna los datos del periodo y año encontrados
        return jsonify({'periodo': data.periodo, 'anho': data.anho}), 200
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
    
    
@prueba_bp.route('/recepcion_solicitudes/asignar_fechas', methods=['POST'])
def programar_evento():
    data = request.get_json()
    nombre = data.get('nombre')
    fecha_inicio = datetime.strptime(data.get('fecha_inicio'), '%Y-%m-%d').date()
    fecha_final = datetime.strptime(data.get('fecha_final'), '%Y-%m-%d').date()

    nuevo_evento = Evento(nombre=nombre, fecha_inicio=fecha_inicio, fecha_final=fecha_final, activo=True)
    db.session.add(nuevo_evento)
    db.session.commit()

    # Programar el job para la fecha_final
    trigger = DateTrigger(run_date=fecha_final)
    scheduler.add_job(
        func=desactivar_evento,
        trigger=trigger,
        args=[nuevo_evento.id],
        id=f"desactivar_evento_{nuevo_evento.id}",
        replace_existing=True
    )

    return jsonify({"message": "Evento creado y job programado correctamente."})
