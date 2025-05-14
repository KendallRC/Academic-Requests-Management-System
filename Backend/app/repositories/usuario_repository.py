from domain.usuario import Usuario
from extensions import db
from application.dtos.usuario_dto import UsuarioDTO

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
    db.session.add(UsuarioDTO.to_dict(nuevo))
    db.session.commit()
    return nuevo

def usuarios_desde_excel(lista_datos):
    # Procesa una lista de diccionarios y crea usuarios en la base de datos.
    usuarios_creados = []
    usuarios_omitidos = []  # Lista para registrar los usuarios omitidos

    for data in lista_datos:
        usuario_existente = Usuario.query.filter_by(carne=data['carne']).first()
        if usuario_existente:
            # Si el carne ya existe, omitir este usuario
            usuarios_omitidos.append({
                'carne': data['carne'],
                'nombre': data['nombre'],
                'razon': 'Carne ya existe en la base de datos'
            })
            continue

        nuevo = Usuario(
            nombre=data['nombre'],
            apellido=data['apellido'],
            email=data['correo'],
            contrasena=data['contrasena'],  # Aquí puedes cifrar si quieres
            rol=data['rol'],
            carne=data['carne']
        )
        db.session.add(nuevo)
        usuarios_creados.append(UsuarioDTO.to_dict(nuevo))  # Agregar el usuario creado a la lista
    
    print(f"Usuarios omitidos: {len(usuarios_omitidos)}")
    db.session.commit()  # Confirmar todos los cambios en la base de datos de una sola vez
    return usuarios_creados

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