from extensions import db

class Notificacion(db.Model):
    __tablename__ = 'notificaciones'

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    usuario = db.Column(db.String(255), db.ForeignKey('usuarios.carne'), nullable=False)
    texto = db.Column(db.String(255), nullable=False)
    fecha = db.Column(db.Date, nullable=False)
    hora = db.Column(db.Time, nullable=False)
    activa = db.Column(db.Boolean, default=False, nullable=False) 