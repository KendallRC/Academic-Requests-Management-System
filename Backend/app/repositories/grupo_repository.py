from domain.grupo import Grupo
from extensions import db

class GruposRepository:

    @staticmethod
    def create(codigo, numero, cupos, hora_inicio, hora_salida):
        nuevo = Grupo(codigo=codigo, numero=numero, 
                                    cupos=cupos, hora_inicio=hora_inicio, 
                                    hora_salida=hora_salida)
        db.session.add(nuevo)
        db.session.commit()
        return nuevo

    @staticmethod
    def get_all():
        return Grupo.query.all()
    

    @staticmethod
    def get_grupo(codigo_curso, numero):
        return Grupo.query.filter_by(codigo_curso=codigo_curso, numero=numero).first()
    
    @staticmethod
    def get_horarios_grupo(codigo_curso, numero_grupo):
        grupo = Grupo.query.filter_by(codigo_curso=codigo_curso, numero=numero_grupo).first()
        if grupo:
            return [horario.to_dict() for horario in grupo.horarios]
        return []