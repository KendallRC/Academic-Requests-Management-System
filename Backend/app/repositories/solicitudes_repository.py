from domain.solicitudes import (SolicitudesLevantamiento, EstadoSolicitudes, 
                                            SolicitudesInclusion, Solicitudes, TipoSolicitudes)
from extensions import db
from sqlalchemy.orm import joinedload

class SolicitudesRepository:
   
    @staticmethod
    def save_to_db(tipo, carne_estudiante, estado, anho, semestre, retroalimentacion=None):
        nueva_solicitud = Solicitudes(
            tipo=tipo,
            carne_estudiante=carne_estudiante,
            estado=estado,
            anho=anho,
            semestre=semestre,
            retroalimentacion=retroalimentacion
        )
        
        try:
            db.session.add(nueva_solicitud)
            db.session.commit()
            return nueva_solicitud
        except:
            db.session.rollback()
            return None
    
    @staticmethod
    def update_estado(id_solicitud, nuevo_estado):
      
        solicitud = Solicitudes.query.get(id_solicitud)
        if solicitud:
            solicitud.estado = nuevo_estado
            db.session.commit()
            return True
        return False  # No se encontró la solicitud
        
    @staticmethod
    def get_solicitud_filter_by_id(id_solicitud):
        return Solicitudes.query.filter_by(id=id_solicitud).first()
    
    @staticmethod
    def obtener_solicitudes_por_estudiante(carne_estudiante):
        return (
            db.session.query(Solicitudes)
            .options(joinedload(Solicitudes.estado_rel))
            .filter(Solicitudes.estudiante == carne_estudiante)
            .all()
        )

    @staticmethod
    def obtener_todas_solicitudes():
        return Solicitudes.query.all()


class SolicitudesLevantamientoRepository:
    
    def save_to_db(solicitud, curso_matricular, curso_levantar, estado):
        nueva_solicitud = SolicitudesLevantamiento(solicitud=solicitud, curso_matricular=curso_matricular, 
                                                   curso_levantar=curso_levantar, estado=estado
                                                   )
        try:
            db.session.add(nueva_solicitud)
            db.session.commit()
            return nueva_solicitud
        except:
            db.session.rollback()
            return None

    @staticmethod
    def get_all():
        return SolicitudesLevantamiento.query.all()

    @staticmethod
    def get_solicitud_filter_by_id(id_solicitud):
        return SolicitudesLevantamiento.query.filter_by(solicitud=id_solicitud).first()
    
    @staticmethod
    def update_estado(id_solicitud, estado):
       
        try:
            solicitud = SolicitudesLevantamiento.query.filter_by(solicitud=id_solicitud).first()
            solicitud.estado = estado
            print(solicitud.solicitud, solicitud.curso_matricular, solicitud.curso_levantar, 
                  solicitud.estado)
            db.session.commit()
            return True
        except Exception as e:
            db.session.rollback()
            print(f"Error al actualizar el estado: {e}")
            return False
       
       
class SolicitudesInclusionRepository:
    
    @staticmethod
    def save_to_db(solicitud, curso, numero_grupo, levantamiento=False):
        
        nueva_solicitud = SolicitudesInclusion(
            solicitud=solicitud,
            curso=curso,
            numero_grupo=numero_grupo,
            levantamiento=levantamiento
            )
        try:
            db.session.add(nueva_solicitud)
            db.session.commit()
            return nueva_solicitud
        except:
            db.session.rollback()
            return None
    
    @staticmethod
    def get_all():
        return SolicitudesInclusion.query.all()
    
    @staticmethod
    def get_solicitud_filter_by_id(id_solicitud):
        return SolicitudesInclusion.query.filter_by(solicitud=id_solicitud).first()
    
    
    
class TipoSolicitudesRepository():
    
    @staticmethod
    def get_tipo_filter_by_name(nombre):
        return TipoSolicitudes.query.filter_by(nombre=nombre).first()


class EstadoSolicitudesRepository:
    
    @staticmethod
    def get_all():
        return EstadoSolicitudes.query.all()
    
    @staticmethod
    def get_estado_filter_by_nombre(nombre):
        return EstadoSolicitudes.query.filter_by(nombre=nombre).first()
    