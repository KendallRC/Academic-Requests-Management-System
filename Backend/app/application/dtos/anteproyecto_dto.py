class AnteproyectoDTO:
    def __init__(self, anteproyecto):
        self.carne = anteproyecto.carne
        self.empresa = anteproyecto.empresa
        self.contexto = anteproyecto.contexto
        self.estado = anteproyecto.estado

    @staticmethod
    def to_dict(self):
        return {
            "carne": self.carne,
            "empresa": self.empresa,
            "contexto": self.contexto,
            "estado": self.estado
        }