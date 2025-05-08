from domain.usuario import Usuario
from extensions import db

def crear_usuario(data):
    nuevo = Usuario(
        nombre=data['nombre'],
        apellido=data['apellido'],
        email=data['email'],
        contrasena=data['contrasena'],  # Aquí puedes cifrar si quieres
        rol=data['rol'],
        carne=data['carne']
    )
    db.session.add(nuevo)
    db.session.commit()
    return nuevo
