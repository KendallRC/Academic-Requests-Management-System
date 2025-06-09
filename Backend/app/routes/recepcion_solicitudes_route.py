from flask import Blueprint, jsonify, request
from repositories.recepcion_repository import *
from datetime import datetime
from application.jobs.job_recepcion_solicitudes_inclusion import job_recepcion_solicitudes_inclusion
from application.jobs.job_recepcion_solicitudes_levantamiento import job_recepcion_solicitudes_levantamiento
from application.services.recepcion_solicitudes_service import (RecepcionSolicitudesInclusionService,
                                                                RecepcionSolicitudesLevantamientoService)
from application.services.recepcion_solicitudes_service import (RecepcionSolicitudesInclusionService,
                                                                RecepcionSolicitudesLevantamientoService)
from flask import current_app
from middleware.jwt_decorators import role_required

recepcion_bp = Blueprint('recepcion_solicitudes', __name__, url_prefix='/recepcion')

# -------------------- Rutas para cambiar estado de recepción --------------------

# Ruta para alternar estado de recepción de solicitudes de inclusión con parámetros.
# Recibe un JSON con: periodo (str), anho (int).

@recepcion_bp.route('/inclusion/cambiar_estado', methods=['PUT'])
@role_required('Asistente', "Administrador")
def toggle_estado_inclusion_parametrizado():
    data = request.get_json()
    periodo = data.get('periodo')
    
    if periodo is None:
        return jsonify({'error': 'Debe proporcionar periodo'}), 400

    nuevo_estado, anho = RecepcionSolicitudesInclusionService.cambiar_estado(periodo)

    if nuevo_estado is None:
        return jsonify({'error': 'No se encontró un registro con el periodo proporcionado.'}), 404

    
    return jsonify({
        'mensaje': 'Estado actualizado correctamente.',
        'nuevo_estado': nuevo_estado,
        'periodo': periodo,
        'anho': anho
    }), 200


# Ruta para alternar estado de recepción de solicitudes de levantamiento con parámetros.
# Recibe un JSON con: periodo (str), anho (int).

@recepcion_bp.route('/levantamiento/cambiar_estado', methods=['PUT'])
@role_required('Asistente', "Administrador")
def toggle_estado_levantamiento_parametrizado():
    data = request.get_json()
    periodo = data.get('periodo')
   
    if periodo is None:
        return jsonify({'error': 'Debe proporcionar periodo'}), 400

    nuevo_estado, anho = RecepcionSolicitudesLevantamientoService.cambiar_estado(periodo)

    if nuevo_estado is None:
        return jsonify({'error': 'No se encontró un registro con el periodo proporcionado'}), 404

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

@recepcion_bp.route('/inclusion/asignar_fechas', methods=['POST'])
@role_required('Asistente', "Administrador")
def asignar_fechas_inclusion():
    data = request.get_json()
    fecha_inicial_str = data.get('fecha_inicial')  # ej: '23/05/2025 14:30'
    fecha_final_str = data.get('fecha_final')      # ej: '23/05/2025 15:00'
    periodo = data.get('periodo')      # ej: '23/05/2025 15:00'
    
    fecha_inicial = datetime.fromisoformat(fecha_inicial_str.replace('Z', '+00:00'))
    fecha_final = datetime.fromisoformat(fecha_final_str.replace("Z", "+00:00"))
    
    print(fecha_final)
    print(fecha_inicial)
    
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

@recepcion_bp.route('/levantamiento/asignar_fechas', methods=['POST'])
@role_required('Asistente', "Administrador")
def asignar_fechas_levantamiento():
    data = request.get_json()
    fecha_inicial_str = data.get('fecha_inicial')  # ej: '23/05/2025 14:30'
    fecha_final_str = data.get('fecha_final')      # ej: '23/05/2025 15:00'
    periodo = data.get('periodo')      # ej: '23/05/2025 15:00'
    
    fecha_inicial = datetime.fromisoformat(fecha_inicial_str.replace("Z", "+00:00"))
    fecha_final = datetime.fromisoformat(fecha_final_str.replace("Z", "+00:00"))
    
    app = current_app._get_current_object()
    
    result, response = RecepcionSolicitudesLevantamientoService.create_new(fecha_inicial, 
                                                        fecha_final, False, periodo)

    if result is None:
        return jsonify({"message": response}), 500
    
    job_recepcion_solicitudes_levantamiento(fecha_inicial, fecha_final, app, periodo)

    return jsonify({"message": "Evento creado y job programado correctamente."})


# Ruta que retorna el periodo de recepcion de inclusion
@recepcion_bp.route('/inclusion/periodo_recepcion', methods=['GET'])
@role_required('Asistente', 'Estudiante', "Administrador")
def getPeriodoRecepcionInclusion():
    
    periodo = request.args.get('periodo') 
    if not periodo:
        return {"msg": "Periodo no proporcionado"}, 400
   
    result = RecepcionSolicitudesInclusionService.get_periodo_recepcion(periodo)
    
    if result:
        return jsonify(result), 200
    
    else:
        return jsonify(False), 404
    
    
# Ruta que retorna el periodo de recepcion de levantamiento
@recepcion_bp.route('/levantamiento/periodo_recepcion', methods=['GET'])
@role_required('Asistente', 'Estudiante', "Administrador")
def getPeriodoRecepcionLevantamiento():
    
    periodo = request.args.get('periodo') 
    if not periodo:
        return {"msg": "Periodo no proporcionado"}, 400
   
    result = RecepcionSolicitudesLevantamientoService.get_periodo_recepcion(periodo)
    
    if result:
        return jsonify(result), 200
    
    else:
        return jsonify(False), 404
    

# Ruta que retorna los periodos de recepcion activos
@recepcion_bp.route('/get_periodos_recepcion_activos', methods=['GET'])
@role_required('Estudiante', "Administrador")
def getPeriodosRecepcionActivos():
    
    periodo_levantamiento = RecepcionSolicitudesLevantamientoService.get_periodo_recepcion_activo()
    periodo_inclusion = RecepcionSolicitudesInclusionService.get_periodo_recepcion_activo()
  
    return jsonify({"periodo_levantamiento": periodo_levantamiento, 
                    "periodo_inclusion": periodo_inclusion}), 200