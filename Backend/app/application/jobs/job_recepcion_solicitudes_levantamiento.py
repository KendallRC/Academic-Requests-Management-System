from datetime import datetime
from extensions import scheduler
from application.services.recepcion_solicitudes_service import RecepcionSolicitudesLevantamientoService


def job_recepcion_solicitudes_levantamiento(fecha_inicial, fecha_final, app, periodo):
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