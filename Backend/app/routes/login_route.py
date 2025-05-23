from flask import Blueprint, jsonify, request
from domain.usuario import Usuario  # o como tengas el modelo
from application.services.login_service import LoginService

login_bp = Blueprint('login', __name__, url_prefix='/login')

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
    
    
