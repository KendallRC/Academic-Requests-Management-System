from application.services.extracted_files.get_horario_informe_matricula import get_horario
from repositories.solicitudes_repository import (SolicitudesInclusionRepository, 
                                                 SolicitudesLevantamientoRepository,
                                                 SolicitudesRepository, EstadoSolicitudesRepository)
from repositories.grupo_repository import GruposRepository

class InclusionesService():
    
    def __init__(self, id_solicitud):
        
        self.datos_estudiante = get_horario()
        self.id_solicitud = id_solicitud
        self.grupo = 0

    def aprobar_rechazar_solicitud(self):
        
        solicitud_inclusion = SolicitudesInclusionRepository.get_solicitud_filter_by_id(self.id_solicitud)

        if(solicitud_inclusion.levantamiento):
            solicitud_levantamiento = SolicitudesLevantamientoRepository.get_solicitud_filter_by_id(
                self.id_solicitud)
            
            if(not solicitud_levantamiento.estado):
                id_estado = EstadoSolicitudesRepository.get_estado_filter_by_nombre("Rechazada").id
                SolicitudesRepository.update_estado(self.id_solicitud, id_estado)
                return False
            
        curso = solicitud_inclusion.curso
        grupo = solicitud_inclusion.numero_grupo
       
        if(not self._validate_cupos(curso, grupo) 
            or not self._validate_choque_horario(curso, grupo)):
                
            id_estado = EstadoSolicitudesRepository.get_estado_filter_by_nombre("Rechazada").id
            SolicitudesRepository.update_estado(self.id_solicitud, id_estado)
            return False
        
        
        id_estado = EstadoSolicitudesRepository.get_estado_filter_by_nombre("Aprobada").id
        SolicitudesRepository.update_estado(self.id_solicitud, id_estado)
        return True
        
    def _validate_cupos(self, codigo_curso, numero_grupo):
        
        self.grupo = GruposRepository.get_grupo(codigo_curso, numero_grupo)
        
        cantidad_cupos = self.grupo.cupos
        if(cantidad_cupos > 0):
            return True
        return False


    def _validate_choque_horario(self, codigo_curso, numero_grupo):
        
        horario_estudiante = self.datos_estudiante['horario']
        
        horario_grupo = GruposRepository.get_horarios_grupo(codigo_curso, numero_grupo)
        
        for horario_e in horario_estudiante:
            
            for horario_g in horario_grupo:
               
                if(horario_e["dia"] == horario_g["dia"]
                   and horario_e["hora_inicio"] == horario_g["hora_inicio"][:-3]
                   and horario_e["hora_salida"] == horario_g["hora_salida"][:-3]):
                    return False
        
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
        
        