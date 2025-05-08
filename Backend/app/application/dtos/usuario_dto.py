class UsuarioDTO:
    def __init__(self, carne: str, nombre: str, apellido: str, email: str, rol: str, contrasena: str):
        
        self.carne = carne
        self.nombre = nombre
        self.apellido = apellido
        self.email = email
        self.rol = rol
        self.contrasena = contrasena

    def to_dict(self):
        return {
            "carne": self.carne,
            "nombre": self.nombre,
            "apellido": self.apellido,
            "email": self.email,
            "rol": self.rol,
            "contrasena": self.contrasena
        }