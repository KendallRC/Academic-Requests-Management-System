from flask import Blueprint, jsonify

curso_bp = Blueprint('curso', __name__, url_prefix='/curso')

@curso_bp.route('/<codigo>', methods=['GET'])
def obtener_curso(codigo):
   
    return jsonify({'message': 'Curso no encontrado'}), 404
    