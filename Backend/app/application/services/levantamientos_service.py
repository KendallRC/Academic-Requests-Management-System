from application.services.extracted_files.get_cursos_registro_notas import get_cursos_notas
from repositories.curso_repository import CursosLevantamientoRepository
from repositories.solicitudes_repository import SolicitudesLevantamientoRepository, EstadoSolicitudesRepository


class LevantamientosService:
    
    def __init__(self, id_solicitud):

        self.registro_estudiante = get_cursos_notas()
        self.id_solicitud = id_solicitud
        
    def aprobar_rechazar_solicitud(self):
        
        solicitud = SolicitudesLevantamientoRepository.get_solicitud_filter_by_id(self.id_solicitud)
        
        curso_matricular = solicitud.curso_matricular
        curso_levantar = solicitud.curso_levantar
            
        if (
            not self.validate_curso_levantable(curso_matricular, curso_levantar) or
            not self.validate_aprobado_nota_50(curso_matricular, curso_levantar) or
            not self.validate_estado_curso(curso_matricular, curso_levantar) ):
            
            
        
            id_estado = EstadoSolicitudesRepository.get_estado_filter_by_nombre('rechazada').id
            SolicitudesLevantamientoRepository.update_estado(self.id_solicitud, id_estado)
            return False
        
        
        id_estado = EstadoSolicitudesRepository.get_estado_filter_by_nombre('aceptada').id
        SolicitudesLevantamientoRepository.update_estado(self.id_solicitud, id_estado)
        
        # La solicitud de levantamiento cumple con todo lo necesario
        return True

        
    def _get_curso(self, codigo_curso):
        
        cursos = self.registro_estudiante['cursos']
        
        for curso in cursos:
            
            if curso[-1] == codigo_curso:
                
                return curso
            
        return False


    def validate_aprobado_nota_50(self, codigo_curso):
        
        curso = self.get_curso(codigo_curso)
        
        if(curso[1] > 50):
            return True
        return False
            
        

    def validate_estado_curso(self, codigo_curso):
        
        curso = self.get_curso(codigo_curso)
        
        estados_curso = {"AC", "RPA", "IN", "RTJ", "RTEP", "RT"}
        
        if(curso[0] not in estados_curso):
            return True
        return False
        
    
    def validate_estudiante(self, carné_estudiante):
        
        carné = self.registro_estudiante['carné']
        
        if(carné == carné_estudiante):
            return True
        
        return False


    def validate_curso_levantable(self, codigo_curso_matricular, codigo_curso_levantar):
        
        # Llamar al repositorio para obtener el tipo del curso
        tipo_curso_levantar = CursosLevantamientoRepository.get_tipo_curso_levantar(codigo_curso_matricular, codigo_curso_levantar)
        
        if(tipo_curso_levantar == "levantable"): # levantable o indispensable
            return True
        
        print("\n\nNO SALE DE ACA \n\n")
        return False