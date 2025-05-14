from flask import Blueprint, jsonify, request
from repositories.recepcion_repository import cambiar_estado_recepcion_levantamiento, cambiar_estado_recepcion_inclusion, cambiar_estado_inclusion_por_semestre_y_anho, cambiar_estado_levantamiento_por_semestre_y_anho

recepcion_bp = Blueprint('recepcion_solicitudes', __name__, url_prefix='/recepcion')

@recepcion_bp.route('/levantamiento/toggle', methods=['PUT'])
def toggle_estado_recepcion():
    nuevo_estado = cambiar_estado_recepcion_levantamiento()

    if nuevo_estado is None:
        return jsonify({'error': 'No se encontró un registro para el semestre y año actual.'}), 404

    return jsonify({'mensaje': 'Estado actualizado correctamente.', 'nuevo_estado': nuevo_estado}), 200

@recepcion_bp.route('/inclusion/toggle', methods=['PUT'])
def toggle_estado_recepcion_inclusion():
    nuevo_estado = cambiar_estado_recepcion_inclusion()

    if nuevo_estado is None:
        return jsonify({'error': 'No se encontró un registro para el semestre y año actual.'}), 404

    return jsonify({'mensaje': 'Estado actualizado correctamente.', 'nuevo_estado': nuevo_estado}), 200

@recepcion_bp.route('/inclusion/toggle_param', methods=['PUT'])
def toggle_estado_inclusion_parametrizado():
    data = request.get_json()
    semestre = data.get('semestre')
    anho = data.get('anho')

    if semestre is None or anho is None:
        return jsonify({'error': 'Debe proporcionar semestre y año'}), 400

    nuevo_estado = cambiar_estado_inclusion_por_semestre_y_anho(semestre, anho)

    if nuevo_estado is None:
        return jsonify({'error': 'No se encontró un registro con el semestre y año proporcionados.'}), 404

    return jsonify({
        'mensaje': 'Estado actualizado correctamente.',
        'nuevo_estado': nuevo_estado,
        'semestre': semestre,
        'anho': anho
    }), 200

@recepcion_bp.route('/levantamiento/toggle_param', methods=['PUT'])
def toggle_estado_levantamiento_parametrizado():
    data = request.get_json()
    semestre = data.get('semestre')
    anho = data.get('anho')

    if semestre is None or anho is None:
        return jsonify({'error': 'Debe proporcionar semestre y año'}), 400

    nuevo_estado = cambiar_estado_levantamiento_por_semestre_y_anho(semestre, anho)

    if nuevo_estado is None:
        return jsonify({'error': 'No se encontró un registro con el semestre y año proporcionados.'}), 404

    return jsonify({
        'mensaje': 'Estado actualizado correctamente.',
        'nuevo_estado': nuevo_estado,
        'semestre': semestre,
        'anho': anho
    }), 200