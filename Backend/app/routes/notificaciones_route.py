from flask import Blueprint, jsonify, request
from application.services.notificaciones_service import NotificacionesService
from flask_jwt_extended import jwt_required, get_jwt_identity ,verify_jwt_in_request

notificaciones_bp = Blueprint('notificaciones', __name__, url_prefix='/notificaciones')


@notificaciones_bp.route('/notificar_resultados', methods=['POST'])
def enviar_notificaciones_resultados():
    
    data = request.get_json()
    
    solicitudes = data.get("solicitudes")
  
    NotificacionesService.send_notificaciones_estudiantes_resultados(solicitudes)
    
    return jsonify({'message': 'Notificaciones enviadas exitosamente'}), 200


@notificaciones_bp.route('/notificar_asistente', methods=['POST'])
def enviar_notificacion_asistente():
    data = request.get_json()

    carne_estudiante = data.get('carne_estudiante')
    tipo_solicitud = data.get('tipo_solicitud')
    
  
    NotificacionesService.send_notificacion_asistente_nueva_solicitud(carne_estudiante, tipo_solicitud)
    
    return jsonify({'message': 'Notificacion enviada exitosamente'}), 200


@notificaciones_bp.route('/existen_nuevas_notificaciones', methods=['GET'])
def existen_nuevas_notificaciones():
    verify_jwt_in_request(locations=["cookies"])
    carne = get_jwt_identity()

    return jsonify(NotificacionesService.existen_nuevas_notificaciones(carne)),200


@notificaciones_bp.route('/', methods=['GET'])
def get_notificaciones_by_carne():

    verify_jwt_in_request(locations=["cookies"])
    carne = get_jwt_identity()

    return jsonify(NotificacionesService.get_notificaciones_by_carne(carne)), 200

@notificaciones_bp.route('/delete', methods=['GET'])
def eliminar_notificaciones():
    verify_jwt_in_request(locations=["cookies"])
    carne = get_jwt_identity()
    
    NotificacionesService.delete_notificaciones(carne)
    
    return jsonify("Se eliminaron correctamente"), 200


@notificaciones_bp.route('/delete/<int:id>', methods=['GET'])
def eliminar_notificacion(id):
    verify_jwt_in_request(locations=["cookies"])
    carne = get_jwt_identity()
    
    result = NotificacionesService.delete_notificacion(carne, id)
    
    if result:
        return jsonify("Se eliminó correctamente"), 200
    else:
        return jsonify("No se pudo eliminar"), 400
    
    
