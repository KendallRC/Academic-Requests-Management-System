from application.services.extracted_files.get_cursos_registro_notas import get_cursos_notas
from repositories.curso_repository import CursosLevantamientoRepository
from repositories.solicitudes_repository import (SolicitudesLevantamientoRepository, 
                                                EstadoSolicitudesRepository, TipoSolicitudesRepository,
                                                SolicitudesRepository)
from repositories.estudiante_repository import RegistroCursosRepository
from repositories.curso_repository import CursoRepository
from repositories.anteproyectos_repository import AnteproyectosRepository

class LevantamientosService:
 
    def aprobar_rechazar_solicitud(self, id_solicitud):
        
        solicitud = SolicitudesLevantamientoRepository.get_solicitud_filter_by_id(id_solicitud)
        
        carne = solicitud.solicitud_data.carne_estudiante
        
        if solicitud.curso_levantamiento.curso_levantar_data.nombre == "Anteproyecto":
            
            anteproyecto = AnteproyectosRepository.get_filter_by_estudiante(carne)
            
            if anteproyecto is not None:
                
                estado_anteproyecto = anteproyecto.estado_anteproyecto.descripcion
               
                if estado_anteproyecto == "Reprobado":
                    return False
        
        if (not self._validate_curso_levantable(solicitud)):
            self._save_solicitud("Rechazada", solicitud, "El curso no se puede levantar, es indispensable")
            return False
            
        if (not self._validate_aprobado_nota_50(solicitud)):
            self._save_solicitud("Rechazada", solicitud, "La nota del estudiante en el curso a levantar " +
                                 "no es mayor a 50")
            return False
        
        estado_curso = not self._validate_estado_curso(solicitud)
        
        if(estado_curso):
            estado = self._save_solicitud("Rechazada", solicitud, "El curso se encuentra en estado " +
                                         estado_curso)
            return False
           
        
        self._save_solicitud("Aprobada", solicitud,  "Solicitud aprobada con exito")

        # La solicitud de levantamiento cumple con todo lo necesario
        return True


    def _save_solicitud(self, estado, solicitud, retroalimentacion):
        
        id_solicitud = solicitud.solicitud
        
        id_estado = EstadoSolicitudesRepository.get_estado_filter_by_nombre(estado).id
        SolicitudesLevantamientoRepository.update_estado(id_solicitud, id_estado)
        
        if estado == 'Rechazada':
            SolicitudesRepository.update_estado(id_solicitud, id_estado, retroalimentacion)
            
        elif solicitud.solicitud_data.tipo_rel.nombre == "Levantamiento":
            SolicitudesRepository.update_estado(id_solicitud, id_estado, retroalimentacion)
        
    def _get_curso(self, codigo_curso, carne):
       
        curso = RegistroCursosRepository.get_by_estudiante_and_curso(carne, codigo_curso)
        
        return curso

    def _validate_aprobado_nota_50(self, solicitud):
        
        codigo_curso = solicitud.curso_levantar
        carne = solicitud.solicitud_data.carne_estudiante
        
        curso = self._get_curso(codigo_curso, carne)
        
        if(curso is None or curso[1] > 50):
            return True
        return False
            

    def _validate_estado_curso(self, solicitud):
        
        codigo_curso = solicitud.curso_levantar
        
        carne = solicitud.solicitud_data.carne_estudiante
        
        curso = self._get_curso(codigo_curso, carne)
        
        estados_curso = {"AC", "RPA", "IN", "RTJ", "RTEP", "RT"}
        
        if(curso is None or curso[0] not in estados_curso):
            return True
        return curso[0]
        
    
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
        