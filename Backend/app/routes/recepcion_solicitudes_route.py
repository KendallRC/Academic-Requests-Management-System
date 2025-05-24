from flask import Blueprint, jsonify, request
from repositories.recepcion_repository import *
from datetime import datetime, timedelta
from application.jobs.job_recepcion_solicitudes_inclusion import (
    job_recepcion_solicitudes_inclusion)
from application.jobs.job_recepcion_solicitudes_levantamiento import (
    job_recepcion_solicitudes_levantamiento)

from flask import current_app

recepcion_bp = Blueprint('recepcion_solicitudes', __name__, url_prefix='/recepcion')

@recepcion_bp.route('/levantamiento/toggle', methods=['PUT'])
def toggle_estado_recepcion():
    nuevo_estado = RecepcionSolicitudesLevantamientoRepository.cambiar_estado_recepcion_levantamiento()

    if nuevo_estado is None:
        return jsonify({'error': 'No se encontró un registro para el periodo y año actual.'}), 404

    return jsonify({'mensaje': 'Estado actualizado correctamente.', 'nuevo_estado': nuevo_estado}), 200

@recepcion_bp.route('/inclusion/toggle', methods=['PUT'])
def toggle_estado_recepcion_inclusion():
    nuevo_estado = RecepcionSolicitudesInclusionRepository.cambiar_estado_recepcion_inclusion()

    if nuevo_estado is None:
        return jsonify({'error': 'No se encontró un registro para el periodo y año actual.'}), 404

    return jsonify({'mensaje': 'Estado actualizado correctamente.', 'nuevo_estado': nuevo_estado}), 200

@recepcion_bp.route('/inclusion/toggle_param', methods=['PUT'])
def toggle_estado_inclusion_parametrizado():
    data = request.get_json()
    periodo = data.get('periodo')
    anho = data.get('anho')

    if periodo is None or anho is None:
        return jsonify({'error': 'Debe proporcionar periodo y año'}), 400

    nuevo_estado = RecepcionSolicitudesInclusionRepository.cambiar_estado_inclusion_por_periodo_y_anho(periodo, anho)

    if nuevo_estado is None:
        return jsonify({'error': 'No se encontró un registro con el periodo y año proporcionados.'}), 404

    return jsonify({
        'mensaje': 'Estado actualizado correctamente.',
        'nuevo_estado': nuevo_estado,
        'periodo': periodo,
        'anho': anho
    }), 200

@recepcion_bp.route('/levantamiento/toggle_param', methods=['PUT'])
def toggle_estado_levantamiento_parametrizado():
    data = request.get_json()
    periodo = data.get('periodo')
    anho = data.get('anho')

    if periodo is None or anho is None:
        return jsonify({'error': 'Debe proporcionar periodo y año'}), 400

    nuevo_estado = RecepcionSolicitudesLevantamientoRepository.cambiar_estado_levantamiento_por_periodo_y_anho(periodo, anho)

    if nuevo_estado is None:
        return jsonify({'error': 'No se encontró un registro con el periodo y año proporcionados.'}), 404

    return jsonify({
        'mensaje': 'Estado actualizado correctamente.',
        'nuevo_estado': nuevo_estado,
        'periodo': periodo,
        'anho': anho
    }), 200
    
@recepcion_bp.route('/inclusion/asignar_fechas', methods=['POST'])
def asignar_fechas_inclusion():
    data = request.get_json()

    # Parsear las fechas con hora y minuto
    fecha_inicial_str = data.get('fecha_inicial')  # ej: '23/05/2025 14:30'
    fecha_final_str = data.get('fecha_final')      # ej: '23/05/2025 15:00'

    fecha_inicial = datetime.strptime(fecha_inicial_str, '%d/%m/%Y %H:%M')
    fecha_final = datetime.strptime(fecha_final_str, '%d/%m/%Y %H:%M')
    
    app = current_app._get_current_object()

    job_recepcion_solicitudes_inclusion(fecha_inicial, fecha_final, app)

    return jsonify({"message": "Evento creado y job programado correctamente."})


@recepcion_bp.route('/levantamiento/asignar_fechas', methods=['POST'])
def asignar_fechas_levantamiento():
    data = request.get_json()

    # Parsear las fechas con hora y minuto
    fecha_inicial_str = data.get('fecha_inicial')  # ej: '23/05/2025 14:30'
    fecha_final_str = data.get('fecha_final')      # ej: '23/05/2025 15:00'

    fecha_inicial = datetime.strptime(fecha_inicial_str, '%d/%m/%Y %H:%M')
    fecha_final = datetime.strptime(fecha_final_str, '%d/%m/%Y %H:%M')
    
    app = current_app._get_current_object()

    job_recepcion_solicitudes_levantamiento(fecha_inicial, fecha_final, app)

    return jsonify({"message": "Evento creado y job programado correctamente."})