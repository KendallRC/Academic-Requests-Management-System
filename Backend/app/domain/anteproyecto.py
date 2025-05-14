from extensions import db

class Anteproyecto(db.Model):
    __tablename__ = 'anteproyectos'

    carne = db.Column(db.String(20), primary_key=True)
    empresa = db.Column(db.String(255), nullable=False)
    contexto = db.Column(db.String(255), nullable=False)
    estado = db.Column(db.Integer, nullable=False)

