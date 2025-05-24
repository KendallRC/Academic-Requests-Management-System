from repositories.recepcion_repository import (RecepcionSolicitudesInclusionRepository,
                                               RecepcionSolicitudesLevantamientoRepository)
from application.services.solicitudes_service import SolicitudesService

class RecepcionSolicitudesInclusionService:

    @staticmethod
    def activar_recepcion_solicitudes(app, fecha_inicial, fecha_final):
        with app.app_context():
            result = (RecepcionSolicitudesInclusionRepository.
                      activate_last_recepcion(fecha_inicial,
                                                            fecha_final))
            return result

    @staticmethod
    def desactivar_recepcion_solicitudes(app):
        with app.app_context():
            result = (RecepcionSolicitudesInclusionRepository.
                      desactivate_last_recepcion())
                                                        
            SolicitudesService.aprobar_rechazar_solicitudes()
            return result


class RecepcionSolicitudesLevantamientoService:

    @staticmethod
    def activar_recepcion_solicitudes(app, fecha_inicial, fecha_final):
        with app.app_context():
            result = (RecepcionSolicitudesLevantamientoRepository.
                      activate_last_recepcion(fecha_inicial,
                                                            fecha_final))
            return result

    @staticmethod
    def desactivar_recepcion_solicitudes(app):
        with app.app_context():
            result = (RecepcionSolicitudesLevantamientoRepository.
                      desactivate_last_recepcion())
 
            return result
