from extensions import db
from sqlalchemy import func, case
from domain.recepcion_solicitudes import Periodo
from domain.anteproyecto import Anteproyecto, EstadoAnteproyecto
from domain.grupo import Grupo
from domain.solicitudes import Solicitudes, EstadoSolicitudes, SolicitudesInclusion, SolicitudesLevantamiento
from domain.curso import Curso
from domain.recepcion_solicitudes import RecepcionSolicitudesLevantamiento, RecepcionSolicitudesInclusion

from datetime import datetime, timezone, timedelta

CR_TZ = timezone(timedelta(hours=-6)) # Costa Rica zona horaria

class EstadisticasRepository:

    @staticmethod
    def obtener_estadisticas_dashboard_profe():
        # total de anteproyectos
        total_anteproyectos = db.session.query(func.count()).select_from(Anteproyecto).scalar()

        # anteproyectos pendientes
        pendientes = db.session.query(func.count()).filter(
            Anteproyecto.estado_anteproyecto.has(descripcion="Esperando Correcciones")
        ).scalar()

        # revisados
        revisados = total_anteproyectos - pendientes

        # porcentajes
        porcentaje_revisados = (revisados / total_anteproyectos * 100) if total_anteproyectos else 0
        porcentaje_pendientes = 100 - porcentaje_revisados

        # falta lo de los levantamientos y dias restantes

        return {
            "total_anteproyectos": total_anteproyectos,
            "porcentaje_revisados": round(porcentaje_revisados, 1),
            "porcentaje_pendientes": round(porcentaje_pendientes, 1)
        }
    
    @staticmethod
    def obtener_estadisticas_dashboard_asistente():
        total_solicitudes = db.session.query(func.count(Solicitudes.id)).scalar()
       
        pendientes = db.session.query(func.count(Solicitudes.id))\
            .filter(Solicitudes.estado_rel.has(nombre="Pendiente")).scalar()
        revisadas = total_solicitudes - pendientes

        porcentaje_revisadas = (revisadas / total_solicitudes * 100) if total_solicitudes else 0
        porcentaje_pendientes = 100 - porcentaje_revisadas

        # Distribución por tipo
        inclusiones = db.session.query(func.count(SolicitudesInclusion.solicitud)).scalar()
        levantamientos = db.session.query(func.count(SolicitudesLevantamiento.solicitud)).scalar()

        # Cupos por curso (ejemplo simplificado)
        
        cupos_data = EstadisticasRepository.obtener_cupos_por_curso()
        
        print(total_solicitudes, pendientes, revisadas, porcentaje_revisadas, porcentaje_pendientes, inclusiones, levantamientos, cupos_data)

        # Agrupación de solicitudes por curso
        inclusiones_curso = db.session.query(
            Curso.codigo,
            func.count(SolicitudesInclusion.solicitud)
        ).join(SolicitudesInclusion, SolicitudesInclusion.curso == Curso.codigo)\
        .group_by(Curso.codigo).all()

        levantamientos_curso = db.session.query(
            Curso.codigo,
            func.count(SolicitudesLevantamiento.solicitud)
        ).join(SolicitudesLevantamiento, SolicitudesLevantamiento.curso_matricular == Curso.codigo)\
        .group_by(Curso.codigo).all() # no sé si es curso_matricular o levantar 

        return {
            "dias_restantes_inclusiones": EstadisticasRepository.dias_restantes_inclusion(),
            "dias_restantes_levantamientos": EstadisticasRepository.dias_restantes_levantamiento(),
            "total_solicitudes": total_solicitudes,
            "porcentaje_revisadas": round(porcentaje_revisadas, 1),
            "porcentaje_pendientes": round(porcentaje_pendientes, 1),
            "distribucion": {
                "inclusiones": inclusiones,
                "levantamientos": levantamientos
            },
            "cupos": cupos_data,
            "inclusiones_por_curso": [{"curso": c[0], "cantidad": c[1]} for c in inclusiones_curso],
            "levantamientos_por_curso": [{"curso": c[0], "cantidad": c[1]} for c in levantamientos_curso]
        }

    @staticmethod
    def obtener_cupos_por_curso():
        # Subconsulta: cantidad de solicitudes aprobadas por curso
        subq_aprobadas = db.session.query(
            SolicitudesInclusion.curso.label('codigo_curso'),
            func.count(SolicitudesInclusion.solicitud).label("aprobadas")
        ).join(Solicitudes, Solicitudes.id == SolicitudesInclusion.solicitud)\
        .join(EstadoSolicitudes, EstadoSolicitudes.id == Solicitudes.estado)\
        .filter(EstadoSolicitudes.nombre == "Aprobada")\
        .group_by(SolicitudesInclusion.curso)\
        .subquery()

        # Consulta principal: sumar cupos por curso y unir con subconsulta de aprobadas
        cursos = db.session.query(
            Curso.codigo,
            Curso.nombre,
            func.coalesce(func.sum(Grupo.cupos), 0).label('cupo_total'),
            func.coalesce(subq_aprobadas.c.aprobadas, 0).label('aprobadas')
        ).join(Grupo, Grupo.codigo_curso == Curso.codigo)\
        .outerjoin(subq_aprobadas, subq_aprobadas.c.codigo_curso == Curso.codigo)\
        .group_by(Curso.codigo, Curso.nombre, subq_aprobadas.c.aprobadas)\
        .all()

        return [
            {
                "curso": f"{c.codigo} - {c.nombre}",
                "cupo_total": c.cupo_total,
                "aprobadas": c.aprobadas,
                "disponibles": max(c.cupo_total - c.aprobadas, 0)
            }
            for c in cursos
        ]

    @staticmethod
    def dias_restantes_levantamiento():
        
        # Paso 1: Obtener el último año registrado
        ultimo_anho = (
            db.session.query(db.func.max(RecepcionSolicitudesLevantamiento.anho))
            .scalar()
        )
        
        # Paso 2: Prioridad de nombres de periodos
        prioridad_nombres = ["Verano", "Semestre II", "Semestre I"]
        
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

        levantamiento = (db.session.query(RecepcionSolicitudesLevantamiento)
                        .filter(RecepcionSolicitudesLevantamiento.estado == 1)
                        .filter(RecepcionSolicitudesLevantamiento.fecha_final.isnot(None))
                        .filter(RecepcionSolicitudesLevantamiento.anho == ultimo_anho)
                        .filter(RecepcionSolicitudesLevantamiento.periodo == periodo_prioritario.id)
                        .order_by(RecepcionSolicitudesLevantamiento.fecha_final.asc())
                        .first())

        if levantamiento:
            if levantamiento.fecha_final:
                dias_restantes = (levantamiento.fecha_final - datetime.now()).days
                return max(dias_restantes, 0)  # Asegúrate de no devolver valores negativos
            else:
                return 0  # Si fecha_final es NULL, retorna 0 días restantes
        return 0 

    @staticmethod
    def dias_restantes_inclusion():
        
        # Paso 1: Obtener el último año registrado
        ultimo_anho = (
            db.session.query(db.func.max(RecepcionSolicitudesInclusion.anho))
            .scalar()
        )
        
        # Paso 2: Prioridad de nombres de periodos
        prioridad_nombres = ["Verano", "Semestre II", "Semestre I"]
        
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

        inclusion = (db.session.query(RecepcionSolicitudesInclusion)
                    .filter(RecepcionSolicitudesInclusion.estado == 1)
                    .filter(RecepcionSolicitudesInclusion.fecha_final.isnot(None))
                    .filter(RecepcionSolicitudesInclusion.anho == ultimo_anho)
                    .filter(RecepcionSolicitudesInclusion.periodo == periodo_prioritario.id)
                    .order_by(RecepcionSolicitudesInclusion.fecha_final.asc())
                    .first())

        if inclusion:
            if inclusion.fecha_final:
                dias_restantes = (inclusion.fecha_final - datetime.now()).days
                return max(dias_restantes, 0)  # Asegúrate de no devolver valores negativos
            else:
                return 0  # Si fecha_final es NULL, retorna 0 días restantes
        return 0 