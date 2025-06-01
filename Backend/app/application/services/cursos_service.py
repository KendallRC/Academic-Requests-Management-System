
from repositories.curso_repository import CursoRepository
from application.dtos.curso_dto import CursoDTO

class CursosService:
    
    @staticmethod
    def get_all():
        cursos =  CursoRepository.get_all()
        cursos_dto = []
        
        for curso in cursos:
            
            if curso.estado:
                curso.estado = "Habilitado"
            else:
                curso.estado = "Deshabilitado"
                
            cursos_dto.append(CursoDTO.to_dict(curso))
            
        return cursos_dto