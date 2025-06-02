class AnteproyectoDTO:
    def __init__(self, anteproyecto):
        self.carne = anteproyecto.carne
        self.empresa = anteproyecto.empresa
        self.contexto = anteproyecto.contexto
        self.estado = anteproyecto.estado_anteproyecto.descripcion
        self.nombre = anteproyecto.estudiante.nombre
        self.apellido = anteproyecto.estudiante.apellido

    def to_dict(self):
        return {
            "carne": self.carne,
            "empresa": self.empresa,
            "contexto": self.contexto,
            "estado": self.estado,
            "nombre": self.nombre,
            "apellido": self.apellido
        }