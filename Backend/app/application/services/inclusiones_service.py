from application.services.extracted_files.get_horario_informe_matricula import get_horario
from repositories.solicitudes_repository import (SolicitudesInclusionRepository, 
                                                 SolicitudesLevantamientoRepository,
                                                 SolicitudesRepository, EstadoSolicitudesRepository,
                                                 TipoSolicitudesRepository)
from repositories.grupo_repository import GruposRepository
from repositories.estudiante_repository import (InformeMatriculaEstudianteRepository, 
                                                    HorariosEstudianteRepository)
from repositories.horarios_repository import HorarioRepository
from repositories.recepcion_repository import (RecepcionSolicitudesInclusionRepository,
                                               PeriodoRepository)
from application.dtos.horario_dto import HorarioDTO
from application.services.levantamientos_service import LevantamientosService

from application.services.notificaciones_service import NotificacionesService
import re

class InclusionesService():

        
    # Funcion que acepta (pendiente) o rechaza las solicitudes de inclusion
    # Es utilizada por el sistema
    @staticmethod
    def aprobar_rechazar_solicitud(id_solicitud):
        
        solicitud_inclusion = SolicitudesInclusionRepository.get_solicitud_filter_by_id(id_solicitud)
                
        curso = solicitud_inclusion.curso
        grupo = solicitud_inclusion.numero_grupo
        
        estudiante = solicitud_inclusion.solicitud_data.carne_estudiante
        periodo = solicitud_inclusion.solicitud_data.periodo
        anho = solicitud_inclusion.solicitud_data.anho
        retroalimentacion = solicitud_inclusion.solicitud_data.retroalimentacion
        
        lista_nombres_proyecto = ["Proyecto de graduación", "Practica Profesional"]
        
        if solicitud_inclusion.curso_rel.nombre in lista_nombres_proyecto:
            anteproyecto = solicitud_inclusion.solicitud_data.estudiante.anteproyectos
            
            if anteproyecto != None:
                estado_anteproyecto = anteproyecto[0].estado_anteproyecto.descripcion
                
                if estado_anteproyecto == 'Rechazado' or estado_anteproyecto == 'Esperando Correcciones':
                    retroalimentacion += "El anteproyecto no ha sido aprobado\n"
                    result = InclusionesService._save_solicitud(id_solicitud, "Rechazada", retroalimentacion)
        
                    if result is False:
                        return False, "No se puedo crear la solicitud"
                    
                    return False, "El anteproyecto ha sido rechazado"
            
            else:
                retroalimentacion += "El estudiante no tiene el anteproyecto\n"
                result = InclusionesService._save_solicitud(id_solicitud, "Rechazada", retroalimentacion)
                        
                if result is False:
                    return False, "No se puedo crear la solicitud"
                
                return False, "El estudiante no tiene el anteproyecto"
                
        if(not InclusionesService._validate_choque_horario(curso, grupo, estudiante, periodo, anho)):
                
            retroalimentacion += "Tiene choque de horario.\n"
            result = InclusionesService._save_solicitud(id_solicitud, "Rechazada", retroalimentacion)
            
            if result is False:
                return False, "No se puedo crear la solicitud"
            
            return False, "El estudiante tiene un horario que coincide con el del grupo"
            
        # La solicitud no ha sido rechazada por el levantamiento
        if not solicitud_inclusion.solicitud_data.estado_rel.nombre == "Rechazada":
            result = InclusionesService._save_solicitud(id_solicitud, "Pendiente", "Solicitud cumple los requisitos")
            
            if result is False:
                return False, "No se puedo crear la solicitud"
            
            return True, "Solicitud aceptada estado Pendiente"
        
        return False, retroalimentacion
        
    
    
    # Funcion que aprueba las solicitudes de inclusion que son aceptadas manualmente por la asistente
    @staticmethod
    def aprobar_solicitud(id):
        
        solicitud = SolicitudesRepository.get_solicitud_filter_by_id(id)
    
        grupo = solicitud.inclusiones[0].grupo
        if grupo:
            
            if grupo.cupos == 0:
                return False, "El grupo ya está lleno, no puede aceptarse la inclusion"
        
        else:
            return False, "El grupo no existe"
     
        if solicitud.estado_rel.nombre == "Aprobada":
            return True, "Solicitud aceptada"
            
        result = InclusionesService._save_solicitud(solicitud.id, "Aprobada", "Solicitud Aprobada")
        
        if result is False:
            return False, "No se pudo aprobar la solicitud"
        
        result = GruposRepository.update_cupos(grupo.codigo_curso, 
                                                         grupo.numero, grupo.cupos - 1)
        if result is False:
            return False, "No se pudo actualizar los cupos"
        
        return True, "Solicitud aceptada"
    
    # Funcion que rechaza las solicitudes de inclusion que son rechazadas manualmente por la asistente
    @staticmethod
    def rechazar_solicitud(id, retroalimentacion):
        
        solicitud = SolicitudesRepository.get_solicitud_filter_by_id(id)
        
        grupo = solicitud.inclusiones[0].grupo
        
        if grupo is None:
            return False, "El grupo no existe"
        
        estado_solicitud = solicitud.estado_rel.nombre
          
      
        result = InclusionesService._save_solicitud(solicitud.id, 
                                      "Rechazada", retroalimentacion + "\n")
        
        if result is False:
            return False, "No se pudo rechazar la solicitud"
        
        if estado_solicitud == "Aprobada":
        
            result = GruposRepository.update_cupos(grupo.codigo_curso, 
                                                         grupo.numero, grupo.cupos + 1)
            if result is False:
                return False, "No se pudo actualizar los cupos"
        
        return True, "Solicitud Rechazada"
        
    @staticmethod
    def _save_solicitud(id_solicitud, estado, retroalimentacion):
        id_estado = EstadoSolicitudesRepository.get_estado_filter_by_nombre(estado).id
        solicitud = SolicitudesRepository.update_estado(id_solicitud, id_estado, retroalimentacion)
        return solicitud
    
    @staticmethod
    def _validate_cupos(codigo_curso, numero_grupo):
        
        grupo = GruposRepository.get_grupo(codigo_curso, numero_grupo)
        
        cantidad_cupos = grupo.cupos
        if(cantidad_cupos > 0):
            return True, "El grupo tiene cupos disponibles"
        return False, "El grupo no tiene cupos disponibles"
    
    """Convierte una hora 'HH:MM:SS' a minutos desde medianoche."""
    def _hora_a_minutos(hora_str):
      
        hora_corta = hora_str[:5]  # toma solo los primeros 5 caracteres "HH:MM"
        horas, minutos = map(int, hora_corta.split(":"))
       
        return horas * 60 + minutos

    @staticmethod
    def _validate_choque_horario(codigo_curso, numero_grupo, estudiante, periodo, anho):
       
        try:
            horario_estudiante = InformeMatriculaEstudianteRepository.get_informe(estudiante, 
                                                                                periodo, anho).horarios
            horario_grupo = GruposRepository.get_horarios_grupo(codigo_curso, numero_grupo)
            
            for horario_e in horario_estudiante:
                
                horario_e = HorarioDTO(horario_e).to_dict()
                
                entrada_e = InclusionesService._hora_a_minutos(horario_e["hora_entrada"])
                
                salida_e = InclusionesService._hora_a_minutos(horario_e["hora_salida"])
            
                dia_e = horario_e["dia"]
                
                for horario_g in horario_grupo:
                  
                    horario_g = HorarioDTO(horario_g).to_dict()
                  
                    if horario_g["dia"] != dia_e:
                        continue  # Solo se comparan horarios del mismo día

                    entrada_g = InclusionesService._hora_a_minutos(horario_g["hora_entrada"])
                    salida_g = InclusionesService._hora_a_minutos(horario_g["hora_salida"])
                   
                    # Verifica si hay solapamiento
                    if entrada_e < salida_g and salida_e > entrada_g:
                        return False  # Hay un choque
            
            return True
        
        except:
            return True

    @staticmethod
    def validate_informe_matricula(file, carne, periodo, anho):

        
        try:
            informe_matricula = get_horario(file) 
            carne_informe = informe_matricula["carne"]
            periodo_informe = informe_matricula["periodo"]
            anho_informe = informe_matricula["anho"]
            
            if periodo == "Verano" and periodo_informe == "1":
                periodo_informe = "Verano"
            
            else:
                periodo_informe = PeriodoRepository.get_periodo_filter_by_id(periodo_informe).nombre
                
            
            if (carne_informe != carne 
                or periodo_informe != periodo 
                or anho_informe != anho ):
        
                return False, ("\nEl archivo no corresponde con el informe actual del estudiante \n" +
                               "Carné Estudiante: " + carne + "\n" +
                               "Carné Informe: " + carne_informe + "\n" +
                               "Periodo | Año Solicitud: " + periodo + " | " + str(anho) + "\n" +
                               "Periodo | Año Informe: " + periodo_informe + " | " + str(anho_informe) 
                               )                        
                             
            periodo = PeriodoRepository.get_periodo_filter_by_nombre(periodo).id

            return InclusionesService._save_informe(informe_matricula, carne, periodo, anho)
        except:
            return False, "Error al validar el archivo"

    @staticmethod
    def _save_informe(informe_matricula, carne, periodo, anho):
        
        horarios = informe_matricula["horario"]
        
        informe = InformeMatriculaEstudianteRepository.create(carne, periodo, anho)
        
        if informe is None:
            return False, "No se pudo guardar el informe"
        
        for horario in horarios:
            horario_repository = HorarioRepository.get_horario(horario["dia"], horario["hora_entrada"], 
                                                    horario["hora_salida"])
            if horario_repository:
                horario_estudiante_create = HorariosEstudianteRepository.create(informe.id, 
                                                                                horario_repository.id) 
                
                if horario_estudiante_create is None:
                    return False, "No se pudo guardar el horario"
            else:
                horario_create = HorarioRepository.create(horario["dia"], horario["hora_entrada"], 
                                                    horario["hora_salida"])
                if horario_create is None:
                    return False, "No se pudo guardar el horario"
                
                horario_estudiante_create = HorariosEstudianteRepository.create(informe.id,
                                                                                horario_create.id) 
                if horario_estudiante_create is None:
                    return False, "No se pudo guardar el horario"
                
        return True, "El informe se ha guardado correctamente"
    
    @staticmethod
    def create_solicitud(carne, curso_matricular, grupo, curso_levantar, situacion_especial):
        
        recepcion_solicitudes = RecepcionSolicitudesInclusionRepository.get_last_one()
        
        if recepcion_solicitudes is None or recepcion_solicitudes.estado == False:
            return False, "No se encontraron periodos de recepción"
        
        periodo = recepcion_solicitudes.periodo
        
        anho = recepcion_solicitudes.anho
        
        solicitudes_existentes = SolicitudesInclusionRepository.get_solicitud_filter_by_curso(curso_matricular)
        
        for existente in solicitudes_existentes:        
            if (existente.solicitud_data.anho == anho and existente.solicitud_data.periodo == periodo and 
                existente.solicitud_data.carne_estudiante == carne):
                return False, "Ya existe una solicitud para el curso en este periodo"
      
        id_tipo = TipoSolicitudesRepository.get_tipo_filter_by_name("Inclusion").id
        
        id_estado = EstadoSolicitudesRepository.get_estado_filter_by_nombre('Pendiente').id

        solicitud = SolicitudesRepository.save_to_db(id_tipo, str(carne), id_estado, anho,
                                                     periodo, situacion_especial)
        
        if solicitud is None:
            return False, "No se pudo guardar la solicitud"
        
        if curso_levantar: 
            inclusion = SolicitudesInclusionRepository.save_to_db(solicitud.id, curso_matricular, grupo, True)
            if inclusion is None:
                return False, "No se pudo guardar la solicitud de inclusion"
            levantamiento, response = LevantamientosService.create_solicitud(solicitud, carne, periodo, anho, 
                                                                   curso_matricular, curso_levantar, 
                                                                   situacion_especial)
            if levantamiento is False:
                SolicitudesInclusionRepository.delete(solicitud.id)
                return False, "Error al crear el levantamiento ", + response
        else:
            inclusion = SolicitudesInclusionRepository.save_to_db(solicitud.id, curso_matricular, 
                                                                  grupo, False)
            if inclusion is None:
                return False, "No se pudo guardar la solicitud de inclusion"
            
        NotificacionesService.send_notificacion_asistente_nueva_solicitud(carne, "Inclusion")
        
        return True, "La solicitud se ha guardado correctamente"
                         
    @staticmethod
    def update_solicitud_inclusion(id_solicitud, curso, grupo, situacion_especial=None, requiere_levantamiento=False, curso_levantar=None):
        solicitud = SolicitudesInclusionRepository.get_solicitud_filter_by_id(id_solicitud)
        if not solicitud:
            return False, "No se encontra la solicitud"
        
        anho = solicitud.solicitud_data.anho
        periodo = solicitud.solicitud_data.periodo
        
        solicitudes_existentes = SolicitudesInclusionRepository.get_solicitud_filter_by_curso(curso)
        
        carne = solicitud.solicitud_data.carne_estudiante     
        
        for existente in solicitudes_existentes:  
            
            if (existente.solicitud_data.anho == anho and existente.solicitud_data.periodo == periodo and 
                existente.solicitud_data.carne_estudiante == carne and existente.solicitud != id_solicitud):
                
                
                return False, "Ya existe una solicitud para el curso en este periodo"

        # Actualizar datos de inclusiÃ³n
        solicitud_inclusion = SolicitudesInclusionRepository.update_solicitud(
            id_solicitud,
            curso,
            grupo,
            requiere_levantamiento,
            situacion_especial
        )

        if not solicitud_inclusion:
            return False, "No se pudo actualizar la solicitud de inclusiÃ³n"

        # Si requiere levantamiento, actualizamos tambiÃ©n la solicitud de levantamiento asociada
        if requiere_levantamiento:
            result = LevantamientosService.update_solicitud(id_solicitud, None, "",curso)
            if not result:
                return False, "No se pudo actualizar la solicitud de levantamiento"

        return True, "Solicitud de inclusiÃ³n actualizada correctamente"

        
    @staticmethod 
    def delete(id_solicitudes):
        
        for id_solicitud in id_solicitudes:
        
            resultado = SolicitudesInclusionRepository.delete(id_solicitud)
           
        return True, "Solicitudes eliminada con exito"