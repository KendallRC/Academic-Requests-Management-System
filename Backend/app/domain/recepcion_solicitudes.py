from extensions import db
from datetime import date

class RecepcionSolicitudes(db.Model):
    __tablename__ = 'recepción_solicitudes'  # Si usás UTF-8 y no tenés problemas con nombres con tilde

    semestre = db.Column(db.Integer, primary_key=True)
    anho = db.Column(db.Integer, primary_key=True)  
    fecha_inicial = db.Column(db.Date)
    fecha_final = db.Column(db.Date)
    estado = db.Column(db.Boolean)

    def __repr__(self):
        return f'<RecepcionSolicitudes anho={self.anho} semestre={self.semestre}>'
