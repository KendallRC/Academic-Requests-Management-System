from domain.usuario import Usuario
from flask_jwt_extended import create_access_token
from repositories.usuario_repository import UserRepository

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
            additional_claims={"role": user.rol_rel.descripcion}
        )
        return access_token
