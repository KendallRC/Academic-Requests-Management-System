
from repositories.curso_repository import CursoRepository, TipoCursosRepository, CursosLevantamientoRepository
from application.dtos.curso_dto import CursoDTO

class CursosService:
    
    @staticmethod
    def set_tipo_cursos(codigo, cursos_indispensables, cursos_levantables):
        
        tipo_curso_indispensable = TipoCursosRepository.get_filter_by_tipo("Indispensable").id
        
        for curso_indispensable in cursos_indispensables:
            
            CursosLevantamientoRepository.create(codigo, curso_indispensable, tipo_curso_indispensable)
            
        tipo_curso_levantable = TipoCursosRepository.get_filter_by_tipo("Levantable").id
        
        for curso_levantable in cursos_levantables:
            
            CursosLevantamientoRepository.create(codigo, curso_levantable, tipo_curso_levantable)
    
    @staticmethod
    def create(codigo, nombre, cursos_indispensables, cursos_levantables):
     
        curso = CursoRepository.save(codigo, nombre)
        
        if curso is False:
            return False
        
        CursosService.set_tipo_cursos(codigo, cursos_indispensables, cursos_levantables)
            
        return True
    

    @staticmethod
    def update(codigo, nombre, estado, nuevo_codigo, cursos_indispensables, cursos_levantables, grupos):
        
        if CursoRepository.update(codigo, nombre, estado, nuevo_codigo) is False:
            return False
        
        if CursosLevantamientoRepository.update(codigo, nuevo_codigo) is False:
            return False
        
        CursosService.set_tipo_cursos(nuevo_codigo, cursos_indispensables, cursos_levantables)
        
        
    @staticmethod
    def set_grupos(grupos):
        return
                
            
        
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
        
        
    
        
        