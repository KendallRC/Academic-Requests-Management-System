from domain.horario import Horario
from extensions import db

class HorarioRepository:
    
    @staticmethod
    def create(dia, hora_entrada, hora_salida):
        nuevo = Horario(
            dia=dia,
            hora_entrada=hora_entrada,
            hora_salida=hora_salida
        )
        db.session.add(nuevo)
        db.session.commit()
        return nuevo

    @staticmethod
    def get_horario(dia, hora_entrada, hora_salida):
        return Horario.query.filter_by(dia=dia, hora_entrada=hora_entrada, hora_salida=hora_salida).first()

    @staticmethod
    def get_all():
        return Horario.query.all()
