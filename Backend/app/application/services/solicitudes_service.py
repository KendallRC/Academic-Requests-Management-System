from application.services.inclusiones_service import InclusionesService
from application.services.levantamientos_service import LevantamientosService
from repositories.solicitudes_repository import (SolicitudesRepository, EstadoSolicitudesRepository,
                                                 TipoSolicitudesRepository, SolicitudesInclusionRepository,
                                                SolicitudesLevantamientoRepository)
from application.dtos.inclusion_dto import SolicitudInclusionDTO
from application.dtos.solicitud_dto import SolicitudDTO
from application.dtos.levantamiento_dto import SolicitudLevantamientoDTO

class SolicitudesService:
    
    @staticmethod
    def aprobar_rechazar_solicitudes_inclusion():
        
        solicitudes_inclusion = SolicitudesInclusionRepository.get_last_solicitudes()
        estado = EstadoSolicitudesRepository.get_estado_filter_by_nombre("Pendiente").id
        
        for solicitud in solicitudes_inclusion:
            
            if solicitud.levantamiento == True:
                LevantamientosService.aprobar_rechazar_solicitud(solicitud.solicitud_data.id)
            
            InclusionesService.aprobar_rechazar_solicitud(solicitud.solicitud_data.id)
                
    @staticmethod
    def aprobar_rechazar_solicitudes_levantamiento():
        
        solicitudes_levantamiento = SolicitudesLevantamientoRepository.get_last_solicitudes()
        estado = EstadoSolicitudesRepository.get_estado_filter_by_nombre("Pendiente").id
        
        for solicitud in solicitudes_levantamiento:
            
                LevantamientosService.aprobar_rechazar_solicitud(solicitud.solicitud_data.id)
           
           
    @staticmethod
    def obtener_solicitudes_con_levantamiento():
        solicitudes = SolicitudesLevantamientoRepository.get_last_solicitudes()
       
        return [SolicitudLevantamientoDTO(solicitud).to_dict() for solicitud in solicitudes]
        
    
    @staticmethod
    def obtener_solicitudes_con_inclusion():
        solicitudes = SolicitudesInclusionRepository.get_last_solicitudes()
        solicitudes_dto = []
        for solicitud in solicitudes:
            if solicitud.levantamiento is True:
                curso_levantar = (solicitud.solicitud_data.levantamientos[0].curso_levantar +
                  " " + solicitud.solicitud_data.levantamientos[0].curso_levantamiento.curso_levantar_data.nombre)
                solicitudes_dto.append(SolicitudInclusionDTO(solicitud, curso_levantar).to_dict())
            else:
                solicitudes_dto.append(SolicitudInclusionDTO(solicitud, None).to_dict())
                
        return solicitudes_dto
    
    @staticmethod
    def get_cupos_solicitud(id):
        
        solicitud = SolicitudesInclusionRepository.get_solicitud_filter_by_id(id)
        
        if solicitud is None:
            return None
       
        return solicitud.grupo.cupos
    
    @staticmethod
    def set_solicitudesDTO(solicitudes):
        
        solicitudes_dto = []
        for solicitud in solicitudes:
            
            nombre_estudiante = solicitud.estudiante.nombre
            grupo_solicitud = None # Initialize grupo_solicitud

            if solicitud.tipo_rel.nombre == "Inclusion":
                curso_matricular = "N/A" # Default value
                if solicitud.inclusiones: # Check if the list is not empty
                    inclusion = solicitud.inclusiones[0]
                    grupo_solicitud = SolicitudesInclusionRepository.get_solicitud_filter_by_id(inclusion.solicitud).numero_grupo
                    curso_levantar = SolicitudesLevantamientoRepository.get_solicitud_filter_by_id(inclusion.solicitud).curso_levantar
                    if inclusion.curso_rel: # Further check if related object exists
                        curso_matricular = (inclusion.curso + " " + 
                                            inclusion.curso_rel.nombre)
                    else:
                        curso_matricular = inclusion.curso # Fallback if curso_rel is None
                
                solicitudes_dto.append(SolicitudDTO(solicitud, curso_matricular, nombre_estudiante, grupo_solicitud, curso_levantar).to_dict())
        
            else: # Assumed to be "Levantamiento"
                curso_matricular = "N/A" # Default value
                if solicitud.levantamientos: # Check if the list is not empty
                    levantamiento = solicitud.levantamientos[0]
                    requisito = SolicitudesLevantamientoRepository.get_solicitud_filter_by_id(levantamiento.solicitud).curso_levantar
                    print(requisito)
                    if levantamiento.curso_levantamiento and levantamiento.curso_levantamiento.curso_matricular_data:
                        curso_matricular = (levantamiento.curso_matricular + " " +
                                          levantamiento.curso_levantamiento.curso_matricular_data.nombre)
                    else:
                        curso_matricular = levantamiento.curso_matricular # Fallback if nested data is missing
                                
                # For levantamientos, grupo_solicitud remains None (or you can set it to "N/A")
                solicitudes_dto.append(SolicitudDTO(solicitud, curso_matricular, nombre_estudiante, grupo_solicitud, requisito).to_dict())
                
        return solicitudes_dto
    
    @staticmethod
    def get_solicitudes_estudiante(carne):
        
        
        solicitudes = SolicitudesRepository.obtener_solicitudes_por_estudiante(carne)
        
        solicitudes_dto = SolicitudesService.set_solicitudesDTO(solicitudes)
        
        return solicitudes_dto
        
    
    
    @staticmethod
    def get_all_solicitudes():
        
        solicitudes = SolicitudesRepository.obtener_todas_solicitudes()
        
        solicitudes_dto = SolicitudesService.set_solicitudesDTO(solicitudes)
        
        return solicitudes_dto
    
    
    @staticmethod 
    def delete_solicitudes_asistente(id_solicitudes):
        
        solicitudes_levantamiento = []
        solicitudes_inclusion = []
        
        for id_solicitud in id_solicitudes:
            
            solicitud = SolicitudesRepository.get_solicitud_filter_by_id(id_solicitud)
            if solicitud.tipo_rel.nombre == "Inclusion":
                solicitudes_inclusion.append(id_solicitud)
            else:
                solicitudes_levantamiento.append(id_solicitud)
        
        
        InclusionesService.delete(solicitudes_inclusion)
        LevantamientosService.delete(solicitudes_levantamiento)
        
        return True, "Solicitudes eliminada con exito"
    
    
    @staticmethod 
    def delete_solicitudes_estudiante(id_solicitudes, carne):
        
        solicitudes_levantamiento = []
        solicitudes_inclusion = []
        
        for id_solicitud in id_solicitudes:
        
            solicitud = SolicitudesRepository.get_solicitud_filter_by_id(id_solicitud)
            if solicitud.carne_estudiante != carne:
                continue
            if solicitud.tipo_rel.nombre == "Inclusion":
                solicitudes_inclusion.append(id_solicitud)
            else:
                solicitudes_levantamiento.append(id_solicitud)
        
        
        InclusionesService.delete(solicitudes_inclusion)
        LevantamientosService.delete(solicitudes_levantamiento)
        
        return True, "Solicitudes eliminada con exito"




