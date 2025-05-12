from extensions import db
from domain.horario import Horario

class RegistroCursosEstudiante(db.Model):
    __tablename__ = 'registro_cursos_estudiante'

    estudiante = db.Column(db.String(20), db.ForeignKey('usuarios.carné'), primary_key=True)
    curso = db.Column(db.String(255), db.ForeignKey('cursos.codigo'), primary_key=True)
    nota = db.Column(db.DECIMAL(5, 2))
    estado = db.Column(db.String(10), nullable=False)

class HorariosEstudiante(db.Model):
    __tablename__ = 'horarios_estudiante'

    id_informe = db.Column(db.Integer, db.ForeignKey('informe_matricula_estudiante.id'), primary_key=True)
    id_horario = db.Column(db.Integer, db.ForeignKey('horarios.id'), primary_key=True)


class InformeMatriculaEstudiante(db.Model):
    __tablename__ = 'informe_matricula_estudiante'

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    estudiante = db.Column(db.String(20), db.ForeignKey('usuarios.carné'), nullable=False)
    semestre = db.Column(db.String(10), nullable=False)
    anho = db.Column(db.Integer, nullable=False)
    
    __table_args__ = (db.UniqueConstraint('estudiante', 'semestre', 'anho'),)

    horarios = db.relationship('Horario', secondary='horarios_estudiante',
                               
        foreign_keys=[HorariosEstudiante.id_informe],  # Especificar las claves foráneas
        primaryjoin=(id == HorariosEstudiante.id_informe),
        secondaryjoin=db.foreign(HorariosEstudiante.id_horario) == Horario.id 
        
    )

    



