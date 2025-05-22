from datetime import datetime
from flask_apscheduler import APScheduler
from application.services.recepcion_service import cerrar_periodo_si_termina
from app import scheduler  # o desde donde esté app.py
from application.services.recepcion_solicitudes_service import RecepcionSolicitudesService


def programar_jobs_recepcion_solicitudes(fecha_inicial, fecha_final):
    # Programar job para activar en fecha inicial
    scheduler.add_job(
        id=f'activar-{fecha_inicial}',
        func=RecepcionSolicitudesService.activar_recepcion_solicitudes,
        trigger='date',
        run_date=fecha_inicial,
        args=[fecha_inicial, fecha_final]
    )

    # Programar job para verificar en fecha final
    scheduler.add_job(
        id=f'verificar-{fecha_final}',
        func=RecepcionSolicitudesService.desactivar_recepcion_solicitudes,
        trigger='date',
        run_date=fecha_final,
        args=[fecha_inicial, fecha_final]
    )