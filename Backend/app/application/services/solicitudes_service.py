from application.services.inclusiones_service import InclusionesService
from application.services.levantamientos_service import LevantamientosService
from repositories.solicitudes_repository import (SolicitudesRepository, EstadoSolicitudesRepository,
                                                 TipoSolicitudesRepository)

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
        return SolicitudesRepository.get_solicitudes_con_levantamiento()
    
    @staticmethod
    def obtener_solicitudes_con_inclusion():
        return SolicitudesRepository.get_solicitudes_con_inclusion()   
        
