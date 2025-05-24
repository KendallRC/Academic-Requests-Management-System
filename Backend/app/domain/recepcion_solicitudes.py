from extensions import db
from datetime import date

class Periodo(db.Model):
    __tablename__ = 'periodos'

    id = db.Column(db.Integer, primary_key=True)  # 0 = Verano, 1 = I Semestre, 2 = II Semestre
    nombre = db.Column(db.String(50), nullable=False)

class RecepcionSolicitudesLevantamiento(db.Model):
    __tablename__ = 'recepcion_solicitudes_levantamiento'

    periodo = db.Column(db.Integer, db.ForeignKey('periodos.id'), primary_key=True)
    anho = db.Column(db.Integer, primary_key=True)
    fecha_inicial = db.Column(db.DateTime)
    fecha_final = db.Column(db.DateTime)
    estado = db.Column(db.Boolean)

class RecepcionSolicitudesInclusion(db.Model):
    __tablename__ = 'recepcion_solicitudes_inclusion'

    periodo = db.Column(db.Integer, db.ForeignKey('periodos.id'), primary_key=True)
    anho = db.Column(db.Integer, primary_key=True)
    fecha_inicial = db.Column(db.DateTime)
    fecha_final = db.Column(db.DateTime)
    estado = db.Column(db.Boolean)