
from repositories.usuario_repository import UserRepository
from application.dtos.usuario_dto import UsuarioDTO

class UsuariosService:
    
    @staticmethod
    def get_all():
        usuarios =  UserRepository.obtener_usuarios()
        usuarios_dto = []
        
        for usuario in usuarios:
            
            #if usuario.rol_rel.descripcion != "Estudiante":
            #    continue
            
            usuarios_dto.append(UsuarioDTO.to_dict(usuario))
            
        return usuarios_dto
        