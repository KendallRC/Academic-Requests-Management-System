from domain.notificaciones import Notificacion
from extensions import db

class NotificacionesRepository:
    
    @staticmethod
    def create(usuario, texto, fecha, hora):
        nueva = Notificacion(
            usuario=usuario,
            texto=texto,
            fecha=fecha,
            hora=hora
        )
        try:
            db.session.add(nueva)
            db.session.commit()
            return nueva
        except:
            db.session.rollback()
            return None
        
        
    @staticmethod
    def delete(usuario, texto, fecha, hora):
        
        solicitud = Notificacion.query.filter_by(usuario=usuario, texto=texto, 
                                                 fecha=fecha, hora=hora).first()
        solicitud.activa = False
        
        try:
            db.session.commit()
            return True
        except:
            db.session.rollback()
            return None
        
    @staticmethod
    def delete_by_carne(carne):
        Notificacion.query.filter_by(carne=carne).delete()
        try:
            db.session.commit()
            return True
        except:
            db.session.rollback()
            return False
        
    
    
    @staticmethod
    def get_filter_by_carne(carne):
        
        return Notificacion.query.filter_by(usuario=carne).first()