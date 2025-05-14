from flask import Blueprint, request, jsonify
from repositories.usuario_repository import actualizar_usuario, eliminar_usuario, crear_usuario, obtener_usuario_por_credenciales, usuarios_desde_excel
from application.dtos.usuario_dto import UsuarioDTO
from application.services.extracted_files.get_estudiantes_excel import procesar_archivo_usuarios

usuario_bp = Blueprint('usuarios', __name__, url_prefix='/usuarios')

@usuario_bp.route('/crear_usuario', methods=['POST'])
def registrar_usuario():
    data = request.json
    nuevo_usuario = crear_usuario(data)
    return jsonify(UsuarioDTO.to_dict(nuevo_usuario)), 201

@usuario_bp.route('/usuarios_excel', methods=['POST'])
def registrar_usuarios_excel():
    
    #Endpoint para registrar usuarios desde un archivo Excel.
    
    # Verificar si se envió un archivo
    if 'archivo' not in request.files:
        return jsonify({"error": "No se proporcionó un archivo"}), 400

    archivo = request.files['archivo']

    try:
        # Llamar a la función existente para procesar el archivo Excel
        usuarios = procesar_archivo_usuarios(archivo)

        if not usuarios:
            return jsonify({"error": "No se encontraron usuarios válidos en el archivo"}), 400

        # Crear usuarios en la base de datos
        usuarios_creados = usuarios_desde_excel(usuarios)
        
        return jsonify(usuarios_creados), 201

    except Exception as e:
        return jsonify({"error": f"Error al procesar el archivo: {str(e)}"}), 500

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