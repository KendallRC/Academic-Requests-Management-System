
from repositories.curso_repository import CursoRepository
from application.dtos.curso_dto import CursoDTO

class CursosService:
    
    @staticmethod
    def get_all():
        cursos =  CursoRepository.get_all()
        cursos_dto = [CursoDTO.to_dict(curso) for curso in cursos]
        return cursos_dto
    
    @staticmethod
    def delete(codigos_cursos):
        
        for codigo_curso in codigos_cursos:
            CursoRepository.delete(codigo_curso)
            
            
        return True
    
    
    @staticmethod
    def deshabilitar_cursos():
        
        cursos = CursoRepository.get_all()
        
        for curso in cursos:
            CursoRepository.edit(curso.codigo, curso.nombre, False)
            
        return True
        
        
    
        
        