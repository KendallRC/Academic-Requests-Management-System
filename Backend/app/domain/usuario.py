from extensions import db
from domain.rol import Rol

class Usuario(db.Model):
    __tablename__ = 'usuarios'

    carne = db.Column(db.String(20), primary_key=True)
    nombre = db.Column(db.String(255), nullable=False)
    apellido = db.Column(db.String(255), nullable=False)
    email = db.Column(db.String(255), unique=True, nullable=False)
    contrasena = db.Column(db.String(255), nullable=False)
    rol = db.Column(db.Integer, db.ForeignKey('roles.id'), nullable=False)
    activo = db.Column(db.Boolean, nullable=False, default=True)
   
    rol_rel = db.relationship('Rol', backref='usuarios', lazy=True)
    
