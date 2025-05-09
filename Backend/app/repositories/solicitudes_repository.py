from domain.solicitudes import (SolicitudesLevantamiento, EstadoSolicitudes, 
                                            SolicitudesInclusion, Solicitudes)
from extensions import db


class SolicitudesRepository:
   
    @staticmethod
    def save_to_db(tipo, estudiante, estado, anho, semestre, retroalimentacion=None):
        nueva_solicitud = Solicitudes(
            tipo=tipo,
            estudiante=estudiante,
            estado=estado,
            anho=anho,
            semestre=semestre,
            retroalimentacion=retroalimentacion
        )
        db.session.add(nueva_solicitud)
        db.session.commit()
        return nueva_solicitud
    
    @staticmethod
    def get_solicitud_filter_by_id(id_solicitud):
        return Solicitudes.query.filter_by(id=id_solicitud).first()


class SolicitudesLevantamientoRepository:
    
    def save_to_db(solicitud, curso_matricular, curso_levantar):
        nueva_solicitud = SolicitudesLevantamiento(solicitud=solicitud, curso_matricular=curso_matricular, 
                                                   curso_levantar=curso_levantar
                                                   )
        db.session.add(nueva_solicitud)
        db.session.commit()

    @staticmethod
    def get_all():
        return SolicitudesLevantamiento.query.all()

    @staticmethod
    def get_solicitud_filter_by_id(id_solicitud):
        return SolicitudesLevantamiento.query.filter_by(solicitud=id_solicitud).first()
    
    @staticmethod
    def update_estado(id_solicitud, estado):
 
        solicitud = SolicitudesLevantamiento.query.filter_by(solicitud=id_solicitud).first()

        solicitud.estado = estado
        db.session.commit()
        return {"mensaje": "Estado actualizado correctamente."}


class EstadoSolicitudesRepository:
    
    @staticmethod
    def get_all():
        return EstadoSolicitudes.query.all()
    
    @staticmethod
    def get_estado_filter_by_nombre(nombre):
        return EstadoSolicitudes.query.filter_by(nombre=nombre).first()
    

class SolicitudesInclusionRepository:
    
    @staticmethod
    def get_all():
        return SolicitudesInclusion.query.all()
    
    @staticmethod
    def get_solicitud_filter_by_id(id_solicitud):
        return SolicitudesInclusion.query.filter_by(solicitud=id_solicitud).first()
    
    
    