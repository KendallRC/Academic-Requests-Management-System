from datetime import datetime
from extensions import scheduler
from application.services.recepcion_solicitudes_service import RecepcionSolicitudesLevantamientoService
import pytz

def convertir_fecha_local_a_utc(fecha_local):
    tz_local = pytz.timezone("America/Costa_Rica")

    # Si ya es datetime, solo convertir zona horaria si no la tiene y luego a UTC
    if isinstance(fecha_local, datetime):
        if fecha_local.tzinfo is None:
            # Agregar zona horaria local
            local_dt = tz_local.localize(fecha_local)
        else:
            local_dt = fecha_local
    else:
        # Si es string, parsear y agregar zona local
        local_dt = tz_local.localize(datetime.strptime(fecha_local, "%d/%m/%Y %H:%M"))

    # Convertir a UTC
    utc_dt = local_dt.astimezone(pytz.utc)
    return utc_dt

def job_recepcion_solicitudes_levantamiento(fecha_inicial, fecha_final, app, periodo):
    
    fecha_inicial = convertir_fecha_local_a_utc(fecha_inicial)
    fecha_final = convertir_fecha_local_a_utc(fecha_final)

    job_id_activar = f'activar-{fecha_inicial}-levantamiento'
    job_id_desactivar = f'verificar-{fecha_final}-levantamiento'

    # Verificar y eliminar el job si ya existe
    if scheduler.get_job(job_id_activar):
        scheduler.remove_job(job_id_activar)

    if scheduler.get_job(job_id_desactivar):
        scheduler.remove_job(job_id_desactivar)
        
    scheduler.add_job(
        id=f'activar-{fecha_inicial}-levantamiento',
        func=RecepcionSolicitudesLevantamientoService.activar_recepcion_solicitudes,
        trigger='date',
        args=[app, fecha_inicial, periodo],
        run_date=fecha_inicial
    )

    scheduler.add_job(
        id=f'verificar-{fecha_final}-levantamiento',
        func=RecepcionSolicitudesLevantamientoService.desactivar_recepcion_solicitudes,
        trigger='date',
        args=[app],
        run_date=fecha_final
    )