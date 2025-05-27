from datetime import date, datetime
from domain.recepcion_solicitudes import (RecepcionSolicitudesLevantamiento, 
                                            RecepcionSolicitudesInclusion,
                                            Periodo)
from extensions import db

class RecepcionSolicitudesInclusionRepository:
    
    @staticmethod
    def create(fecha_inicial, fecha_final, 
                                     periodo, estado, anho):
      
        nueva_solicitud = RecepcionSolicitudesInclusion(fecha_inicial=fecha_inicial, 
                           fecha_final=fecha_final, periodo=periodo,
                           estado=estado, anho=anho)
        
        try:
            db.session.add(nueva_solicitud)
            db.session.commit()
            return nueva_solicitud
        except:
            db.session.rollback()
            return None
    
    
    @staticmethod
    def activate_recepcion(anho, periodo):
      
        recepcion = RecepcionSolicitudesInclusion.query.filter_by(anho=anho, periodo=periodo).first()
        recepcion.estado = True

        try:
            db.session.commit()
            return True
        except:
            db.session.rollback()
            return False
        
    @staticmethod
    def desactivate_last_recepcion():
        lastest_one = RecepcionSolicitudesInclusionRepository.get_last_one()
        
        periodo = lastest_one.periodo
        anho = lastest_one.anho
        
        recepcion = RecepcionSolicitudesInclusion.query.filter_by(anho=anho, periodo=periodo).first()
        recepcion.estado = False
        try:
            db.session.commit()
            return True
        except:
            db.session.rollback()
            return False
        
    @staticmethod
    def update(fecha_inicial, fecha_final, periodo, anho):
        
        recepcion = RecepcionSolicitudesInclusion.query.filter_by(anho=anho, periodo=periodo).first()
        
        print("LA VARIABLES ES ", recepcion)
        recepcion.fecha_inicial = fecha_inicial
        recepcion.fecha_final = fecha_final
        
        try:
            db.session.commit()
            return True
        except:
            db.session.rollback()
            return False

    def cambiar_estado_recepcion_inclusion():
        today = date.today()
        anho = today.year
        mes = today.month

        # Definir periodo según mes actual
        periodo = 1 if mes <= 6 else 2

        recepcion = RecepcionSolicitudesInclusion.query.filter_by(anho=anho, periodo=periodo).first()

        if not recepcion:
            return None  # No se encontró el registro

        recepcion.estado = not recepcion.estado
        db.session.commit()

        return recepcion.estado

    def cambiar_estado_inclusion_por_periodo_y_anho(periodo, anho):
        recepcion = RecepcionSolicitudesInclusion.query.filter_by(anho=anho, periodo=periodo).first()

        if not recepcion:
            return None

        recepcion.estado = not recepcion.estado
        db.session.commit()

        return recepcion.estado
    
    @staticmethod
    def get_filter_by_periodo_anho(periodo, anho):
        
        return RecepcionSolicitudesInclusion.query.filter_by(periodo=periodo, anho=anho).first()

    
    def get_last_one():
        
        prioridad_periodo = db.case(
        (RecepcionSolicitudesInclusion.periodo == 0, 3),
        (RecepcionSolicitudesInclusion.periodo == 1, 1),
        (RecepcionSolicitudesInclusion.periodo == 2, 2),
        else_=0  # en caso de error
        )

        # Consulta del periodo más reciente
        ultima_recepcion = (
            RecepcionSolicitudesInclusion.query
            .order_by(db.desc(RecepcionSolicitudesInclusion.anho), db.desc(prioridad_periodo))
            .first()
        )
        
        return ultima_recepcion
    

class RecepcionSolicitudesLevantamientoRepository():
    
    @staticmethod
    def create(fecha_inicial, fecha_final, 
                                     periodo, estado, anho):
        nueva_solicitud = RecepcionSolicitudesLevantamiento(fecha_inicial=fecha_inicial, 
                           fecha_final=fecha_final, periodo=periodo,
                           estado=estado, anho=anho)
        
        try:
            db.session.add(nueva_solicitud)
            db.session.commit()
            return nueva_solicitud
        except:
            db.session.rollback()
            return None
    
    @staticmethod
    def activate_recepcion(anho, periodo):
        
        recepcion = RecepcionSolicitudesLevantamiento.query.filter_by(anho=anho, periodo=periodo).first()
        recepcion.estado = True

        try:
            db.session.commit()
            return True
        except:
            db.session.rollback()
            return False
        
    @staticmethod
    def desactivate_last_recepcion():
        lastest_one = RecepcionSolicitudesLevantamientoRepository.get_last_one()
        
        periodo = lastest_one.periodo
        anho = lastest_one.anho
        
        recepcion = RecepcionSolicitudesLevantamiento.query.filter_by(anho=anho, periodo=periodo).first()
        recepcion.estado = False
        try:
            db.session.commit()
            return True
        except:
            db.session.rollback()
            return False
        
    @staticmethod
    def update(fecha_inicial, fecha_final, periodo, anho):
        
        recepcion = RecepcionSolicitudesLevantamiento.query.filter_by(anho=anho, periodo=periodo).first()
        recepcion.fecha_inicial = fecha_inicial
        recepcion.fecha_final = fecha_final
        
        try:
            db.session.commit()
            return True
        except:
            db.session.rollback()
            return False
    
    
    def cambiar_estado_recepcion_levantamiento():
        today = date.today()
        anho = today.year
        mes = today.month

        # Definir periodo según mes actual
        periodo = 1 if mes <= 6 else 2

        recepcion = RecepcionSolicitudesLevantamiento.query.filter_by(anho=anho, periodo=periodo).first()

        if not recepcion:
            return None  # No se encontró el registro

        recepcion.estado = not recepcion.estado
        db.session.commit()

        return recepcion.estado
    
    
    def cambiar_estado_levantamiento_por_periodo_y_anho(periodo, anho):
        recepcion = RecepcionSolicitudesLevantamiento.query.filter_by(anho=anho, periodo=periodo).first()

        if not recepcion:
            return None

        recepcion.estado = not recepcion.estado
        db.session.commit()

        return recepcion.estado
    
    @staticmethod
    def get_filter_by_periodo_anho(periodo, anho):
        
        return RecepcionSolicitudesLevantamiento.query.filter_by(periodo=periodo, anho=anho).first()
    
    def get_last_one():
        
        prioridad_periodo = db.case(
        (RecepcionSolicitudesLevantamiento.periodo == 0, 3),
        (RecepcionSolicitudesLevantamiento.periodo == 1, 1),
        (RecepcionSolicitudesLevantamiento.periodo == 2, 2),
        else_=0  # en caso de error
        )

        # Consulta del periodo más reciente
        ultima_recepcion = (
            RecepcionSolicitudesLevantamiento.query
            .order_by(db.desc(RecepcionSolicitudesLevantamiento.anho), db.desc(prioridad_periodo))
            .first()
        )
        
        return ultima_recepcion
    

class PeriodoRepository:
    
    @staticmethod
    def get_periodo_filter_by_nombre(nombre):
        return Periodo.query.filter_by(nombre=nombre).first()