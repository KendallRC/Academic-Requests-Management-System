from repositories.recepcion_repository import RecepcionSolicitudesInclusionRepository
from application.services.solicitudes_service import SolicitudesService
class RecepcionSolicitudesService():
    
    @staticmethod
    def activar_recepcion_solicitudes():
        
        result = RecepcionSolicitudesInclusionRepository.activate_lastest_recepcion_inclusiones()
        
        return result
    
    
    @staticmethod
    def desactivar_recepcion_solicitudes():
        
        result = RecepcionSolicitudesInclusionRepository.desactivate_lastest_recepcion_inclusiones()
        
        SolicitudesService.aprobar_rechazar_solicitudes()
        
        return result
    
        
        