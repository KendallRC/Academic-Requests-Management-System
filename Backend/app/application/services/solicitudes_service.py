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
        
        solicitudes = SolicitudesRepository.get_all_order_by_tipo()
        estado = EstadoSolicitudesRepository.get_estado_filter_by_nombre("Pendiente").id
        
        for solicitud in solicitudes:
            
            if(solicitud.tipo_rel.nombre == "Levantamiento" or 
               solicitud.inclusiones[0].levantamiento == True):
                if solicitud.levantamientos[0].estado == estado:
                    LevantamientosService.aprobar_rechazar_solicitud(solicitud.id)
                
         
            if solicitud.tipo_rel.nombre == "Inclusion":
                InclusionesService.aprobar_rechazar_solicitud(solicitud.id)
                
                
    @staticmethod
    def aprobar_rechazar_solicitudes_levantamiento():
        
        tipo = TipoSolicitudesRepository.get_tipo_filter_by_name("Levantamiento").id
        
        solicitudes = SolicitudesRepository.get_filter_by_tipo(tipo)
    
        for solicitud in solicitudes:
            
            LevantamientosService.aprobar_rechazar_solicitud(solicitud.id)
    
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
    def set_solicitudesDTO(solicitudes):
        
        solicitudes_dto = []
        for solicitud in solicitudes:
            
            nombre_estudiante = solicitud.estudiante.nombre
         
            if solicitud.tipo_rel.nombre == "Inclusion":
                
                curso_matricular = (solicitud.inclusiones[0].curso + " " + 
                                    solicitud.inclusiones[0].curso_rel.nombre
                                    )
                solicitudes_dto.append(SolicitudDTO(solicitud, curso_matricular, nombre_estudiante).to_dict())
        
            else:
                curso_levantar = (solicitud.levantamientos[0].curso_levantar + " " +
                                  solicitud.levantamientos[0].curso_levantamiento.curso_levantar_data.nombre
                                )
                solicitudes_dto.append(SolicitudDTO(solicitud, curso_levantar, nombre_estudiante).to_dict())
                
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

        
        