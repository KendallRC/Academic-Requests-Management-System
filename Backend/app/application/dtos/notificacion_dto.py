class NotificacionDTO:
    def __init__(self, notificacion):
        self.id = notificacion.id
        self.usuario = notificacion.usuario
        self.texto = notificacion.texto
        self.fecha = notificacion.fecha
        self.hora = notificacion.hora
   
    def to_dict(self):
        return {
            "id": self.id,
            "usuario": self.usuario,
            "texto": self.texto,
            "fecha": self.fecha.isoformat() if self.fecha else None,
            "hora": self.hora.strftime("%H:%M:%S") if self.hora else None,
        }
