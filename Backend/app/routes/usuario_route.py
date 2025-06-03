from flask import Blueprint, request, jsonify
from repositories.usuario_repository import UserRepository
from application.services.extracted_files.get_estudiantes_excel import procesar_archivo_usuarios
from application.dtos.usuario_dto import UsuarioDTO
from application.services.usuarios_service import UsuariosService
from middleware.jwt_decorators import role_required

usuario_bp = Blueprint('usuarios', __name__, url_prefix='/usuarios')


# Ruta para registrar un usuario manualmente.
# Recibe un JSON con los datos del usuario (nombre, correo, contraseña, rol, etc.).
@role_required('Asistente')
@usuario_bp.route('/crear_usuario', methods=['POST'])
def registrar_usuario():
    data = request.json
    result, nuevo_usuario = UserRepository.crear_usuario(data)
    
    if result:
        return jsonify(UsuarioDTO.to_dict(nuevo_usuario)), 201
    return jsonify({'error': 'Error al crear el usuario, este ya existe o hubo un problema'}), 400

# Ruta para registrar múltiples usuarios desde un archivo Excel.
# Recibe un form-data con: archivo (Excel con datos de usuarios).
# Retorna los usuarios creados o un error si el archivo es inválido.
@role_required('Asistente')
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
        usuarios_creados = UserRepository.usuarios_desde_excel(usuarios)
        
        return jsonify(usuarios_creados), 201

    except Exception as e:
        return jsonify({"error": f"Error al procesar el archivo: {str(e)}"}), 500


# Ruta para modificar un usuario existente identificado por su carne.
# Recibe un JSON con los campos a actualizar.
# Retorna el usuario actualizado o un error si no existe.
@role_required('Asistente')
@usuario_bp.route('/<carne>', methods=['PUT'])
def modificar_usuario(carne):
    datos = request.get_json()
    usuario = UserRepository.actualizar_usuario(carne, datos)
    if not usuario:
        return jsonify({'mensaje': 'Usuario no encontrado'}), 404

    return jsonify(UsuarioDTO(usuario).to_dict()), 200

# Ruta para eliminar un usuario existente identificado por su carne.
# No recibe body. Elimina al usuario indicado si existe.
@role_required('Asistente')
@usuario_bp.route('', methods=['DELETE'])
def borrar_usuario():
    
    data = request.json
    
    carne_usuarios = data["carne_usuarios"]
    
    result = UsuariosService.delete(carne_usuarios)
    
    if result:
        return jsonify({'message': 'Usuarios eliminados exitosamente'}), 200
    else:
        return jsonify({'message': 'Hubo un error'}), 404

# Ruta para obtener todos los usuarios.
#@role_required('Asistente')
@usuario_bp.route('/', methods=['GET'])
def obtener_usuarios():
   
    return jsonify(UsuariosService.get_all()), 200

