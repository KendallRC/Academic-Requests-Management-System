from application.services.inclusiones_service import InclusionesService
from application.services.levantamientos_service import LevantamientosService
from repositories.solicitudes_repository import SolicitudesRepository

class SolicitudesService:
    
    @staticmethod
    def aprobar_rechazar_solicitudes():
        
        solicitudes = SolicitudesRepository.get_all_order_by_tipo()
        
        levantamientos = LevantamientosService()
        inclusiones = InclusionesService()
        
        for solicitud in solicitudes:
            
            if solicitud.tipo_rel.nombre == "Levantamiento":
                levantamientos.aprobar_rechazar_solicitud(solicitud.id)
            else:
                inclusiones.aprobar_rechazar_solicitud(solicitud.id)
        
        
