from datetime import datetime
from extensions import scheduler
from application.services.recepcion_solicitudes_service import RecepcionSolicitudesInclusionService


def job_recepcion_solicitudes_inclusion(fecha_inicial, fecha_final, app, periodo):
    scheduler.add_job(
        id=f'activar-{fecha_inicial}-inclusion',
        func=RecepcionSolicitudesInclusionService.activar_recepcion_solicitudes,
        trigger='date',
        args=[app, fecha_inicial, periodo],
        run_date=fecha_inicial
    )

    scheduler.add_job(
        id=f'verificar-{fecha_final}-inclusion',
        func=RecepcionSolicitudesInclusionService.desactivar_recepcion_solicitudes,
        trigger='date',
        args=[app],
        run_date=fecha_final
    )