from extensions import db

class Curso(db.Model):
    __tablename__ = 'cursos'
    
    codigo = db.Column(db.String(255), primary_key=True)
    nombre = db.Column(db.String(255), nullable=False)
    estado = db.Column(db.Boolean, nullable=False)
    activo = db.Column(db.Boolean, nullable=False, default=True)


class CursosLevantamiento(db.Model):
    __tablename__ = 'cursos_levantamiento'
    curso_matricular = db.Column(db.String(255), db.ForeignKey('cursos.codigo'), primary_key=True)
    curso_levantar = db.Column(db.String(255), db.ForeignKey('cursos.codigo'), primary_key=True)
    tipo = db.Column(db.Integer, db.ForeignKey('tipo_cursos.id'))
    activo = db.Column(db.Boolean, nullable=False, default=True)

    tipo_curso = db.relationship('TipoCurso')
    curso_matricular_data = db.relationship('Curso', foreign_keys=[curso_matricular])
    curso_levantar_data = db.relationship('Curso', foreign_keys=[curso_levantar])


class TipoCurso(db.Model):
    __tablename__ = 'tipo_cursos'

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    tipo = db.Column(db.String(255))