from flask import Blueprint, jsonify
from repositories.solicitudes_repository import SolicitudesRepository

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
    