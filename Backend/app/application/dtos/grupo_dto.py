class GrupoDTO:
    def __init__(self, grupo):
        self.codigo_curso = grupo.codigo_curso
        self.numero = grupo.numero
        self.cupos = grupo.cupos

    def to_dict(self):
        return {
            'codigo_curso': self.codigo_curso,
            'numero': self.numero,
            'cupos': self.cupos
        }
    
