from application.services.extracted_files.get_cursos_registro_notas import get_cursos_notas
from repositories.curso_repository import CursosLevantamientoRepository
from repositories.solicitudes_repository import (SolicitudesLevantamientoRepository, 
                                                EstadoSolicitudesRepository, TipoSolicitudesRepository,
                                                SolicitudesRepository)
from repositories.estudiante_repository import RegistroCursosRepository
from repositories.curso_repository import CursoRepository

class LevantamientosService:
    
    def __init__(self, id_solicitud):

        self.registro_estudiante = ""
        self.id_solicitud = id_solicitud
        
    def aprobar_rechazar_solicitud(self):
        
        solicitud = SolicitudesLevantamientoRepository.get_solicitud_filter_by_id(self.id_solicitud)
        
        if (
            not self._validate_curso_levantable(solicitud) or
            not self._validate_aprobado_nota_50(solicitud) or
            not self._validate_estado_curso(solicitud) ):
            
            id_estado = EstadoSolicitudesRepository.get_estado_filter_by_nombre('Rechazada').id
            SolicitudesLevantamientoRepository.update_estado(self.id_solicitud, id_estado)
            return False
        
        
        id_estado = EstadoSolicitudesRepository.get_estado_filter_by_nombre('Aprobada').id
        resultado = SolicitudesLevantamientoRepository.update_estado(self.id_solicitud, id_estado)

        # La solicitud de levantamiento cumple con todo lo necesario
        return resultado

        
    def _get_curso(self, codigo_curso):
        
        cursos = self.registro_estudiante['cursos']
        
        for curso in cursos:
            
            if curso[-1] == codigo_curso:
                
                return curso
            
        return None


    def _validate_aprobado_nota_50(self, solicitud):
        
        codigo_curso = solicitud.curso_levantar
        
        curso = self._get_curso(codigo_curso)
        
        if(curso is None or curso[1] > 50):
            return True
        return False
            
        

    def _validate_estado_curso(self, solicitud):
        
        codigo_curso = solicitud.curso_levantar
        
        curso = self._get_curso(codigo_curso)
        
        estados_curso = {"AC", "RPA", "IN", "RTJ", "RTEP", "RT"}
        
        if(curso is None or curso[0] not in estados_curso):
            return True
        return False
        
    
    def _validate_curso_levantable(self, solicitud):
    
        if(solicitud.curso_levantamiento.tipo_curso.tipo == "Levantable"): # levantable o indispensable
            return True
        return False
    
    @staticmethod
    def validate_estudiante(file, carne_estudiante):
        
        registro = get_cursos_notas(file)
        carne = registro["carne"]
        cursos = registro["cursos"]
        
        if(carne == carne_estudiante):
            for curso in cursos:
                if CursoRepository.get_by_codigo(curso["codigo"]) is not None:
                    RegistroCursosRepository.save_to_db(carne, curso["codigo"], curso["nota"], 
                                                    curso["estado"])
                
            return True
        
        return False
    
    
    @staticmethod
    def create_solicitud(solicitud, carne, semestre, anho, curso_matricular, curso_levantar, situacion_especial):
        
        print(solicitud, carne, semestre, anho, curso_matricular, curso_levantar, situacion_especial)
        
        id_estado = EstadoSolicitudesRepository.get_estado_filter_by_nombre('Pendiente').id
        
        if solicitud is None:
            
            id_tipo = TipoSolicitudesRepository.get_tipo_filter_by_name("Levantamiento").id
        
            solicitud = SolicitudesRepository.save_to_db(id_tipo, carne, id_estado, anho, semestre, situacion_especial)
            

        levantamiento = SolicitudesLevantamientoRepository.save_to_db(solicitud.id, curso_matricular, 
                                                          curso_levantar, id_estado)
        
        if levantamiento is None:
            return False
        
        return True
        