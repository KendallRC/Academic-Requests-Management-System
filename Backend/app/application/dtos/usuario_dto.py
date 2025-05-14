class UsuarioDTO:
    def __init__(self, usuario):
        self.carne = usuario.carne
        self.nombre = usuario.nombre
        self.apellido = usuario.apellido
        self.email = usuario.email
        self.rol = usuario.rol
        self.contrasena = usuario.contrasena
        
    @staticmethod
    def to_dict(self):
        return {
            "carne": self.carne,
            "nombre": self.nombre,
            "apellido": self.apellido,
            "email": self.email,
            "rol": self.rol,
            "contrasena": self.contrasena
        }