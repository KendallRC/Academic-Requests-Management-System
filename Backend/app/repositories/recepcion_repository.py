from datetime import date
from domain.recepcion_solicitudes import RecepcionSolicitudesLevantamiento, RecepcionSolicitudesInclusion
from extensions import db

def cambiar_estado_recepcion_levantamiento():
    today = date.today()
    anho = today.year
    mes = today.month

    # Definir semestre según mes actual
    semestre = 1 if mes <= 6 else 2

    recepcion = RecepcionSolicitudesLevantamiento.query.filter_by(anho=anho, semestre=semestre).first()

    if not recepcion:
        return None  # No se encontró el registro

    recepcion.estado = not recepcion.estado
    db.session.commit()

    return recepcion.estado

def cambiar_estado_recepcion_inclusion():
    today = date.today()
    anho = today.year
    mes = today.month

    # Definir semestre según mes actual
    semestre = 1 if mes <= 6 else 2

    recepcion = RecepcionSolicitudesInclusion.query.filter_by(anho=anho, semestre=semestre).first()

    if not recepcion:
        return None  # No se encontró el registro

    recepcion.estado = not recepcion.estado
    db.session.commit()

    return recepcion.estado

def cambiar_estado_inclusion_por_semestre_y_anho(semestre, anho):
    recepcion = RecepcionSolicitudesInclusion.query.filter_by(anho=anho, semestre=semestre).first()

    if not recepcion:
        return None

    recepcion.estado = not recepcion.estado
    db.session.commit()

    return recepcion.estado

def cambiar_estado_levantamiento_por_semestre_y_anho(semestre, anho):
    recepcion = RecepcionSolicitudesLevantamiento.query.filter_by(anho=anho, semestre=semestre).first()

    if not recepcion:
        return None

    recepcion.estado = not recepcion.estado
    db.session.commit()

    return recepcion.estado