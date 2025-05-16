from application.services.extracted_files.get_horario_informe_matricula import get_horario
from repositories.solicitudes_repository import (SolicitudesInclusionRepository, 
                                                 SolicitudesLevantamientoRepository,
                                                 SolicitudesRepository, EstadoSolicitudesRepository,
                                                 TipoSolicitudesRepository)
from repositories.grupo_repository import GruposRepository
from repositories.estudiante_repository import (InformeMatriculaEstudianteRepository, 
                                                    HorariosEstudianteRepository)
from repositories.horarios_repository import HorarioRepository
from application.dtos.horario_dto import HorarioDTO
from application.services.levantamientos_service import LevantamientosService

class InclusionesService():
    
    def __init__(self):
        
        self.id_solicitud = None
     
    def aprobar_rechazar_solicitud(self):
        
        solicitud_inclusion = SolicitudesInclusionRepository.get_solicitud_filter_by_id(self.id_solicitud)

        if(solicitud_inclusion.levantamiento):
            solicitud_levantamiento = SolicitudesLevantamientoRepository.get_solicitud_filter_by_id(
                self.id_solicitud)
            
            if(not solicitud_levantamiento.estado):
                id_estado = EstadoSolicitudesRepository.get_estado_filter_by_nombre("Rechazada").id
                return SolicitudesRepository.update_estado(self.id_solicitud, id_estado)
                
        curso = solicitud_inclusion.curso
        grupo = solicitud_inclusion.numero_grupo
        
        estudiante = solicitud_inclusion.solicitud_data.carne_estudiante
        semestre = solicitud_inclusion.solicitud_data.semestre
        anho = solicitud_inclusion.solicitud_data.anho
       
        if(not self._validate_cupos(curso, grupo) 
            or not self._validate_choque_horario(curso, grupo, estudiante, semestre, anho)):
                
            id_estado = EstadoSolicitudesRepository.get_estado_filter_by_nombre("Rechazada").id
            SolicitudesRepository.update_estado(self.id_solicitud, id_estado)
            return "No se acepta la inclusion"
            
        
        id_estado = EstadoSolicitudesRepository.get_estado_filter_by_nombre("Pendiente").id
        return SolicitudesRepository.update_estado(self.id_solicitud, id_estado)
        
        
    def _validate_cupos(self, codigo_curso, numero_grupo):
        
        grupo = GruposRepository.get_grupo(codigo_curso, numero_grupo)
        
        cantidad_cupos = grupo.cupos
        if(cantidad_cupos > 0):
            return True
        return False


    def _validate_choque_horario(self, codigo_curso, numero_grupo, estudiante, semestre, anho):
        
        horario_estudiante = InformeMatriculaEstudianteRepository.get_informe(estudiante, 
                                                                              semestre, anho).horarios
       
        horario_grupo = GruposRepository.get_horarios_grupo(codigo_curso, numero_grupo)
       
        for horario_e in horario_estudiante:
            
            horario_e = HorarioDTO(horario_e).to_dict()
            
            for horario_g in horario_grupo:
                
                horario_g = HorarioDTO(horario_g).to_dict()
               
                if(horario_e["dia"] == horario_g["dia"]
                   and horario_e["hora_entrada"] == horario_g["hora_entrada"]
                   and horario_e["hora_salida"] == horario_g["hora_salida"]):
                    return False
        
        return True


    def validate_informe_matricula(self, file, carne, semestre, anho):
        
        informe_matricula = get_horario(file)
     
        carne_informe = informe_matricula["carne"]
        semestre_informe = informe_matricula["semestre"]
        anho_informe = informe_matricula["anho"]
        
        if (carne_informe != carne 
            or semestre_informe != semestre 
            or anho_informe != anho ):
    
            return False
        
        self._save_informe(informe_matricula, carne, semestre, anho)
        
        return True
        

    def _save_informe(self, informe_matricula, carne, semestre, anho):
        
        horarios = informe_matricula["horario"]
        
        informe = InformeMatriculaEstudianteRepository.create(carne, semestre, anho)
        
        for horario in horarios:
            horario_repository = HorarioRepository.get_horario(horario["dia"], horario["hora_entrada"], 
                                                    horario["hora_salida"])
            if horario_repository:
                HorariosEstudianteRepository.create(informe.id, horario_repository.id) 
            else:
                horario_create = HorarioRepository.create(horario["dia"], horario["hora_entrada"], 
                                                    horario["hora_salida"])
                HorariosEstudianteRepository.create(informe.id, horario_create.id) 
                
        return True
    
    @staticmethod
    def create_solicitud(carne, semestre, anho, curso_matricular, grupo, curso_levantar, situacion_especial):
      
        id_tipo = TipoSolicitudesRepository.get_tipo_filter_by_name("Inclusion").id
        
        id_estado = EstadoSolicitudesRepository.get_estado_filter_by_nombre('Pendiente').id

        solicitud = SolicitudesRepository.save_to_db(id_tipo, carne, id_estado, anho, semestre, situacion_especial)
        
        if solicitud is None:
            return False
        
        if curso_levantar: 
            inclusion = SolicitudesInclusionRepository.save_to_db(solicitud.id, curso_matricular, grupo, True)
            if inclusion is None:
                return False
            levantamiento = LevantamientosService.create_solicitud(solicitud, carne, semestre, anho, 
                                                                   curso_matricular, curso_levantar, 
                                                                   situacion_especial)
            if levantamiento is False:
                return False
        else:
            inclusion = SolicitudesInclusionRepository.save_to_db(solicitud.id, curso_matricular, 
                                                                  grupo, False)
            if inclusion is None:
                return False
        
        return True
                         
    
        
        
        