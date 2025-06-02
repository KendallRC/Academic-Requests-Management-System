from flask import Blueprint, jsonify
from repositories.estadistica_repository import EstadisticasRepository

estadistica_bp = Blueprint('estadistica', __name__, url_prefix='/estadisticas')

@estadistica_bp.route('/profesor', methods=['GET'])
def estadisticas_profe():
    data = EstadisticasRepository.obtener_estadisticas_dashboard_profe()
    return jsonify(data)

@estadistica_bp.route('/asistente', methods=['GET'])
def estadisticas_asistente():
    data = EstadisticasRepository.obtener_estadisticas_dashboard_asistente()
    return jsonify(data)
