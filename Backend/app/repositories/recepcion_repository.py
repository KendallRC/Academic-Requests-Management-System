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
        
        if recepcion.estado == False:
            return False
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
        
        recepcion.fecha_inicial = fecha_inicial
        recepcion.fecha_final = fecha_final
        
        try:
            db.session.commit()
            return True
        except:
            db.session.rollback()
            return False


    def cambiar_estado_inclusion_por_periodo_y_anho(periodo, anho):
        
        recepcion = RecepcionSolicitudesInclusion.query.filter_by(anho=anho, periodo=periodo).first()

        if recepcion is None:
            recepcion = RecepcionSolicitudesInclusionRepository.create(None, None, periodo, False, anho)
            
        recepcion.estado = not recepcion.estado
        db.session.commit()

        return recepcion.estado
    
    @staticmethod
    def get_filter_by_periodo_anho(periodo, anho):
        
        return RecepcionSolicitudesInclusion.query.filter_by(periodo=periodo, anho=anho).first()

    
    def get_last_one():
        
        ultimo_anho = (
            db.session.query(db.func.max(RecepcionSolicitudesInclusion.anho))
            .scalar()
        )
        
        # Paso 2: Prioridad de nombres de periodos
        prioridad_nombres = ["Verano", "Semestre II", "Semestre I"]
     
        """prioridad_periodo = db.case(
        (RecepcionSolicitudesInclusion.periodo == 0, 3),
        (RecepcionSolicitudesInclusion.periodo == 1, 1),
        (RecepcionSolicitudesInclusion.periodo == 2, 2),
        else_=0  # en caso de error
        )"""
        
        prioridad_case = db.case(
            {nombre: idx for idx, nombre in enumerate(prioridad_nombres)},
            value=Periodo.nombre,
            else_=len(prioridad_nombres)
        )

        ultima_recepcion = (
            db.session.query(RecepcionSolicitudesInclusion)
            .join(Periodo, RecepcionSolicitudesInclusion.periodo == Periodo.id)
            .filter(RecepcionSolicitudesInclusion.anho == ultimo_anho)
            .order_by(prioridad_case)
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
        except Exception as e:
            print("Error ", e)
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
        if recepcion.estado == False:
            return False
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
    

    def cambiar_estado_levantamiento_por_periodo_y_anho(periodo, anho):
        
        
        recepcion = RecepcionSolicitudesLevantamiento.query.filter_by(anho=anho, periodo=periodo).first()
        
     
        if not recepcion:
            periodo = Periodo.query.filter_by(id=periodo).first()
            if periodo and periodo.nombre == "Semestre I":
                mes_actual = datetime.now().month
                if mes_actual == 12:
                    anho += 1
            recepcion = RecepcionSolicitudesLevantamientoRepository.create(None, None, periodo.id, False, anho)
            
        

        recepcion.estado = not recepcion.estado
        db.session.commit()

        return recepcion.estado
    
    @staticmethod
    def get_filter_by_periodo_anho(periodo, anho):
        
        return RecepcionSolicitudesLevantamiento.query.filter_by(periodo=periodo, anho=anho).first()
    
    @staticmethod
    def get_filter_by_periodo(periodo):
        
        ultimo_anho = (
            db.session.query(db.func.max(RecepcionSolicitudesLevantamiento.anho))
            .scalar()
        )
        
        return RecepcionSolicitudesLevantamiento.query.filter_by(periodo=periodo, anho=ultimo_anho).first()
    
    def get_last_one():
        
        ultimo_anho = (
            db.session.query(db.func.max(RecepcionSolicitudesLevantamiento.anho))
            .scalar()
        )
        
        # Paso 2: Prioridad de nombres de periodos
        prioridad_nombres = ["Verano", "Semestre II", "Semestre I"]
     
        """prioridad_periodo = db.case(
        (RecepcionSolicitudesInclusion.periodo == 0, 3),
        (RecepcionSolicitudesInclusion.periodo == 1, 1),
        (RecepcionSolicitudesInclusion.periodo == 2, 2),
        else_=0  # en caso de error
        )"""
        
        prioridad_case = db.case(
            {nombre: idx for idx, nombre in enumerate(prioridad_nombres)},
            value=Periodo.nombre,
            else_=len(prioridad_nombres)
        )

        ultima_recepcion = (
            db.session.query(RecepcionSolicitudesLevantamiento)
            .join(Periodo, RecepcionSolicitudesLevantamiento.periodo == Periodo.id)
            .filter(RecepcionSolicitudesLevantamiento.anho == ultimo_anho)
            .order_by(prioridad_case)
            .first()
        )
        
        return ultima_recepcion
    

class PeriodoRepository:
    
    @staticmethod
    def get_periodo_filter_by_nombre(nombre):
        return Periodo.query.filter_by(nombre=nombre).first()
    
    @staticmethod
    def get_periodo_filter_by_id(id):
        return Periodo.query.filter_by(id=id).first()