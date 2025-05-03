from domain.curso import Curso
from extensions import db

class CursoRepository:

    @staticmethod
    def create(codigo, nombre, estado):
        nuevo = Curso(codigo=codigo, nombre=nombre, estado=estado)
        db.session.add(nuevo)
        db.session.commit()
        return nuevo

    @staticmethod
    def get_all():
        return Curso.query.all()

    @staticmethod
    def get_codigo_curso(codigo_curso):
        return Curso.query.filter_by(codigo=codigo_curso).first()
