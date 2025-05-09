from Backend.app.domain.solicitudes import SolicitudesLevantamiento
from extensions import db

class SolicitudesLevantamientoRepository:
    
    def save_to_db(solicitud, curso_matricular, curso_levantar):
        nueva_solicitud = SolicitudesLevantamiento(curso_matricular=curso_matricular, 
                                                   curso_levantar=curso_levantar, 
                                                   solicitud=solicitud)
        db.session.add(nueva_solicitud)
        db.session.commit()

    @staticmethod
    def get_all():
        return SolicitudesLevantamiento.query.all()

    @staticmethod
    def get_solicitud_filter_by_id(id_solicitud):
        return SolicitudesLevantamiento.query.filter_by(solicitud=id_solicitud).all()
    
   
       