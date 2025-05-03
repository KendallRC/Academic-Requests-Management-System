from extensions import db

class Curso(db.Model):
    __tablename__ = 'cursos'
    codigo = db.Column(db.String(20), primary_key=True)
    nombre = db.Column(db.String(255), nullable=False)
    estado = db.Column(db.Integer, nullable=False)

    def to_dict(self):
        return {
            'codigo': self.codigo,
            'nombre': self.nombre,
            'estado': self.estado
        }