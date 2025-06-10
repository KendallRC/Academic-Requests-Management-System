class GrupoDTO:
    def __init__(self, grupo):
        self.codigo_curso = grupo.codigo_curso
        self.numero = grupo.numero
        self.cupos = grupo.cupos
        self.activo = grupo.activo
        self.horarios = [
            {
                "dia": h.dia,
                "hora_entrada": h.hora_entrada.strftime("%H:%M"),
                "hora_salida": h.hora_salida.strftime("%H:%M")
            }
            for h in getattr(grupo, "horarios", [])
        ]

    def to_dict(self):
        return {
            "codigo_curso": self.codigo_curso,
            "numero": self.numero,
            "cupos": self.cupos,
            "activo": self.activo,
            "horarios": self.horarios
        }
