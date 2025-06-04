from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity ,verify_jwt_in_request
from repositories.usuario_repository import UserRepository
from application.services.extracted_files.get_estudiantes_excel import procesar_archivo_usuarios
from application.dtos.usuario_dto import UsuarioDTO
from application.services.usuarios_service import UsuariosService
from middleware.jwt_decorators import role_required

usuario_bp = Blueprint('usuarios', __name__, url_prefix='/usuarios')

# Ruta para registrar un usuario manualmente
# Recibe un JSON con los datos del usuario (nombre, correo, contraseña, rol, etc.).
@usuario_bp.route('/crear_usuario', methods=['POST'])
#@role_required('Asistente')
def registrar_usuario():
    data = request.json
    result, nuevo_usuario = UsuariosService.create(data)
    
    if result:
        return jsonify(UsuarioDTO.to_dict(nuevo_usuario)), 201
    return jsonify({'error': 'Error al crear el usuario, este ya existe o hubo un problema'}), 400

# Ruta para registrar múltiples usuarios desde un archivo Excel.
# Recibe un form-data con: archivo (Excel con datos de usuarios).
# Retorna los usuarios creados o un error si el archivo es inválido.
@usuario_bp.route('/usuarios_excel', methods=['POST'])
#@role_required('Asistente')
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
        usuarios_creados = UsuariosService.create_usuarios_excel(usuarios)
        
        return jsonify(usuarios_creados), 201

    except Exception as e:
        return jsonify({"error": f"Error al procesar el archivo: {str(e)}"}), 500


# Ruta para modificar un usuario existente identificado por su carne.
# Recibe un JSON con los campos a actualizar.
# Retorna el usuario actualizado o un error si no existe.
@usuario_bp.route('/<carne>', methods=['PUT'])
#@role_required('Asistente')
def modificar_usuario(carne):
    datos = request.get_json()
    usuario = UserRepository.actualizar_usuario(carne, datos)
    if not usuario:
        return jsonify({'mensaje': 'Usuario no encontrado'}), 404

    return jsonify(UsuarioDTO(usuario).to_dict()), 200

# Ruta para eliminar un usuario existente identificado por su carne.
# No recibe body. Elimina al usuario indicado si existe.
@usuario_bp.route('/', methods=['DELETE'])
#@role_required('Asistente')
def borrar_usuario():
    
    data = request.json
    
    carne_usuarios = data["carne_usuarios"]
    
    result = UsuariosService.delete(carne_usuarios)
    
    if result:
        return jsonify({'message': 'Usuarios eliminados exitosamente'}), 200
    else:
        return jsonify({'message': 'Hubo un error'}), 404

# Ruta para obtener todos los usuarios.
@usuario_bp.route('/', methods=['GET'])
#@role_required('Asistente')
def obtener_usuarios():
   
    return jsonify(UsuariosService.get_all()), 200

# Ruta para obtener todos los usuarios.
@usuario_bp.route('/update_perfil', methods=['PUT'])
@role_required('Estudiante')
def update_estudiante():
    
    verify_jwt_in_request(locations=["cookies"])
    
    print(get_jwt_identity()) # Gets the 'carne' stored in the JWT)
  
    current_user_carne = get_jwt_identity() # Gets the 'carne' stored in the JWT
    
    data = request.json
    
    nombre = data["nombre"]
    apellido = data["apellido"]
    password = data["password"]
    
    
    
    current_user_carne = "jsjs"
    print(current_user_carne)
    
    result, response = UsuariosService.update_nombre_apellido_password(current_user_carne, nombre, apellido, password)
   
    if result:
        return jsonify({'message': 'Perfil actualizado exitosamente'}), 200
    else:
        return jsonify({'message': response}), 404
    

@usuario_bp.route('/me', methods=['GET'])
@role_required('Estudiante')
def get_current_user_profile():
    verify_jwt_in_request(locations=["cookies"])
    """
    Get the profile information of the currently authenticated user.
    The user's 'carne' is extracted from the JWT identity.
    """
    current_user_carne = get_jwt_identity() # Gets the 'carne' stored in the JWT
    user = UserRepository.get_user_by_carne(current_user_carne)

    if not user:
        return jsonify({"error": "User not found or not active"}), 404

    # Using UsuarioDTO to structure the response
    # If UsuarioDTO expects a model instance, this is fine.
    # Otherwise, you might manually create a dict.
    user_data = UsuarioDTO.to_dict(user) # Assuming UsuarioDTO.to_dict can take a user model instance
    
    # Alternatively, construct the dictionary manually if UsuarioDTO is not suitable here:
    # user_data = {
    #     "carne": user.carne,
    #     "nombre": user.nombre,
    #     "apellido": user.apellido,
    #     "email": user.email,
    #     "rol": user.rol_rel.descripcion if user.rol_rel else None,
    #     # Add any other fields you want to return about the user
    # }
    return jsonify(user_data), 200

