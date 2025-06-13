from domain.solicitudes import (SolicitudesLevantamiento, EstadoSolicitudes, 
                                            SolicitudesInclusion, Solicitudes, TipoSolicitudes)
from domain.recepcion_solicitudes import Periodo, RecepcionSolicitudesInclusion, RecepcionSolicitudesLevantamiento
from extensions import db
from sqlalchemy.orm import joinedload

class SolicitudesRepository:
   
    @staticmethod
    def save_to_db(tipo, carne_estudiante, estado, anho, periodo, situacion_especial=""):
        nueva_solicitud = Solicitudes(
            tipo=tipo,
            carne_estudiante=carne_estudiante,
            estado=estado,
            anho=anho,
            periodo=periodo,
            situacion_especial=situacion_especial,
            retroalimentacion=""
        )
        
        try:
            db.session.add(nueva_solicitud)
            db.session.commit()
            return nueva_solicitud
        except:
            db.session.rollback()
            return None
    
    @staticmethod
    def update_estado(id_solicitud, nuevo_estado, retroalimentacion):
      
        solicitud = Solicitudes.query.get(id_solicitud)
        if solicitud:
            solicitud.estado = nuevo_estado
            solicitud.retroalimentacion = retroalimentacion
            try: 
                db.session.commit()
                return True
            except Exception as e:
                db.session.rollback()
                print("EL ERROR ES ", e)
                return False
        return False  # No se encontró la solicitud
    
    @staticmethod
    def get_solicitud_filter_by_id(id_solicitud):
        return Solicitudes.query.filter_by(id=id_solicitud).first()
    
    @staticmethod
    def get_solicitud_filter_by_carne_periodo_anho(carne, periodo, anho):
        return Solicitudes.query.filter_by(carne_estudiante=carne, periodo=periodo, anho=anho).first()
     
    @staticmethod
    def get_solicitud_filter_by_carne_periodo_anho_curso_grupo(curso, grupo, anho, periodo, carne):
        return Solicitudes.query.join(SolicitudesInclusion, 
                                      SolicitudesInclusion.solicitud == 
                                      Solicitudes.id).filter(
            SolicitudesInclusion.curso == curso,
            SolicitudesInclusion.numero_grupo == grupo,
            Solicitudes.anho == anho,
            Solicitudes.periodo == periodo,
            Solicitudes.carne_estudiante == carne
        ).first()   
                                      
    @staticmethod
    def get_solicitud_filter_by_carne_periodo_anho_levantar_matricular(curso_matricular, 
                                                                 curso_levantar, anho, periodo, carne):
        return Solicitudes.query.join(SolicitudesLevantamiento, 
                                      SolicitudesLevantamiento.solicitud == 
                                      Solicitudes.id).filter(
            SolicitudesLevantamiento.curso_levantar == curso_levantar,
            SolicitudesLevantamiento.curso_matricular == curso_matricular,
            Solicitudes.anho == anho,
            Solicitudes.periodo == periodo,
            Solicitudes.carne_estudiante == carne
        ).first()   
    
    @staticmethod
    def obtener_solicitudes_por_estudiante(carne_estudiante):
        
        return (Solicitudes.query.filter_by(carne_estudiante=carne_estudiante).all()

        )

        
    @staticmethod
    def get_solicitudes_filter_by_ids_periodo(lista_ids, periodo, anho):
        return Solicitudes.query.filter(
            Solicitudes.id.in_(lista_ids),
            Solicitudes.periodo == periodo,
            Solicitudes.anho == anho
        ).first()

    @staticmethod
    def obtener_todas_solicitudes():
        return Solicitudes.query.all()
    
    @staticmethod
    def get_all_order_by_tipo():
        return Solicitudes.query.order_by(Solicitudes.tipo.asc()).all()
    
    @staticmethod
    def get_filter_by_tipo(tipo):
        return Solicitudes.query.filter_by(tipo=tipo).all()

    @staticmethod
    def delete_inclusion_by_id(solicitud_id):
        solicitud = SolicitudesRepository.query.filter_by(solicitud=solicitud_id).first()
        if solicitud:
            db.session.delete(solicitud)
            db.session.commit()
            return True
        return False
    
    @staticmethod
    def get_solicitudes_con_levantamiento():
        return db.session.query(Solicitudes, SolicitudesLevantamiento) \
            .join(SolicitudesLevantamiento, Solicitudes.id == SolicitudesLevantamiento.solicitud) \
            .join(TipoSolicitudes, Solicitudes.tipo == TipoSolicitudes.id) \
            .filter(TipoSolicitudes.nombre == "Levantamiento") \
            .all()

    @staticmethod
    def get_solicitudes_con_inclusion():
        return db.session.query(Solicitudes, SolicitudesInclusion) \
            .join(SolicitudesInclusion, Solicitudes.id == SolicitudesInclusion.solicitud) \
            .join(TipoSolicitudes, Solicitudes.tipo == TipoSolicitudes.id) \
            .filter(TipoSolicitudes.nombre == "Inclusion") \
            .all()

            
class SolicitudesLevantamientoRepository:
    
    def save_to_db(solicitud, curso_matricular, curso_levantar, estado):
        nueva_solicitud = SolicitudesLevantamiento(solicitud=solicitud, curso_matricular=curso_matricular, 
                                                   curso_levantar=curso_levantar, estado=estado
                                                   )
        try:
            db.session.add(nueva_solicitud)
            db.session.commit()
            return nueva_solicitud
        except:
            db.session.rollback()
            return None
        
    @staticmethod
    def get_last_solicitudes():
        
        # Paso 1: Obtener el último año registrado
        """ultimo_anho = (
            db.session.query(db.func.max(Solicitudes.anho))
            .join(SolicitudesLevantamiento, Solicitudes.id == SolicitudesLevantamiento.solicitud)
            .scalar()
        )"""
        
        # Paso 1: Obtener el último año desde la tabla recepcion_solicitudes_inclusion
        ultimo_anho = (
            db.session.query(db.func.max(RecepcionSolicitudesLevantamiento.anho))
            .scalar()
        )

        # Paso 2: Prioridad de nombres de periodos
        prioridad_nombres = ["Verano", "Semestre II", "Semestre I"]

        # Paso 3: Obtener el periodo con prioridad, que tenga solicitudes_levantamiento
        """periodo_prioritario = (
            db.session.query(Periodo)
            .join(Solicitudes, Solicitudes.periodo == Periodo.id)
            .join(SolicitudesLevantamiento, SolicitudesLevantamiento.solicitud == Solicitudes.id)
            .filter(
                Solicitudes.anho == ultimo_anho,
                Periodo.nombre.in_(prioridad_nombres)
            )
            .order_by(
                db.func.field(Periodo.nombre, *prioridad_nombres)
            )
            .first()
        )
        """
        periodo_prioritario = (
            db.session.query(Periodo)
            .join(RecepcionSolicitudesLevantamiento, RecepcionSolicitudesLevantamiento.periodo == Periodo.id)
            .filter(
                RecepcionSolicitudesLevantamiento.anho == ultimo_anho,
                Periodo.nombre.in_(prioridad_nombres)
            )
            .order_by(
                db.func.field(Periodo.nombre, *prioridad_nombres)
            )
            .first()
        )

        # Paso 4: Usar ese periodo (si existe) para filtrar las solicitudes
        if periodo_prioritario:
            solicitudes = (
                db.session.query(SolicitudesLevantamiento)
                .join(Solicitudes, SolicitudesLevantamiento.solicitud == Solicitudes.id)
                .filter(
                    Solicitudes.anho == ultimo_anho,
                    Solicitudes.periodo == periodo_prioritario.id
                )
                .all()
            )
            
            return solicitudes
        else:
            return []
        

    @staticmethod
    def get_all():
        return SolicitudesLevantamiento.query.all()

    @staticmethod
    def get_solicitud_filter_by_id(id_solicitud):
        return SolicitudesLevantamiento.query.filter_by(solicitud=id_solicitud).first()
    
    @staticmethod
    def get_solicitud_filter_by_cursos(curso_matricular, curso_levantar):
        return SolicitudesLevantamiento.query.filter_by(curso_matricular=curso_matricular, curso_levantar=curso_levantar
                                                    ).all()
    
    @staticmethod
    def update_estado(id_solicitud, estado):
       
        try:
            solicitud = SolicitudesLevantamiento.query.filter_by(solicitud=id_solicitud).first()
            solicitud.estado = estado
            db.session.commit()
            return True
        except Exception as e:
            db.session.rollback()
            return False
   
    @staticmethod
    def update_solicitud(id_solicitud, situacion_especial, nuevo_curso_matricular, 
                         nuevo_curso_levantar):
        try:
            solicitud = SolicitudesLevantamiento.query.filter_by(solicitud=id_solicitud).first()
            if solicitud is None:
                return False

            solicitud.curso_matricular = nuevo_curso_matricular
            solicitud.curso_levantar = nuevo_curso_levantar
            
            if situacion_especial is not None:
                solicitud.solicitud_data.situacion_especial = situacion_especial
                
            db.session.commit()
            return True
        except Exception as e:
            db.session.rollback()
            return False

    @staticmethod 
    def delete(id_solicitud):
        try:
            levantamiento = SolicitudesLevantamiento.query.filter_by(solicitud=id_solicitud).first()
            solicitud = SolicitudesRepository.get_solicitud_filter_by_id(id_solicitud)
            if levantamiento is None or solicitud is None:
                db.session.rollback()
                return False

            if levantamiento:
                db.session.delete(levantamiento)

            if solicitud:
                db.session.delete(solicitud)

            db.session.commit()
            return True

        except Exception as e:
            db.session.rollback()
            print("Error eliminando solicitud:", e)
            return False
        
        
   
       
class SolicitudesInclusionRepository:
    
    @staticmethod
    def save_to_db(solicitud, curso, numero_grupo, levantamiento=False):
        
        nueva_solicitud = SolicitudesInclusion(
            solicitud=solicitud,
            curso=curso,
            numero_grupo=numero_grupo,
            levantamiento=levantamiento
            )
        try:
            db.session.add(nueva_solicitud)
            db.session.commit()
            return nueva_solicitud
        except:
            db.session.rollback()
            return None
        
        
    @staticmethod
    def get_last_solicitudes():
        
        tipo = TipoSolicitudesRepository.get_tipo_filter_by_name("Inclusion").id
            
        # Paso 1: Obtener el último año registrado con tipo 1
        """ultimo_anho = (
            db.session.query(db.func.max(Solicitudes.anho))
            .filter(Solicitudes.tipo == tipo)
            .scalar()
        )"""
        
        # Paso 1: Obtener el último año desde la tabla recepcion_solicitudes_inclusion
        ultimo_anho = (
            db.session.query(db.func.max(RecepcionSolicitudesInclusion.anho))
            .scalar()
        )
        
        # Paso 2: Prioridad de nombres de periodos
        prioridad_nombres = ["Verano", "Semestre II", "Semestre I"]

        # Paso 3: Obtener el ID del primer periodo disponible por prioridad y tipo 1
        
        """periodo_prioritario = (
            db.session.query(Periodo)
            .join(Solicitudes, Solicitudes.periodo == Periodo.id)
            .filter(
                Solicitudes.tipo == tipo,
                Solicitudes.anho == ultimo_anho,
                Periodo.nombre.in_(prioridad_nombres)
            )
            .order_by(
                db.func.field(Periodo.nombre, *prioridad_nombres)
            )
            .first()
        )"""
        
        periodo_prioritario = (
            db.session.query(Periodo)
            .join(RecepcionSolicitudesInclusion, RecepcionSolicitudesInclusion.periodo == Periodo.id)
            .filter(
                RecepcionSolicitudesInclusion.anho == ultimo_anho,
                Periodo.nombre.in_(prioridad_nombres)
            )
            .order_by(
                db.func.field(Periodo.nombre, *prioridad_nombres)
            )
            .first()
        )
        
    
        # Paso 4: Usar ese periodo (si existe) para filtrar las solicitudes
        if periodo_prioritario:
            solicitudes = (
                db.session.query(SolicitudesInclusion)
                .join(Solicitudes, SolicitudesInclusion.solicitud == Solicitudes.id)
                .filter(
                    Solicitudes.anho == ultimo_anho,
                    Solicitudes.periodo == periodo_prioritario.id
                )
                .all()
            )
            return solicitudes
        else:
            return []
        
    @staticmethod
    def get_all():
        return SolicitudesInclusion.query.all()
    
    @staticmethod
    def get_solicitud_filter_by_id(id_solicitud):
        return SolicitudesInclusion.query.filter_by(solicitud=id_solicitud).first()
    
    @staticmethod
    def get_solicitud_filter_by_curso_grupo(curso_matricular, numero_grupo):
        return SolicitudesInclusion.query.filter_by(curso=curso_matricular, 
                                                    numero_grupo=numero_grupo).all()
        
        
    @staticmethod
    def get_solicitud_filter_by_curso(curso_matricular):
        return SolicitudesInclusion.query.filter_by(curso=curso_matricular, 
                                                    ).all()
    
    @staticmethod
    def update_solicitud(id_solicitud, curso, grupo, requiere_levantamiento, situacion_especial):
        
        
        try:
            solicitud = SolicitudesInclusionRepository.get_solicitud_filter_by_id(id_solicitud)
            solicitud.curso = curso
            solicitud.numero_grupo = grupo
            solicitud.levantamiento = requiere_levantamiento
            solicitud.solicitud_data.situacion_especial = situacion_especial
            db.session.commit()
            return solicitud
        except Exception as e:
            print(f"Error actualizando solicitud de inclusión: {e}")
            return None
        
 
    @staticmethod
    def delete(solicitud_id):
        try:
            # Eliminar levantamiento si existe
            levantamiento = SolicitudesLevantamiento.query.filter_by(solicitud=solicitud_id).first()
            if levantamiento:
                db.session.delete(levantamiento)

            # Eliminar inclusión si existe
            inclusion = SolicitudesInclusion.query.filter_by(solicitud=solicitud_id).first()
            if inclusion:
                db.session.delete(inclusion)

            # Eliminar solicitud general
            solicitud = SolicitudesRepository.get_solicitud_filter_by_id(solicitud_id)
            if solicitud:
                db.session.delete(solicitud)

            db.session.commit()
            return True
        except Exception as e:
            db.session.rollback()
            print(f"Error eliminando solicitud: {e}")
            return False

    
class TipoSolicitudesRepository():
    
    @staticmethod
    def get_tipo_filter_by_name(nombre):
        return TipoSolicitudes.query.filter_by(nombre=nombre).first()


class EstadoSolicitudesRepository:
    
    @staticmethod
    def get_all():
        return EstadoSolicitudes.query.all()
    
    @staticmethod
    def get_estado_filter_by_nombre(nombre):
        return EstadoSolicitudes.query.filter_by(nombre=nombre).first()
    