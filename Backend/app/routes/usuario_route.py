from flask import Blueprint, request, jsonify
from repositories.usuario_repository import crear_usuario

usuario_bp = Blueprint('usuarios', __name__, url_prefix='/usuarios')

@usuario_bp.route('/crear_usuario', methods=['POST'])
def registrar_usuario():
    data = request.json
    nuevo_usuario = crear_usuario(data)
    return jsonify(nuevo_usuario.to_dict()), 201