from extensions import db

class Usuario(db.Model):
    __tablename__ = 'usuarios'

    carné = db.Column(db.String(20), primary_key=True)
    nombre = db.Column(db.String(255), nullable=False)
    apellido = db.Column(db.String(255), nullable=False)
    email = db.Column(db.String(255), unique=True, nullable=False)
    contrasena = db.Column(db.String(255), nullable=False)
    rol = db.Column(db.Integer,default=2, nullable=False)

    def to_dict(self):
        return {
            'carne': self.carne,
            'nombre': self.nombre,
            'apellido': self.apellido,
            'email': self.email,
            'rol': self.rol
        }