from Backend.app.domain.solicitudes import SolicitudesLevantamiento
from extensions import db

class SolicitudesLevantamientoRepository:

    @staticmethod
    def create(curso_matricular, curso_levantar, solicitud):
        nuevo = SolicitudesLevantamiento(curso_matricular=curso_matricular, curso_levantar=curso_levantar, 
                                    solicitud=solicitud)
        db.session.add(nuevo)
        db.session.commit()
        return nuevo

    @staticmethod
    def get_all():
        return SolicitudesLevantamiento.query.all()

    @staticmethod
    def get_solicitud_id(id_solicitud):
        return SolicitudesLevantamiento.query.filter_by(solicitud=id_solicitud).first()