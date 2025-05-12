class HorarioDTO:
    def __init__(self, horario):
        self.id = horario.id
        self.dia = horario.dia
        self.hora_entrada = str(horario.hora_entrada)
        self.hora_salida = str(horario.hora_salida)

    def to_dict(self):
        return {
            "id": self.id,
            "dia": self.dia,
            "hora_entrada": self.hora_entrada,
            "hora_salida": self.hora_salida
        }
