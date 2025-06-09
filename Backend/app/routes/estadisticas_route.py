from flask import Blueprint, jsonify
from repositories.estadistica_repository import EstadisticasRepository
from middleware.jwt_decorators import role_required

estadistica_bp = Blueprint('estadistica', __name__, url_prefix='/estadisticas')

# Ruta que retorna los datos para el dashboard de la profe
@estadistica_bp.route('/profesor', methods=['GET'])
@role_required('Profesora', "Administrador")
def estadisticas_profe():
    data = EstadisticasRepository.obtener_estadisticas_dashboard_profe()
    return jsonify(data)

# Ruta que retorna los datos para el dashboard de la asistente
@estadistica_bp.route('/asistente', methods=['GET'])
@role_required('Asistente', "Administrador")
def estadisticas_asistente():
    data = EstadisticasRepository.obtener_estadisticas_dashboard_asistente()
    return jsonify(data)
