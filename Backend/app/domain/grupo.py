from extensions import db

class Grupo(db.Model):
    __tablename__ = 'grupos'

    codigo = db.Column(db.String(255), db.ForeignKey('cursos.codigo'), primary_key=True)
    numero = db.Column(db.Integer, primary_key=True)
    cupos = db.Column(db.Integer)
    hora_inico = db.Column(Time)
    hora_salida = db.Column(Time)