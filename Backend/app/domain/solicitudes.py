from extensions import db
from sqlalchemy import ForeignKeyConstraint
from domain.curso import CursosLevantamiento
from domain.grupo import Grupo
from domain.recepcion_solicitudes import Periodo


class Solicitudes(db.Model):
    __tablename__ = 'solicitudes'

    id = db.Column(db.Integer, primary_key=True)
    tipo = db.Column(db.Integer, db.ForeignKey('tipo_solicitudes.id'))
    carne_estudiante = db.Column(db.String(20), db.ForeignKey('usuarios.carne'))
    estado = db.Column(db.Integer, db.ForeignKey('estado_solicitudes.id'))
    anho = db.Column(db.Integer)
    periodo = db.Column(db.Integer, db.ForeignKey('periodos.id'))
    retroalimentacion = db.Column(db.String(500))
    situacion_especial = db.Column(db.String(500))
    estudiante = db.relationship('Usuario', backref='solicitudes')
    estado_rel = db.relationship('EstadoSolicitudes', backref='solicitudes')
    tipo_rel = db.relationship('TipoSolicitudes', backref='solicitudes')
    periodo_rel = db.relationship('Periodo', backref='solicitudes')

class SolicitudesLevantamiento(db.Model):
    __tablename__ = 'solicitudes_levantamiento'
    solicitud = db.Column(db.Integer, db.ForeignKey('solicitudes.id'), primary_key = True)
    estado = db.Column(db.Integer, db.ForeignKey('estado_solicitudes.id'))
    curso_matricular = db.Column(db.String(255), db.ForeignKey('cursos_levantamiento.curso_matricular'))
    curso_levantar = db.Column(db.String(255), db.ForeignKey('cursos_levantamiento.curso_levantar'))
    
    curso_levantamiento = db.relationship(
    'CursosLevantamiento',
    primaryjoin=db.and_(
        curso_matricular == CursosLevantamiento.curso_matricular,
        curso_levantar == CursosLevantamiento.curso_levantar
    ),
    uselist=False
    )
    
    # Relación hacia solicitudes
    solicitud_data = db.relationship('Solicitudes', backref='levantamientos')
    
    estado = db.Column(db.Integer, db.ForeignKey('estado_solicitudes.id'))
    
    
    
class SolicitudesInclusion(db.Model):
    __tablename__ = 'solicitudes_inclusion'
    solicitud = db.Column(db.Integer, db.ForeignKey('solicitudes.id'), primary_key=True)
    curso = db.Column(db.String(255), db.ForeignKey('cursos.codigo'), 
                                 primary_key=True)
    numero_grupo = db.Column(db.Integer)
    levantamiento = db.Column(db.Boolean)
    
    curso_rel = db.relationship('Curso', lazy=True)
    # Relación hacia solicitudes
    solicitud_data = db.relationship('Solicitudes', backref='inclusiones')
    
    # Relación hacia grupo
    grupo = db.relationship(
        'Grupo',
        primaryjoin='and_(SolicitudesInclusion.curso == Grupo.codigo_curso, '
                    'SolicitudesInclusion.numero_grupo == Grupo.numero)',
        backref=db.backref('inclusiones', overlaps="curso_rel"),
        overlaps="curso_rel"
    )

    
    __table_args__ = (
        ForeignKeyConstraint(
            ['curso', 'numero_grupo'],
            ['grupos.codigo_curso', 'grupos.numero']
        ),
    )
    
    
    
class EstadoSolicitudes(db.Model):
    __tablename__ = 'estado_solicitudes'
    id = db.Column(db.Integer, primary_key=True)
    nombre = db.Column(db.String(255))
    
    
class TipoSolicitudes(db.Model):
    __tablename__ = 'tipo_solicitudes'
    id = db.Column(db.Integer, primary_key=True)
    nombre = db.Column(db.String(255))
  