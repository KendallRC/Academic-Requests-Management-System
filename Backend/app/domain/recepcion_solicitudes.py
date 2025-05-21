from extensions import db
from datetime import date

class RecepcionSolicitudesLevantamiento(db.Model):
    __tablename__ = 'recepcion_solicitudes_levantamiento'

    periodo = db.Column(db.Integer, db.ForeignKey('periodos.id'), primary_key=True)
    anho = db.Column(db.Integer, primary_key=True)
    fecha_inicial = db.Column(db.Date)
    fecha_final = db.Column(db.Date)
    estado = db.Column(db.Boolean)

class RecepcionSolicitudesInclusion(db.Model):
    __tablename__ = 'recepcion_solicitudes_inclusion'

    periodo = db.Column(db.Integer, db.ForeignKey('periodos.id'), primary_key=True)
    anho = db.Column(db.Integer, primary_key=True)
    fecha_inicial = db.Column(db.Date)
    fecha_final = db.Column(db.Date)
    estado = db.Column(db.Boolean)