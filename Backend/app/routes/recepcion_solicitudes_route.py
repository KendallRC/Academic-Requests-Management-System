from flask import Blueprint, jsonify, request
from repositories.recepcion_repository import *
from datetime import datetime
from application.jobs.job_recepcion_solicitudes_inclusion import job_recepcion_solicitudes_inclusion
from application.jobs.job_recepcion_solicitudes_levantamiento import job_recepcion_solicitudes_levantamiento
from application.services.recepcion_solicitudes_service import (RecepcionSolicitudesInclusionService,
                                                                RecepcionSolicitudesLevantamientoService)
from flask import current_app
from middleware.jwt_decorators import role_required

recepcion_bp = Blueprint('recepcion_solicitudes', __name__, url_prefix='/recepcion')

# -------------------- Rutas para cambiar estado de recepción --------------------

# Ruta para alternar (activar/desactivar) el estado de recepción de solicitudes de levantamiento.
# No recibe parámetros. Usa el periodo y año actual internamente.
@role_required('Asistente')
@recepcion_bp.route('/levantamiento/toggle', methods=['PUT'])
def toggle_estado_recepcion():
    nuevo_estado = RecepcionSolicitudesLevantamientoRepository.cambiar_estado_recepcion_levantamiento()

    if nuevo_estado is None:
        return jsonify({'error': 'No se encontró un registro para el periodo y año actual.'}), 404

    return jsonify({'mensaje': 'Estado actualizado correctamente.', 'nuevo_estado': nuevo_estado}), 200


# Ruta para alternar (activar/desactivar) el estado de recepción de solicitudes de inclusión.
# No recibe parámetros. Usa el periodo y año actual internamente.
@role_required('Asistente')
@recepcion_bp.route('/inclusion/toggle', methods=['PUT'])
def toggle_estado_recepcion_inclusion():
    nuevo_estado = RecepcionSolicitudesInclusionRepository.cambiar_estado_recepcion_inclusion()

    if nuevo_estado is None:
        return jsonify({'error': 'No se encontró un registro para el periodo y año actual.'}), 404

    return jsonify({'mensaje': 'Estado actualizado correctamente.', 'nuevo_estado': nuevo_estado}), 200


# Ruta para alternar estado de recepción de solicitudes de inclusión con parámetros.
# Recibe un JSON con: periodo (str), anho (int).
@role_required('Asistente')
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


# Ruta para alternar estado de recepción de solicitudes de levantamiento con parámetros.
# Recibe un JSON con: periodo (str), anho (int).
@role_required('Asistente')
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

# -------------------- Rutas para asignar fechas a eventos programados (jobs) --------------------

# Ruta para asignar las fechas de inicio y final de la recepcion de solicitudes para el periodo de inclusion
# Recibe un JSON con: fecha_inicial (str), fecha_final (str) en formato 'dd/mm/YYYY HH:MM'.
# Lanza un job que se ejecutará en ese rango de tiempo.
@role_required('Asistente')
@recepcion_bp.route('/inclusion/asignar_fechas', methods=['POST'])
def asignar_fechas_inclusion():
    data = request.get_json()
    fecha_inicial_str = data.get('fecha_inicial')  # ej: '23/05/2025 14:30'
    fecha_final_str = data.get('fecha_final')      # ej: '23/05/2025 15:00'
    periodo = data.get('periodo')      # ej: '23/05/2025 15:00'
    
    fecha_inicial = datetime.strptime(fecha_inicial_str, '%d/%m/%Y %H:%M')
    fecha_final = datetime.strptime(fecha_final_str, '%d/%m/%Y %H:%M')
    
    app = current_app._get_current_object()
    
    result, response = RecepcionSolicitudesInclusionService.create_new(fecha_inicial, 
                                                        fecha_final, False, periodo)
    
    if result is None:
        return jsonify({"message": response}), 500
    

    job_recepcion_solicitudes_inclusion(fecha_inicial, fecha_final, app, periodo)

    return jsonify({"message": "Evento creado y job programado correctamente."})


# Ruta para asignar las fechas de inicio y final de la recepcion de solicitudes para el periodo de levantamiento
# Recibe un JSON con: fecha_inicial (str), fecha_final (str) en formato 'dd/mm/YYYY HH:MM'.
# Lanza un job que se ejecutará en ese rango de tiempo.
@role_required('Asistente')
@recepcion_bp.route('/levantamiento/asignar_fechas', methods=['POST'])
def asignar_fechas_levantamiento():
    data = request.get_json()
    fecha_inicial_str = data.get('fecha_inicial')  # ej: '23/05/2025 14:30'
    fecha_final_str = data.get('fecha_final')      # ej: '23/05/2025 15:00'
    periodo = data.get('periodo')      # ej: '23/05/2025 15:00'
    
    fecha_inicial = datetime.strptime(fecha_inicial_str, '%d/%m/%Y %H:%M')
    fecha_final = datetime.strptime(fecha_final_str, '%d/%m/%Y %H:%M')
    
    app = current_app._get_current_object()
    
    result, response = RecepcionSolicitudesLevantamientoService.create_new(fecha_inicial, 
                                                        fecha_final, False, periodo)

    if result is None:
        return jsonify({"message": response}), 500
    
    job_recepcion_solicitudes_levantamiento(fecha_inicial, fecha_final, app, periodo)

    return jsonify({"message": "Evento creado y job programado correctamente."})
