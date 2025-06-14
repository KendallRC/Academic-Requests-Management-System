from domain.usuario import Usuario
from domain.rol import Rol
from extensions import db
from application.dtos.usuario_dto import UsuarioDTO
from werkzeug.security import generate_password_hash, check_password_hash
# Repositorio para manejar la lógica de acceso a datos de los usuarios

class UserRepository:
    # Funcion para crear un nuevo usuario
    @staticmethod
    def crear_usuario(data):
        
        usuario_existente = Usuario.query.filter_by(carne=data['carne']).first()
        
        if usuario_existente:
            usuario_existente.activo = True
            db.session.commit()
            return True, usuario_existente
        
        nuevo = Usuario(
            nombre=data['nombre'],
            apellido=data['apellido'],
            email=data['email'],
            rol=data["rol"],
            carne=data['carne']
        )
        
        nuevo.set_password(data['password'])
        
        try:
            db.session.add(nuevo)
            db.session.commit()
            return True, nuevo
        except Exception as e:
            print(e)
            db.session.rollback()
            return False, "El usuario ya existe"

    @staticmethod
    @staticmethod
    def usuarios_desde_excel(lista_datos):
        usuarios_creados = []
        usuarios_omitidos = []

        try:
            for data in lista_datos:
              
                usuario_existente = Usuario.query.filter(
                    (Usuario.carne == data['carne']) | (Usuario.email == data['correo'])
                ).first()
                
                if usuario_existente:
                    usuario_existente.activo = not usuario_existente.activo
                  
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
                    rol=data['rol'],
                    carne=data['carne']
                )

               
                nuevo.set_password(data['password'])
             

                db.session.add(nuevo)
                usuarios_creados.append(UsuarioDTO.to_dict(nuevo))

            db.session.commit()
        except Exception as e:
            import traceback
         
            traceback.print_exc()  # Esto imprime el stack completo
        finally:
            print(f"Usuarios omitidos: {len(usuarios_omitidos)}")
            return usuarios_creados

    # Función para obtener un usuario por sus credenciales
    @staticmethod
    def obtener_usuario_por_credenciales(email, contrasena):
        usuario = Usuario.query.filter_by(email=email).first()
        if usuario and check_password_hash(usuario.contrasena, contrasena):
            return usuario
        return None

    # Función para obtener todos los usuarios
    @staticmethod
    def obtener_usuarios():
        return Usuario.query.filter_by(activo=True).all()

    # Función para modificar un usuario existente
    @staticmethod
    def get_user_by_carne(carne):
        """
        Retrieves a user by their carne.
        """
        return Usuario.query.filter_by(carne=carne, activo=True).first()

    @staticmethod
    def get_user_by_email(email):
        """
        Retrieves a user by their email.
        """
        return Usuario.query.filter_by(email=email, activo=True).first()


    @staticmethod
    def actualizar_usuario(carne, datos_actualizados):
        usuario = Usuario.query.filter_by(carne=carne, activo=True).first()
        if not usuario:
            return None

        usuario.nombre = datos_actualizados.get('nombre', usuario.nombre)
        usuario.apellido = datos_actualizados.get('apellido', usuario.apellido)
        usuario.email = datos_actualizados.get('email', usuario.email)
        usuario.rol = datos_actualizados.get('rol', usuario.rol)

        db.session.commit()
        return usuario
        

    @staticmethod
    def eliminar_usuario(carne):
        usuario = Usuario.query.filter_by(carne=carne, activo=True).first()
        if not usuario:
            return False

        try:
            usuario.activo = False
            db.session.commit()
            return True
        except:
            db.session.rollback()
            return False
      
    @staticmethod
    def get_user_filter_by_email(email):
        user = Usuario.query.filter_by(email=email, activo=True).first()
        return user
    
    @staticmethod
    def get_carne_asistente():
        
        rol = RolRepository.get_filter_by_name("Asistente")
        usuario = Usuario.query.filter_by(rol=rol.id if rol else None, activo=True).first()
        return usuario.carne if usuario else None
    
    @staticmethod
    def set_password(email, password):
        
        user = UserRepository.get_user_filter_by_email(email=email)
        if user:
            user.set_password(password)
            db.session.commit()
            return True
        return False
    
    
    def update_nombre_apellido_password(carne, nombre, apellido, password):
        
        usuario = UserRepository.get_user_by_carne(carne)

        if usuario:
            usuario.nombre = nombre
            usuario.apellido = apellido
            usuario.set_password(password)
            
            db.session.commit()
            
            return True
        
        return False
        
        
    
            
    
class RolRepository:
    
    @staticmethod
    def get_filter_by_name(descripcion):
        return Rol.query.filter_by(descripcion=descripcion).first()
    
    
    @staticmethod
    def get_all():
        return Rol.query.all()