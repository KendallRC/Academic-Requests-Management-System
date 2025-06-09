
from repositories.usuario_repository import UserRepository, RolRepository
from application.services.login_service import LoginService
from application.dtos.usuario_dto import UsuarioDTO
import re
import string 
import secrets

class UsuariosService:
    
    @staticmethod
    def create(usuario):
        
        longitud = 12
        caracteres = string.ascii_letters + string.digits + string.punctuation
        password = ''.join(secrets.choice(caracteres) for _ in range(longitud))

        usuario["password"] = password

        nombre_rol = usuario.get("rol", "Estudiante")
        rol_obj = RolRepository.get_filter_by_name(nombre_rol)
        
        if rol_obj is not None:
            usuario["rol"] = rol_obj.id
        
        return UserRepository.crear_usuario(usuario)
    
    @staticmethod
    def create_usuarios_excel(usuarios):
        longitud = 12
        
        for usuario in usuarios:
        
            caracteres = string.ascii_letters + string.digits + string.punctuation
            password = ''.join(secrets.choice(caracteres) for _ in range(longitud))

            usuario["password"] = password
            usuario["rol"] = RolRepository.get_filter_by_name("Estudiante").id
            
            print(usuario)
        
        return UserRepository.usuarios_desde_excel(usuarios)
    
        
    @staticmethod
    def get_all():
        usuarios =  UserRepository.obtener_usuarios()
        usuarios_dto = []
        
        for usuario in usuarios:
            
            #if usuario.rol_rel.descripcion != "Estudiante":
            #    continue
            
            usuarios_dto.append(UsuarioDTO(usuario).to_dict())
            
        return usuarios_dto
    
    
    @staticmethod
    def delete(carne_usuarios):
        
        for carne in carne_usuarios:
            if UserRepository.eliminar_usuario(carne) is False:
                return False
            
        return True
    
    
    @staticmethod
    def update_nombre_apellido_password(carne, nombre, apellido, password):
        if (password != ''):
            result, response = LoginService.validate_password(password)

            if result is False:
                return False, response

        result = UserRepository.update_nombre_apellido_password(carne, nombre, apellido, password)

        if result is False:
            return False, "Error al actualizar los datos del usuario"
        
        return True, "Datos del usuario actualizados con éxito"
        