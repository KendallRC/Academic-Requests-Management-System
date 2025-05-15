from domain.curso import CursosLevantamiento, Curso
from extensions import db

class CursosLevantamientoRepository:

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
        
        
class CursoRepository:

    @staticmethod
    def save(codigo, nombre, estado=True):
        curso = Curso(codigo=codigo, nombre=nombre, estado=estado)
        db.session.add(curso)
        db.session.commit()

    @staticmethod
    def get_all():
        return Curso.query.all()

    @staticmethod
    def get_by_codigo(codigo):
        return Curso.query.get(codigo)