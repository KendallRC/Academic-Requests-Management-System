from flask import Blueprint, jsonify, request, make_response, session
from domain.usuario import Usuario  # o como tengas el modelo
from application.services.login_service import LoginService
from repositories.usuario_repository import UserRepository
from application.dtos.usuario_dto import UsuarioDTO

login_bp = Blueprint('login', __name__, url_prefix='/login')

# Ruta para autenticación de usuarios (login)
# Recibe un JSON con los campos: email (str) y password (str).
# Si las credenciales son válidas, retorna un token de acceso (JWT).
# El token tiene un parametro "role" para indicar el rol del usuario.
# Si las credenciales son inválidas, retorna un error 401 con un mensaje de error.


@login_bp.route('', methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')
   
    user = LoginService.authenticate(email, password)

    if user:
        access_token = LoginService.generate_token(user)
      
        response = make_response(jsonify({"message": "Login exitoso"}), 200)
     
        response.set_cookie(
            "access_token", access_token,
            httponly=True,
            samesite="None",
            secure=True,  # Cambiar a True en producción con HTTPS
            max_age=21600  # 6 horas
        )
      
        session['user_email'] = email
        
        return response
    else:
        return jsonify({'error': 'Invalid credentials'}), 401

# Ruta que retorna el usuario actualmente logueado
@login_bp.route('/me', methods=['GET'])
def get_current_user():
    email = session.get('user_email')
    if email:
        user = UserRepository.get_user_by_email (email)
        if not user:
            return jsonify({"error": "User not found or not active"}), 404

        user_data = UsuarioDTO.to_dict(user) # Assuming UsuarioDTO.to_dict can take a user model instance

        return jsonify(user_data), 200
    else:
        return jsonify({'error': 'No autenticado'}), 401

# Ruta para generar la contraseña temporal
@login_bp.route('generar_contraseña_temporal', methods=['POST'])   
def generar_contraseña_temporal():
    data = request.get_json()
    email = data.get('email')

    result, response = LoginService.generate_temporal_password(email)
    
    if result:
        return jsonify({"estado": True, "Mensaje": response}), 200
    else:
        return jsonify({"estado": False, "Mensaje": response}), 401
    
# Ruta para cambiar contraseña
@login_bp.route('restablecer_contraseña', methods=['POST'])   
def restablecer_contraseña():
    data = request.get_json()
    email = data.get('email')
    new_password = data.get('new_password')
    temporal_password = data.get('old_password')

    result, response = LoginService.reset_password(email, new_password, temporal_password)
    
    if result:
        return jsonify({"estado": True, "Mensaje": response}), 200
    else:
        return jsonify({"estado": False, "Mensaje": response}), 401
    
# Ruta para obtener el rol del usuario
@login_bp.route("role", methods=["GET"])
def user_info():
    token = request.cookies.get("access_token")
    
    result, response = LoginService.get_user_rol(token)

    if result:
        return jsonify({"estado": True, "Mensaje": response}), 200
    else:
        return jsonify({"estado": False, "Mensaje": response}), 401

# Ruta para logout
@login_bp.route('logout', methods=['POST'])
def logout():
    session.clear()
    response = make_response(jsonify({"message": "Logout exitoso"}), 200)
    response.set_cookie(
        "access_token", "",  # Valor vacío
        httponly=True,
        samesite="None",
        secure=True,  # True en producción con HTTPS
        max_age=0      # Expira inmediatamente
    )
    return response
