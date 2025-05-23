from extensions import db

class Anteproyecto(db.Model):
    __tablename__ = 'anteproyectos'

    carne = db.Column(db.String(20), db.ForeignKey('usuarios.carne'), primary_key=True)
    empresa = db.Column(db.String(255), nullable=False)
    contexto = db.Column(db.String(255), nullable=False)
    estado = db.Column(db.Integer, db.ForeignKey('estado_anteproyectos.id'), nullable=False)

    estado_anteproyecto = db.relationship('EstadoAnteproyecto', backref='anteproyectos')
    estudiante = db.relationship('Usuario', backref='anteproyectos', uselist=False)



class EstadoAnteproyecto(db.Model):
    __tablename__ = 'estado_anteproyectos'

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    descripcion = db.Column(db.String(255))