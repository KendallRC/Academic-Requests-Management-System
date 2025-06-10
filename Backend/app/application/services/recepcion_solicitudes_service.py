from repositories.recepcion_repository import (RecepcionSolicitudesInclusionRepository,
                                               RecepcionSolicitudesLevantamientoRepository, 
                                            PeriodoRepository)
from datetime import datetime

from application.services.solicitudes_service import SolicitudesService
from application.services.cursos_service import CursosService
from application.dtos.recepcion_solicitudes_dto import (RecepcionSolicitudesInclusionDTO,
                                                        RecepcionSolicitudesLevantamientoDTO)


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
            
            if result is False:
                return None
                                                        
            SolicitudesService.aprobar_rechazar_solicitudes_inclusion()
            
            CursosService.deshabilitar_cursos()
            
            return result
          
        
    @staticmethod
    def cambiar_estado(periodo):
        
        anho = datetime.now().year
     
        periodo = PeriodoRepository.get_periodo_filter_by_nombre(periodo)
        
        if periodo:
            periodo = periodo.id
            
        else:
            return None

        nuevo_estado = RecepcionSolicitudesInclusionRepository.cambiar_estado_inclusion_por_periodo_y_anho(periodo, anho)

        if nuevo_estado is False:
            SolicitudesService.aprobar_rechazar_solicitudes_inclusion()
            CursosService.deshabilitar_cursos()
        
        return nuevo_estado, anho
    
    
    @staticmethod
    def get_periodo_recepcion(periodo):
        
        periodo = PeriodoRepository.get_periodo_filter_by_nombre(periodo)
        
        if not periodo:
            return None
        
        periodo = periodo.id
        
        anho = datetime.now().year
       
        recepcion = RecepcionSolicitudesInclusionRepository.get_filter_by_periodo_anho(periodo, anho)
        
        if recepcion:
            return RecepcionSolicitudesInclusionDTO(recepcion).to_dict()
        
        return None
    
    
    @staticmethod
    def get_periodo_recepcion_activo():
        periodo_recepcion = RecepcionSolicitudesInclusionRepository.get_last_one()
        if periodo_recepcion.estado:
            periodo = periodo_recepcion.periodo
            periodo = PeriodoRepository.get_periodo_filter_by_id(
                periodo).nombre
            return RecepcionSolicitudesInclusionDTO(periodo_recepcion, periodo).to_dict()
        else:
            return None
        
        
class RecepcionSolicitudesLevantamientoService:
    
    def create_new(fecha_inicial, fecha_final, estado, periodo):
        
        periodo = PeriodoRepository.get_periodo_filter_by_nombre(periodo)
        if periodo is None:
            return None, "El periodo es incorrecto"
        
        anho = fecha_inicial.year
        
        if periodo.nombre == "Semestre I":
        
            if fecha_inicial.month == 12:
                anho += 1
        
        periodo = periodo.id        
        
        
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
            
            if result is False:
                return None
 
            SolicitudesService.aprobar_rechazar_solicitudes_levantamiento()
            return result
        

    @staticmethod
    def cambiar_estado(periodo):
        
        anho = datetime.now().year
        
        periodo = PeriodoRepository.get_periodo_filter_by_nombre(periodo)
        
        if periodo:
            periodo = periodo.id
            
        else:
            return None

        nuevo_estado = RecepcionSolicitudesLevantamientoRepository.cambiar_estado_levantamiento_por_periodo_y_anho(periodo, anho)

        if nuevo_estado is False:
            SolicitudesService.aprobar_rechazar_solicitudes_levantamiento()
        
        return nuevo_estado, anho
    
    
    @staticmethod
    def get_periodo_recepcion(periodo):
        
        periodo = PeriodoRepository.get_periodo_filter_by_nombre(periodo)
       
        if not periodo:
            return None
        
        periodo = periodo.id
      
        recepcion = RecepcionSolicitudesLevantamientoRepository.get_filter_by_periodo(periodo)
        
        if recepcion:
            return RecepcionSolicitudesLevantamientoDTO(recepcion).to_dict()
        
        return None
    
    
    @staticmethod
    def get_periodo_recepcion_activo():
        periodo_recepcion = RecepcionSolicitudesLevantamientoRepository.get_last_one()
        
        if periodo_recepcion.estado:
            periodo = periodo_recepcion.periodo
            periodo = PeriodoRepository.get_periodo_filter_by_id(
                periodo).nombre
            return RecepcionSolicitudesLevantamientoDTO(periodo_recepcion, periodo).to_dict()
        else:
            return None
        
        