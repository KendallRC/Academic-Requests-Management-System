from flask import Blueprint, request, jsonify
from repositories.usuario_repository import actualizar_usuario, eliminar_usuario, crear_usuario, obtener_usuario_por_credenciales
from application.dtos.usuario_dto import UsuarioDTO

usuario_bp = Blueprint('usuarios', __name__, url_prefix='/usuarios')

@usuario_bp.route('/crear_usuario', methods=['POST'])
def registrar_usuario():
    data = request.json
    nuevo_usuario = crear_usuario(data)
    return jsonify(nuevo_usuario.to_dict()), 201

@usuario_bp.route('/login', methods=['POST'])
def login_usuario():
    data = request.json
    email = data.get('email')
    contrasena = data.get('contrasena')
    
    usuario = obtener_usuario_por_credenciales(email, contrasena)
    
    if usuario:
        usuario_dto = UsuarioDTO(usuario)
        return jsonify(usuario_dto.to_dict()), 200
    else:
        return jsonify({"error": "Credenciales inválidas"}), 401

@usuario_bp.route('/<carne>', methods=['PUT'])
def modificar_usuario(carne):
    datos = request.get_json()
    usuario = actualizar_usuario(carne, datos)
    if not usuario:
        return jsonify({'mensaje': 'Usuario no encontrado'}), 404

    return jsonify(UsuarioDTO(usuario).to_dict()), 200

@usuario_bp.route('/<carne>', methods=['DELETE'])
def borrar_usuario(carne):
    exito = eliminar_usuario(carne)
    if not exito:
        return jsonify({'mensaje': 'Usuario no encontrado'}), 404
    return jsonify({'mensaje': 'Usuario eliminado correctamente'}), 200