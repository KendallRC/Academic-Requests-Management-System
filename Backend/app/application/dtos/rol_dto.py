class RolDTO:
    def __init__(self, rol):
        self.id = rol.id
        self.descripcion = rol.descripcion

    def to_dict(self):
        return {
            "id": self.id,
            "descripcion": self.descripcion
        }