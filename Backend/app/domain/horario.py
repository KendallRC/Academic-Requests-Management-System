from extensions import db

class Horario(db.Model):
    __tablename__ = 'horarios'

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    dia = db.Column(db.String(20), nullable=False)
    hora_entrada = db.Column(db.Time, nullable=False)
    hora_salida = db.Column(db.Time, nullable=False)
    
    def to_dict(self):
        return {
            'id': self.id,
            'dia': self.dia,
            'hora_entrada': str(self.hora_entrada),  # Convierte la hora a string
            'hora_salida': str(self.hora_salida)     # Convierte la hora a string
        }
    