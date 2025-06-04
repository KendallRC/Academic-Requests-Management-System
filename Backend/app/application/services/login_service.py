from domain.usuario import Usuario
from application.services.correo_service import CorreoService
from flask_jwt_extended import create_access_token, decode_token, exceptions as jwt_exceptions
from repositories.usuario_repository import UserRepository
import secrets
import string
import re


class LoginService:
    @staticmethod
    def authenticate(email, password):
        
        user = UserRepository.get_user_filter_by_email(email)
        if not user or not user.check_password(password):
            return None
        return user

    @staticmethod
    def generate_token(user):
        access_token = create_access_token(
            identity=user.carne,
            additional_claims={"role": user.rol_rel.descripcion},
        )
        return access_token
    
    @staticmethod
    def generate_temporal_password(email):
        
        longitud = 12
        caracteres = string.ascii_letters + string.digits + string.punctuation
        password = ''.join(secrets.choice(caracteres) for _ in range(longitud))
        
        result = UserRepository.set_password(email, password)
        
        if result is False:
            return result, "El usuario no está registrado"
        
        result, response  = CorreoService.send_email(email, "Contraseña temporal", f"Su contraseña temporal es: {password}")
        
        if result is False:
            return result, response
        
        return result, "Contraseña temporal enviada con éxito"
        
        
    @staticmethod
    def reset_password(email, new_password, temporal_password):
       
        user = UserRepository.get_user_filter_by_email(email)
        
        if user is None:
            return False, "El usuario no está registrado"
        

        if user.check_password(temporal_password) is False:
            return False, "La contraseña temporal no es correcta"
        
        result, response = LoginService.validate_password(new_password)
        
        if result is False:
            return result, response

        result = UserRepository.set_passsword(email, new_password)
        
        if result is False:
            return result, "El usuario no está registrado"
        return result, "Contraseña actualizada con éxito"
    
    
    @staticmethod
    def validate_password(password):
        if len(password) < 8:
            return False, "La contraseña debe tener al menos 8 caracteres."
        if not re.search(r'[A-Za-z]', password):
            return False, "La contraseña debe incluir al menos una letra (a-z o A-Z)."
        if not re.search(r'\d', password):
            return False, "La contraseña debe incluir al menos un número (0-9)."
        return True, "Es correcta"

    @staticmethod
    def get_user_rol(token):
        try:
            decoded = decode_token(token)
            return True, decoded.get("role")
        except Exception:
            return False, "Token inválido."