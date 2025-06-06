from repositories.notificaciones_repository import NotificacionesRepository
from repositories.solicitudes_repository import SolicitudesRepository, TipoSolicitudesRepository
from repositories.usuario_repository import UserRepository
from application.dtos.notificacion_dto import NotificacionDTO
from datetime import datetime

class NotificacionesService:
    
    @staticmethod
    def send_notificaciones_estudiantes_resultados():
        
        solicitudes = SolicitudesRepository.get_all_order_by_tipo()
        
        for solicitud in solicitudes:
            carne = solicitud.carne_estudiante
            tipo = solicitud.tipo_rel.nombre
            estado = solicitud.estado_rel.nombre
            if tipo == "Levantamiento": 
                if solicitud.levantamientos: # Check if the list is not empty
                    levantamiento = solicitud.levantamientos[0]
                    curso_levantar = (levantamiento.curso_levantar + " " +levantamiento.curso_levantamiento.curso_levantar_data.nombre)
                    texto = "La solicitud de levantamiento, curso " + curso_levantar + ", ha sido " + estado
                    print(texto)
            else:
                if solicitud.inclusiones:
                    inclusion = solicitud.inclusiones[0]
                    curso_matricular = (inclusion.curso + " " + inclusion.curso_rel.nombre)
                    texto = "La solicitud de inclusión, curso " + curso_matricular + ", ha sido " + estado
                    print(texto)

            fecha_hora = datetime.now()  # Fecha y hora actual
            fecha_actual = fecha_hora.date()  # Solo la fecha
            hora_actual = fecha_hora.time()  # Solo la hora
            
            NotificacionesRepository.create(carne, texto, fecha_actual, hora_actual)

            
            
    @staticmethod
    def send_notificacion_asistente_nueva_solicitud(carne, tipo):
     
        if tipo == "Levantamiento": 
            texto = "Nueva solicitud de levantamiento, carné " + carne
            
        else:
            texto = "Nueva solicitud de inclusion, carné " + carne

        fecha_hora = datetime.now()  # Fecha y hora actual
        fecha_actual = fecha_hora.date()  # Solo la fecha
        hora_actual = fecha_hora.time()  # Solo la hora
        
        carne_asistente = UserRepository.get_carne_asistente()
        
        NotificacionesRepository.create(carne_asistente, texto, fecha_actual, hora_actual)
        
        
    @staticmethod
    def existen_nuevas_notificaciones(carne):
        
        if NotificacionesRepository.get_filter_by_carne(carne):
            return True
        return False
    
    @staticmethod
    def get_notificaciones_by_carne(carne):
        notificaciones = NotificacionesRepository.get_filter_by_carne(carne)
        
        notificaciones = [NotificacionDTO(notificacion).to_dict() for notificacion in notificaciones]
        return notificaciones
    
    @staticmethod
    def delete_notificaciones(carne):
        NotificacionesRepository.delete_by_carne(carne)
        
        
    @staticmethod
    def delete_notificacion(carne, id):
        return NotificacionesRepository.delete(carne, id)