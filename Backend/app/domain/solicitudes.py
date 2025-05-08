from extensions import db

class SolicitudesLevantamiento(db.Model):
    __tablename__ = 'solicitudes_levantamiento'
    solicitud = db.Column(db.Integer, db.ForeignKey('solicitudes.id'))
    curso_matricular = db.Column(db.String(255), db.ForeignKey('cursos_levantamiento.curso_matricular'), 
                                 primary_key=True)
    curso_levantar = db.Column(db.String(255), db.ForeignKey('cursos_levantamiento.curso_levantar'), 
                               primary_key=True)
