from domain.curso import CursosLevantamiento, Curso, TipoCurso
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
        
        
class TipoCursosRepository:
    
    @staticmethod
    def get_filter_by_tipo(tipo):
        return TipoCurso.query.filter_by(tipo=tipo).first()
        
        
        
class CursoRepository:

    @staticmethod
    def save(codigo, nombre, estado=False):
        curso_existe = Curso.query.filter_by(codigo=codigo).first()
        if not curso_existe:
            curso = Curso(codigo=codigo, nombre=nombre, estado=estado)
            db.session.add(curso)
            db.session.commit()
            return True 
        else:
            return False
        

    def edit(codigo, nombre, estado):
        curso = Curso.query.get(codigo)
        if curso:
            curso.nombre = nombre
            curso.estado = estado
            db.session.commit()
            return curso
        return None
    
    def delete(codigo):
        curso = Curso.query.get(codigo)
        if curso:
            curso.activo = False
            db.session.commit()
            return True
        return False
    

    @staticmethod
    def get_all():
        return Curso.query.filter_by(activo=True).all()

    @staticmethod
    def get_by_codigo(codigo):
        return Curso.query.filter_by(activo=True, codigo=codigo).all()

    @staticmethod
    def get_all_by_estado(estado):
        return Curso.query.filter_by(estado=estado, activo=True).all()
