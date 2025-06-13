from application.services.extracted_files.get_cursos_registro_notas import get_cursos_notas
from repositories.curso_repository import CursosLevantamientoRepository
from repositories.solicitudes_repository import (SolicitudesLevantamientoRepository, 
                                                EstadoSolicitudesRepository, TipoSolicitudesRepository,
                                                SolicitudesRepository)
from repositories.estudiante_repository import RegistroCursosRepository
from repositories.curso_repository import CursoRepository
from repositories.anteproyectos_repository import AnteproyectosRepository
from repositories.recepcion_repository import RecepcionSolicitudesLevantamientoRepository, PeriodoRepository
from application.services.notificaciones_service import NotificacionesService
import re
class LevantamientosService:
 
    @staticmethod
    def aprobar_rechazar_solicitud(id_solicitud):
        
        solicitud = SolicitudesRepository.get_solicitud_filter_by_id(id_solicitud)
        
        carne = solicitud.carne_estudiante
        
        resultado_solicitud = {"result": "Pendiente", "retroalimentacion": ""}
        
        solicitud_levantamiento = solicitud.levantamientos[0]
        
        if (not LevantamientosService._validate_curso_levantable(solicitud_levantamiento)):
            resultado_solicitud["result"] = "Rechazada"
            resultado_solicitud["retroalimentacion"] += "El curso no se puede levantar, es indispensable.\n"
            
        if (not LevantamientosService._validate_aprobado_nota_50(solicitud_levantamiento)):
            resultado_solicitud["result"] = "Rechazada"
            resultado_solicitud["retroalimentacion"] += "La nota del estudiante en el curso a levantar no es mayor a 50.\n"
        
        response, estado_curso = LevantamientosService._validate_estado_curso(solicitud_levantamiento)
        
        if(response is False):
            resultado_solicitud["result"] = "Rechazada"
            resultado_solicitud["retroalimentacion"] += ("El curso se encuentra en estado " + 
                estado_curso + ".\n")
        
        
        if resultado_solicitud["result"] == "Rechazada":
            solicitud = LevantamientosService._save_solicitud("Rechazada", solicitud,  
                                             resultado_solicitud["retroalimentacion"])
            if solicitud is False:
                return False, "Error al guardar la solicitud"
            return False, resultado_solicitud["retroalimentacion"]

    
        solicitud = LevantamientosService._save_solicitud("Aprobada", solicitud,  "Solicitud aprobada con exito")
        
        if solicitud is False:
            return False, "Error al guardar la solicitud"

        # La solicitud de levantamiento cumple con todo lo necesario
        return True, "Solicitud de levantamiento aprobada con exito"

    # Funcion que aprueba las solicitudes de levantamiento que son aceptadas manualmente por la asistente
    @staticmethod
    def aprobar_solicitud(id):
        
        solicitud = SolicitudesRepository.get_solicitud_filter_by_id(id)

        result = LevantamientosService._save_solicitud("Aprobada", solicitud, "Solicitud Aprobada")
        
        if result is False:
            return False, "No se pudo aprobar la solicitud"
      
        return True, "Solicitud aceptada"
    
    # Funcion que aprueba las solicitudes de levantamiento que son aceptadas manualmente por la asistente
    @staticmethod
    def rechazar_solicitud(id, retroalimentacion):
        
        solicitud = SolicitudesRepository.get_solicitud_filter_by_id(id)
        
        result = LevantamientosService._save_solicitud("Rechazada", solicitud, retroalimentacion + "\n")
        
        if result is False:
            return False, "No se pudo rechazar la solicitud"
      
        return True, "Solicitud rechazada"

    @staticmethod
    def _save_solicitud(estado, solicitud, retroalimentacion):
        
        id_solicitud = solicitud.id
        
        id_estado = EstadoSolicitudesRepository.get_estado_filter_by_nombre(estado).id
        result = SolicitudesLevantamientoRepository.update_estado(id_solicitud, id_estado)
        
        if result is False:
            return False
        
        if estado == 'Rechazada':
            # Se rechaza tambien en la tabla solicitudes
            result = SolicitudesRepository.update_estado(id_solicitud, id_estado, retroalimentacion)
            return result
        
        
        # Si se aprueba y la solicitud es de levantamiento, tambien se aprueba en solicitudes
        # Si es de inclusion pero lleva levantamiento, no la acepta porque falta la inclusion
        elif solicitud.tipo_rel.nombre == "Levantamiento":
            result = SolicitudesRepository.update_estado(id_solicitud, id_estado, retroalimentacion)
            return result
        
    @staticmethod
    def _get_curso(codigo_curso, carne):
       
        curso = RegistroCursosRepository.get_by_estudiante_and_curso(carne, codigo_curso)
        
        return curso

    @staticmethod
    def _validate_aprobado_nota_50(solicitud):
        
        try:
        
            codigo_curso = solicitud.curso_levantar
            carne = solicitud.solicitud_data.carne_estudiante
            
            curso = LevantamientosService._get_curso(codigo_curso, carne)
        
            if(curso is None or curso.nota > 50):
                return True
            return False
        
        except:
            return False
    
    @staticmethod
    def update_solicitud(id_solicitud, situacion_especial, nuevo_curso_matricular, 
                         nuevo_curso_levantar):
        
        solicitudes_existentes = SolicitudesLevantamientoRepository.get_solicitud_filter_by_cursos(nuevo_curso_matricular,
                                                                                              nuevo_curso_levantar)
        
        solicitud_anterior = SolicitudesLevantamientoRepository.get_solicitud_filter_by_id(id_solicitud)
        
        periodo = solicitud_anterior.solicitud_data.periodo
        anho = solicitud_anterior.solicitud_data.anho
        
        carne = solicitud_anterior.solicitud_data.carne_estudiante
        
        for existente in solicitudes_existentes:
            
            if (existente.solicitud_data.anho == anho and existente.solicitud_data.periodo == periodo and 
                existente.solicitud_data.carne_estudiante == carne and existente.solicitud != id_solicitud):
                return False, "Ya existe una solicitud para el curso a matricular y levantar en este periodo"
        
        result = SolicitudesLevantamientoRepository.update_solicitud(
            id_solicitud, situacion_especial, nuevo_curso_matricular, nuevo_curso_levantar
        )

        if not result:
            return False, "No se pudo actualizar la solicitud"

        return True, "Solicitud actualizada correctamente"
        
    
    @staticmethod
    def _validate_estado_curso(solicitud):
        
        try:
        
            codigo_curso = solicitud.curso_levantar
            
            carne = solicitud.solicitud_data.carne_estudiante
            
            curso = LevantamientosService._get_curso(codigo_curso, carne)
          
            estados_curso = {"AC", "RPA", "IN", "RTJ", "RTEP", "RT"}
            
            if(curso is None or curso.estado not in estados_curso):
                return True, "correcto"
            return False, curso.estado
        
        except:
            return False, "No se pudo obtener el curso"
        
    @staticmethod
    def _validate_curso_levantable(solicitud):
        
        try:
            if(solicitud.curso_levantamiento.tipo_curso.tipo == "Levantable"): # levantable o indispensable
                return True
            return False
        except:
            return False
        
    
    
    @staticmethod
    def validate_estudiante(file, carne_estudiante):
        
        try:
            registro = get_cursos_notas(file)
            carne = registro["carne"]
            cursos = registro["cursos"]
            
            # Se verifica si el carnÃ© del estudiante existe en el registro
            if(carne == str(carne_estudiante)): 
                for curso in cursos:
                 
                    if CursoRepository.get_by_codigo(curso["codigo"]) is not None:
                        
                        result = RegistroCursosRepository.save_to_db(carne, curso["codigo"], curso["nota"], 
                                                        curso["estado"])
                        
                        if result is None:
                            return False, "No se pudo guardar el curso en la base de datos"
                # Se guardaron todos los archivos
                return True, "Registro guardado correctamente"
            
            # El informe no pertenece al estudiante
            return False, (carne + " no es el carné del estudiante " + str(carne_estudiante))
        except Exception as e:
            return False, ("Error al leer el archivo: " + str(e))
    
    
    @staticmethod
    def create_solicitud(solicitud, carne, periodo, anho, 
                        curso_matricular, curso_levantar, situacion_especial):
        
        if periodo is None or anho is None:
        
            recepcion_solicitudes = RecepcionSolicitudesLevantamientoRepository.get_last_one()
            
            if recepcion_solicitudes is None or recepcion_solicitudes.estado == False:
                return False, "No se encontraron periodos de recepción"
            
            periodo = recepcion_solicitudes.periodo
            
            anho = recepcion_solicitudes.anho
            
            
        solicitudes_existentes = SolicitudesLevantamientoRepository.get_solicitud_filter_by_cursos(curso_matricular,
                                                                                              curso_levantar)
        
        for existente in solicitudes_existentes:
            if (existente.solicitud_data.anho == anho and existente.solicitud_data.periodo == periodo and 
                existente.solicitud_data.carne_estudiante == carne):
                return False, "Ya existe una solicitud para el curso a matricular y levantar en este periodo"
        
        id_estado = EstadoSolicitudesRepository.get_estado_filter_by_nombre('Pendiente').id
        
        # Si la solicitud no ha sido creada anteriormente
        if solicitud is None:
            id_tipo = TipoSolicitudesRepository.get_tipo_filter_by_name("Levantamiento").id
            solicitud = SolicitudesRepository.save_to_db(id_tipo, carne, id_estado, anho, periodo, situacion_especial)
            
            if solicitud is None:
                return False, "No se pudo crear la solicitud"
        
        # Se crea la solicitud de levantamiento
        levantamiento = SolicitudesLevantamientoRepository.save_to_db(solicitud.id, curso_matricular, 
                                                          curso_levantar, id_estado)
        
        if levantamiento is None:
            return False, "No se pudo guardar la solicitud de levantamiento"
        
        
        NotificacionesService.send_notificacion_asistente_nueva_solicitud(carne, "Levantamiento")
        
        return True, "Solicitud de levantamiento creada correctamente"
        
    @staticmethod 
    def delete(id_solicitudes):
        
        for id_solicitud in id_solicitudes:
        
            resultado = SolicitudesLevantamientoRepository.delete(id_solicitud)
           
        return True, "Solicitudes eliminada con exito"