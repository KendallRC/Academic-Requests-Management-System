from domain.curso import CursosLevantamiento, Curso, TipoCurso
from extensions import db

class CursosLevantamientoRepository:

    @staticmethod
    def create(curso_matricular, curso_levantar, tipo):
        
        existente = CursosLevantamientoRepository.get_tipo_curso_levantar(curso_matricular, curso_levantar)
        
        if existente:
            existente.tipo = tipo
            existente.activo = True
            db.session.commit()
            return existente
        
        nuevo = CursosLevantamiento(curso_matricular=curso_matricular, curso_levantar=curso_levantar, 
                                    tipo=tipo)
        db.session.add(nuevo)
        db.session.commit()
        return nuevo
    
    
    @staticmethod
    def inactivar(curso_matricular, tipo_curso):
        
        curso = CursosLevantamientoRepository.get_tipo_curso_levantar(curso_matricular, tipo_curso)
        
        if curso:
            curso.activo = False
            db.session.commit()
            return True
        
        return False

    @staticmethod
    def get_all():
        return CursosLevantamiento.query.all()

    @staticmethod
    def get_tipo_curso_levantar(curso_matricular, curso_levantar):
        return CursosLevantamiento.query.filter_by(curso_matricular=curso_matricular, 
                                                   curso_levantar=curso_levantar).first()
        
    @staticmethod
    def update(codigo_curso, nuevo_codigo):
        
        cursos = CursosLevantamiento.query.filter_by(curso_matricular=codigo_curso).all()
        
        for curso in cursos:
            curso.curso_matricular = nuevo_codigo
            
        try:
            db.session.commit()
            return True
        except Exception as e:
            db.session.rollback()
            return False
        
        
    @staticmethod
    def get_cursos_levantables_by_curso_matricular(codigo):
        
        tipo = TipoCursosRepository.get_filter_by_tipo("Levantable")

        if not tipo:
            return []
        tipo = tipo.id
        return db.session.query(Curso).join(
                CursosLevantamiento,
                Curso.codigo == CursosLevantamiento.curso_levantar
            ).filter(
                CursosLevantamiento.curso_matricular == codigo,
                Curso.activo == True,
                CursosLevantamiento.activo == True,
                CursosLevantamiento.tipo == tipo
            ).all()
            
    @staticmethod
    def get_cursos_indispensables_by_curso_matricular(codigo):
   
        tipo = TipoCursosRepository.get_filter_by_tipo("Indispensable")
        if not tipo:
            return []
        tipo = tipo.id
        return db.session.query(Curso).join(
                CursosLevantamiento,
                Curso.codigo == CursosLevantamiento.curso_levantar
            ).filter(
                CursosLevantamiento.curso_matricular == codigo,
                Curso.activo == True,
                CursosLevantamiento.activo == True,
                CursosLevantamiento.tipo == tipo
            ).all()
            
            
            
    
            
        
        
        
        
        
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
            curso_existe.activo = True
            db.session.commit()
            return True
        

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
    
    
    def update(codigo, nombre, estado):
        
        curso = Curso.query.get(codigo)
       
        curso.nombre = nombre
        estado = bool(estado)
        curso.estado = estado
       
        try:
            db.session.commit()
            return True
        except Exception as e:
            print(e)
            db.session.rollback()
            return False
        

    @staticmethod
    def get_all():
        return Curso.query.filter_by(activo=True).all()

    @staticmethod
    def get_by_codigo(codigo):
        return Curso.query.filter_by(activo=True, codigo=codigo).first()


    @staticmethod
    def get_all_by_estado(estado):
        return Curso.query.filter_by(estado=estado, activo=True).all()

