
from repositories.curso_repository import CursoRepository, TipoCursosRepository, CursosLevantamientoRepository
from application.dtos.curso_dto import CursoDTO
from repositories.grupo_repository import GruposRepository
from repositories.horarios_repository import HorarioRepository, HorarioGrupoRepository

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
    def inactivar_cursos(curso_matricular, cursos):
        
        for curso in cursos:
            CursosLevantamientoRepository.inactivar(curso_matricular, curso)
        
        return True
    

    @staticmethod
    def update(codigo, nombre, estado, cursos_indispensables, cursos_levantables, 
               cursos_inactivar, grupos):
        
        if CursoRepository.update(codigo, nombre, estado) is False:
            return False
        
        CursosService.inactivar_cursos(codigo, cursos_inactivar)
        
        CursosService.set_tipo_cursos(codigo, cursos_indispensables, cursos_levantables)
        
        for grupo in grupos:
         
            existente = GruposRepository.get_grupo(codigo, grupo["numero"])
            if existente is None or existente.activo is False:
                CursosService.crear_grupo(grupo)
            
        return True
    
    
    @staticmethod
    def update_grupo(codigo_curso, numero_grupo, cupos, horarios):
        
        GruposRepository.update_cupos(codigo_curso, numero_grupo, cupos)
        
        HorarioGrupoRepository.delete(codigo_curso, numero_grupo)
        
        for horario in horarios:
            
            horario = (HorarioRepository.create(horario["dia"], horario["horaEntrada"], 
                                                horario["horaSalida"])
                   )
            HorarioGrupoRepository.create(horario.id, codigo_curso, numero_grupo)
            
        return True
    
    @staticmethod
    def crear_grupo(grupo):
        
        grupo_creado = GruposRepository.crear_grupo(grupo["codigo_curso"], grupo["numero"], grupo["cupos"])
        
        if grupo is None:
            HorarioGrupoRepository.delete(grupo["codigo_curso"], grupo["numero"])
    
        for horario in grupo["horarios"]:
            horario = (HorarioRepository.create(horario["dia"], horario["horaEntrada"], 
                                                horario["horaSalida"])
                   )
            HorarioGrupoRepository.create(horario.id, grupo["codigo_curso"], grupo["numero"])
        
        return True
                
            
        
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
    def delete_grupos(grupos, codigo_curso):
        
        for grupo in grupos:
            GruposRepository.delete(codigo_curso, grupo["numero"])
            
        return True
    
    
    @staticmethod
    def deshabilitar_cursos():
        
        cursos = CursoRepository.get_all()
        
        for curso in cursos:
            CursoRepository.edit(curso.codigo, curso.nombre, False)
            
        return True
        
        
    
        
        