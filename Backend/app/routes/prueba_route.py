from flask import Blueprint, jsonify
from repositories.solicitudes_repository import SolicitudesRepository
from repositories.grupo_repository import GruposRepository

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
    

@prueba_bp.route('/<codigo_curso>/<numero_grupo>', methods=['GET'])
def obtener_horario_grupo(codigo_curso, numero_grupo):
    
    horarios = GruposRepository.get_horarios_grupo(codigo_curso, numero_grupo)
    
    if horarios:
        result = [horario.to_dict() for horario in horarios]
        # Retorna los datos del semestre y año encontrados
        return jsonify({'horarios': result}), 200
    else:
        # Si no se encuentra, retorna un error 404
        return jsonify({'message': 'Curso no encontrado'}), 404

    