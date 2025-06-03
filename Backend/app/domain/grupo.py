from extensions import db
from domain.horario import Horario
from domain.horarios_grupo import HorariosGrupo

class Grupo(db.Model):
    __tablename__ = 'grupos'

    codigo_curso = db.Column(db.String(255), db.ForeignKey('cursos.codigo'), primary_key=True)
    numero = db.Column(db.Integer, primary_key=True)
    cupos = db.Column(db.Integer)
    horarios = db.relationship('Horario', secondary='horarios_grupos',
        foreign_keys=[HorariosGrupo.codigo_curso, HorariosGrupo.numero_grupo],  # Especificar las claves foráneas
        primaryjoin=(codigo_curso == HorariosGrupo.codigo_curso) & (numero == HorariosGrupo.numero_grupo),
        secondaryjoin=db.foreign(HorariosGrupo.id_horario) == Horario.id 
    )
    
    def to_dict(self):
        """Converts the Grupo object to a dictionary."""
        return {
            'codigo_curso': self.codigo_curso,
            'numero': self.numero,
            'cupos': self.cupos,
            'horarios': [horario.to_dict() for horario in self.horarios] if self.horarios else []
            # If Horario model doesn't have to_dict(), serialize manually:
            # 'horarios': [
            #     {
            #         'id': horario.id,
            #         'dia': horario.dia,
            #         'hora_entrada': str(horario.hora_entrada), # Ensure time objects are strings
            #         'hora_salida': str(horario.hora_salida)   # Ensure time objects are strings
            #     } for horario in self.horarios
            # ] if self.horarios else []
        }
