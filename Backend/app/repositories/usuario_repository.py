from domain.usuario import Usuario
from extensions import db


# Repositorio para manejar la lógica de acceso a datos de los usuarios

# Funcion para crear un nuevo usuario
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

# Función para obtener un usuario por sus credenciales
def obtener_usuario_por_credenciales(email, contrasena):
    return Usuario.query.filter_by(email=email, contrasena=contrasena).first()

# Función para modificar un usuario existente
def actualizar_usuario(carne, datos_actualizados):
    usuario = Usuario.query.get(carne)
    if not usuario:
        return None

    usuario.nombre = datos_actualizados.get('nombre', usuario.nombre)
    usuario.apellido = datos_actualizados.get('apellido', usuario.apellido)
    usuario.email = datos_actualizados.get('email', usuario.email)
    usuario.rol = datos_actualizados.get('rol', usuario.rol)

    db.session.commit()
    return usuario
    
def eliminar_usuario(carne):
    usuario = Usuario.query.get(carne)
    if not usuario:
        return False

    db.session.delete(usuario)
    db.session.commit()
    return True