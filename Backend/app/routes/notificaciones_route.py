from flask import Blueprint, jsonify, request
from application.services.notificaciones_service import NotificacionesService

notificaciones_bp = Blueprint('notificaciones', __name__, url_prefix='/notificaciones')


@notificaciones_bp.route('/notificar_resultados', methods=['POST'])
def enviar_notificaciones_resultados():
  
    NotificacionesService.send_notificaciones_estudiantes_resultados()
    
    return jsonify({'message': 'Notificaciones enviadas exitosamente'}), 200


@notificaciones_bp.route('/notificar_asistente', methods=['POST'])
def enviar_notificacion_asistente():
    data = request.get_json()

    carne_estudiante = data.get('carne_estudiante')
    tipo_solicitud = data.get('tipo_solicitud')
    
  
    NotificacionesService.send_notificacion_asistente_nueva_solicitud(carne_estudiante, tipo_solicitud)
    
    return jsonify({'message': 'Notificacion enviada exitosamente'}), 200


@notificaciones_bp.route('/nuevas_notificaciones', methods=['POST'])
def enviar_notificacion_asistente():
    data = request.get_json()
    carne_estudiante = data.get('carne_estudiante')
    
    return NotificacionesService.existen_nuevas_notificaciones(carne_estudiante)


def eliminar_notificaciones():
    data = request.get_json()
    carne_estudiante = data.get('carne_estudiante')
    NotificacionesService.delete_by_carne(carne_estudiante)