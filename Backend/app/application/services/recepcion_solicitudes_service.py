from repositories.recepcion_repository import (RecepcionSolicitudesInclusionRepository,
                                               RecepcionSolicitudesLevantamientoRepository, 
                                            PeriodoRepository)

from application.services.solicitudes_service import SolicitudesService

class RecepcionSolicitudesInclusionService:
    
    def create_new(fecha_inicial, fecha_final, estado, periodo):
        
        periodo = PeriodoRepository.get_periodo_filter_by_nombre(periodo)
        if periodo is None:
            return None, "El periodo es incorrecto"
        
        periodo = periodo.id        
        anho = fecha_inicial.year
        
        result = RecepcionSolicitudesInclusionRepository.get_filter_by_periodo_anho(periodo, anho)
        if result:
            return True, RecepcionSolicitudesInclusionRepository.update(fecha_inicial, fecha_final, periodo, 
                                                                  anho)
            
        return True, RecepcionSolicitudesInclusionRepository.create(fecha_inicial=fecha_inicial,
                                                       fecha_final=fecha_final,
                                                       periodo=periodo, estado=estado, anho=anho)
                                        

    @staticmethod
    def activar_recepcion_solicitudes(app, fecha_inicial, periodo):
        with app.app_context():
            anho = fecha_inicial.year
            periodo = PeriodoRepository.get_periodo_filter_by_nombre(periodo)
            if periodo is None:
                return "El periodo indicado es incorrecto"
            periodo = periodo.id
            result = (RecepcionSolicitudesInclusionRepository.
                      activate_recepcion(anho, periodo))
                                                            
            return result

    @staticmethod
    def desactivar_recepcion_solicitudes(app):
        with app.app_context():
            result = (RecepcionSolicitudesInclusionRepository.
                      desactivate_last_recepcion())
                                                        
            SolicitudesService.aprobar_rechazar_solicitudes_inclusion()
            return result
        
    
    @staticmethod
    def get_estado(periodo, anho):
        
        periodo = PeriodoRepository.get_periodo_filter_by_nombre(periodo)
        
        if periodo:
            periodo = periodo.id
        
        else:
            return None
        
        estado = RecepcionSolicitudesInclusionRepository.get_filter_by_periodo_anho(periodo, anho)
        
        if estado:
            return estado.estado
        else:
            return None


class RecepcionSolicitudesLevantamientoService:
    
    def create_new(fecha_inicial, fecha_final, estado, periodo):
        
        periodo = PeriodoRepository.get_periodo_filter_by_nombre(periodo)
        if periodo is None:
            return None, "El periodo es incorrecto"
        
        periodo = periodo.id        
        anho = fecha_inicial.year
        
        result = RecepcionSolicitudesLevantamientoRepository.get_filter_by_periodo_anho(periodo, anho)
        if result:
            return True, RecepcionSolicitudesLevantamientoRepository.update(fecha_inicial, fecha_final, periodo, 
                                                                  anho)
            
        return True, RecepcionSolicitudesLevantamientoRepository.create(fecha_inicial=fecha_inicial,
                                                       fecha_final=fecha_final,
                                                       periodo=periodo, estado=estado, anho=anho)
                                        

    @staticmethod
    def activar_recepcion_solicitudes(app, fecha_inicial, periodo):
        with app.app_context():
            anho = fecha_inicial.year
            periodo = PeriodoRepository.get_periodo_filter_by_nombre(periodo)
            if periodo is None:
                return "El periodo indicado es incorrecto"
            periodo = periodo.id
            result = (RecepcionSolicitudesLevantamientoRepository.
                      activate_recepcion(anho, periodo))
                                                            
            return result

    @staticmethod
    def desactivar_recepcion_solicitudes(app):
        with app.app_context():
            result = (RecepcionSolicitudesLevantamientoRepository.
                      desactivate_last_recepcion())
 
            SolicitudesService.aprobar_rechazar_solicitudes_levantamiento()
            return result
        
    
    @staticmethod
    def get_estado(periodo, anho):
        
        periodo = PeriodoRepository.get_periodo_filter_by_nombre(periodo)
        
        if periodo:
            periodo = periodo.id
        
        else:
            return None
        
        estado = RecepcionSolicitudesLevantamientoRepository.get_filter_by_periodo_anho(periodo, anho)
        
        if estado:
            return estado.estado
        else:
            return None
