
from repositories.curso_repository import CursoRepository
from application.dtos.curso_dto import CursoDTO

class CursosService:
    
    @staticmethod
    def get_all():
        cursos =  CursoRepository.get_all()
        cursos_dto = [CursoDTO.to_dict(curso) for curso in cursos]
        return cursos_dto