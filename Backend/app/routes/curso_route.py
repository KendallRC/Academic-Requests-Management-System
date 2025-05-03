from flask import Blueprint, jsonify
from application.services.validations.validate_curso_levantamiento import validate_curso_levantamiento

curso_bp = Blueprint('curso', __name__, url_prefix='/curso')

@curso_bp.route('/<codigo>', methods=['GET'])
def obtener_curso(codigo):
    curso = validate_curso_levantamiento(codigo)
    
    if curso:
        return jsonify(curso)
    else:
        return jsonify({'message': 'Curso no encontrado'}), 404
    