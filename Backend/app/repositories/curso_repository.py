from Backend.app.domain.cursos_levantamiento import CursosLevantamiento
from extensions import db

class CursoRepository:

    @staticmethod
    def create(curso_matricular, curso_levantar, tipo):
        nuevo = CursosLevantamiento(curso_matricular=curso_matricular, curso_levantar=curso_levantar, 
                                    tipo=tipo)
        db.session.add(nuevo)
        db.session.commit()
        return nuevo

    @staticmethod
    def get_all():
        return CursosLevantamiento.query.all()

    @staticmethod
    def get_tipo_curso_levantar(curso_matricular, curso_levantar):
        return CursosLevantamiento.query.filter_by(curso_matricular=curso_matricular, 
                                                   curso_levantar=curso_levantar).first()
