from extensions import db

class CursosLevantamiento(db.Model):
    __tablename__ = 'cursos_levantamiento'
    curso_matricular = db.Column(db.String(255), db.ForeignKey('cursos.codigo'), primary_key=True)
    curso_levantar = db.Column(db.String(255), db.ForeignKey('cursos.codigo'), primary_key=True)
    tipo = db.Column(db.Integer, nullable=False)

