from flask import Blueprint, jsonify, request, make_response
from domain.usuario import Usuario  # o como tengas el modelo
from application.services.login_service import LoginService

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
            samesite="Lax",
            secure=False,  # Cambiar a True en producción con HTTPS
            max_age=21600  # 6 horas
        )
        return response
    else:
        return jsonify({'error': 'Invalid credentials'}), 401

    
@login_bp.route('generar_contraseña_temporal', methods=['POST'])   
def generar_contraseña_temporal():
    data = request.get_json()
    email = data.get('email')

    result, response = LoginService.generate_temporal_password(email)
    
    if result:
        return jsonify({"estado": True, "Mensaje": response}), 200
    else:
        return jsonify({"estado": False, "Mensaje": response}), 401
    
    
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
    

@login_bp.route("role", methods=["GET"])
def user_info():
    token = request.cookies.get("access_token")
    result, response = LoginService.get_user_rol(token)

    if result:
        return jsonify({"estado": True, "Mensaje": response}), 200
    else:
        return jsonify({"estado": False, "Mensaje": response}), 401


@login_bp.route('logout', methods=['POST'])
def logout():
    response = make_response(jsonify({"message": "Logout exitoso"}), 200)
    response.set_cookie(
        "access_token", "",  # Valor vacío
        httponly=True,
        samesite="Lax",
        secure=False,  # True en producción con HTTPS
        max_age=0      # Expira inmediatamente
    )
    return response
