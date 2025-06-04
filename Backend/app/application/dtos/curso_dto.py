# app/dto/curso_dto.py
class CursoDTO:
    def __init__(self, curso):
        self.codigo = curso.codigo
        self.nombre = curso.nombre
        self.estado = curso.estado

    def to_dict(self):
        return {
            'codigo': self.codigo,
            'nombre': self.nombre,
            'estado': self.estado
        }


