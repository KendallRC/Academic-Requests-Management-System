from extensions import db
from domain.horario import Horario
from domain.horarios_grupo import HorariosGrupo

class Grupo(db.Model):
    __tablename__ = 'grupos'

    codigo_curso = db.Column(db.String(255), db.ForeignKey('cursos.codigo_curso'), primary_key=True)
    numero = db.Column(db.Integer, primary_key=True)
    cupos = db.Column(db.Integer)
    horarios = db.relationship('Horario', secondary='horarios_grupos',
                               
        foreign_keys=[HorariosGrupo.codigo_curso, HorariosGrupo.numero_grupo],  # Especificar las claves foráneas
        primaryjoin=(codigo_curso == HorariosGrupo.codigo_curso) & (numero == HorariosGrupo.numero_grupo),
        secondaryjoin=db.foreign(HorariosGrupo.id_horario) == Horario.id 
        
    )
    
    
