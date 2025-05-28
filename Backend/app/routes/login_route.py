from flask import Blueprint, jsonify, request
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
        return jsonify(token=access_token), 200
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
    password = data.get('password')

    result, response = LoginService.reset_password(email, password)
    
    if result:
        return jsonify({"estado": True, "Mensaje": response}), 200
    else:
        return jsonify({"estado": False, "Mensaje": response}), 401
    
