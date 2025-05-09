from services.extracted_files import get_horario_informe_matricula
from repositories.solicitudes_repository import (SolicitudesInclusionRepository, 
                                                 SolicitudesLevantamientoRepository,
                                                 SolicitudesRepository)
from repositories.grupo_repository import GruposRepository

class InclusionesService():
    
    def __init__(self, id_solicitud):
        
        self.datos_estudiante = get_horario_informe_matricula()
        self.id_solicitud = id_solicitud
        self.grupo = 0

    def aprobar_rechazar_solicitud(self):
        
        solicitud_inclusion = SolicitudesInclusionRepository.get_solicitud_filter_by_id(self.id_solicitud)

        if(solicitud_inclusion.levantamiento):
            solicitud_levantamiento = SolicitudesLevantamientoRepository.get_solicitud_filter_by_id(
                self.id_solicitud)
            
            if(not solicitud_levantamiento.estado):
                return False
            
                
        curso = solicitud_inclusion.curso
        grupo = solicitud_inclusion.grupo
        
        if not self.validate_cupos(curso, grupo):
            return False
        
        
        self._validate_choque_horario
        
        
    def _validate_cupos(self, codigo_curso, numero_grupo):
        
        self.grupo = GruposRepository.get_grupo(codigo_curso, numero_grupo)
        
        cantidad_cupos = self.grupo.cupos
        if(cantidad_cupos > 0):
            return True
        return False


    def _validate_choque_horario(self, codigo_curso, numero_grupo):
        
        horario_estudiante = self.datos_estudiante["horario"]
        horario_grupo = []
        
        #if(self.grupo. in horario_estudiante):
         #   return False
        
        return True


    def validate_informe_matricula(self):
        
        carné = self.datos_estudiante["carné"]
        semestre = self.datos_estudiante["semestre"]
        anho = self.datos_estudiante["anho"]
        
        data_solicitud = SolicitudesRepository.get_solicitud_filter_by_id(self.id_solicitud)
        
        if (carné != data_solicitud.carné 
            or semestre != data_solicitud.semestre 
            or anho != data_solicitud.anho ):
            
            return False
        
        return True
        
        