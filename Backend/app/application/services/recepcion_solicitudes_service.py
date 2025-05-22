from repositories.recepcion_repository import RecepcionSolicitudesInclusionRepository

class RecepcionSolicitudesService():

    @staticmethod
    def activar_recepcion_solicitudes():
        
        result = RecepcionSolicitudesInclusionRepository.activate_lastest_recepcion_inclusiones()
        
        return result
    
    
    @staticmethod
    def desactivar_recepcion_solicitudes():
        
        result = RecepcionSolicitudesInclusionRepository.desactivate_lastest_recepcion_inclusiones()
        
        return result
    
        
        