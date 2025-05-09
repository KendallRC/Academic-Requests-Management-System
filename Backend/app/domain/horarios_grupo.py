from extensions import db

class HorariosGrupo(db.Model):
    __tablename__ = 'horarios_grupos'
    
    codigo_curso = db.Column(db.String(255), db.ForeignKey('grupos.codigo_curso'), primary_key=True)
    numero_grupo = db.Column(db.Integer, db.ForeignKey('grupos.numero'), primary_key=True)
    id_horario = db.Column(db.Integer, db.ForeignKey('horarios.id'), primary_key=True)