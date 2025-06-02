from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas
from io import BytesIO
from textwrap import wrap
from openpyxl import Workbook

from application.services.solicitudes_service import SolicitudesService

class ReporteService:
    
    @staticmethod
    def generar_pdf_levantamientos():
        buffer = BytesIO()
        c = canvas.Canvas(buffer, pagesize=letter)
        width, height = letter
        y = height - 50

        c.setFont("Helvetica-Bold", 14)
        c.drawString(50, y, "Reporte de Solicitudes con Levantamiento")
        y -= 30

        levantamientos = SolicitudesService.obtener_solicitudes_con_levantamiento()
        c.setFont("Helvetica", 10)

        max_line_width = 100  # caracteres por línea, ajustable según el tamaño de página y fuente

        for solicitud, levantamiento in levantamientos:
            if y < 100:
                c.showPage()
                y = height - 50
                c.setFont("Helvetica", 10)

            texto = (
                f"Solicitud ID: {solicitud.id} | Estudiante: {solicitud.carne_estudiante} | "
                f"Tipo: {solicitud.tipo_rel.nombre} | Estado: {solicitud.estado_rel.nombre} | "
                f"Curso a levantar: {levantamiento.curso_levantar} | Curso a matricular: {levantamiento.curso_matricular}"
            )

            # Dividir el texto largo en varias líneas con wrap
            lineas = wrap(texto, width=max_line_width)
            for linea in lineas:
                c.drawString(50, y, linea)
                y -= 15

        c.save()
        buffer.seek(0)
        return buffer


    @staticmethod
    def generar_pdf_inclusiones():
        buffer = BytesIO()
        c = canvas.Canvas(buffer, pagesize=letter)
        width, height = letter
        y = height - 50

        c.setFont("Helvetica-Bold", 14)
        c.drawString(50, y, "Reporte de Solicitudes con Inclusión")
        y -= 30

        inclusiones = SolicitudesService.obtener_solicitudes_con_inclusion()
        c.setFont("Helvetica", 10)

        max_line_width = 100  # Máximo número de caracteres por línea (ajustable)

        for solicitud, inclusion in inclusiones:
            if y < 100:
                c.showPage()
                y = height - 50
                c.setFont("Helvetica", 10)

            texto = (
                f"Solicitud ID: {solicitud.id} | Estudiante: {solicitud.carne_estudiante} | "
                f"Tipo: {solicitud.tipo_rel.nombre} | Estado: {solicitud.estado_rel.nombre} | "
                f"Curso: {inclusion.curso} | Grupo: {inclusion.numero_grupo}"
            )

            # Dividir el texto en líneas ajustadas
            lineas = wrap(texto, width=max_line_width)
            for linea in lineas:
                c.drawString(50, y, linea)
                y -= 15

        c.save()
        buffer.seek(0)
        return buffer


    @staticmethod
    def generar_excel_inclusiones():
        buffer = BytesIO()
        wb = Workbook()
        ws = wb.active
        ws.title = "Inclusiones"

        # Encabezados
        ws.append([
            "Solicitud ID", "Estudiante", "Tipo", "Estado", "Curso", "Grupo"
        ])

        inclusiones = SolicitudesService.obtener_solicitudes_con_inclusion()
        
        for solicitud, inclusion in inclusiones:
            ws.append([
                solicitud.id,
                solicitud.carne_estudiante,
                solicitud.tipo_rel.nombre,
                solicitud.estado_rel.nombre,
                inclusion.curso,
                inclusion.numero_grupo
            ])

        wb.save(buffer)
        buffer.seek(0)
        return buffer

    @staticmethod
    def generar_excel_levantamientos():
        buffer = BytesIO()
        wb = Workbook()
        ws = wb.active
        ws.title = "Levantamientos"

        # Encabezados
        ws.append([
            "Solicitud ID", "Estudiante", "Tipo", "Estado", "Curso a Levantar", "Curso a Matricular"
        ])

        levantamientos = SolicitudesService.obtener_solicitudes_con_levantamiento()
        
        for solicitud, levantamiento in levantamientos:
            ws.append([
                solicitud.id,
                solicitud.carne_estudiante,
                solicitud.tipo_rel.nombre,
                solicitud.estado_rel.nombre,
                levantamiento.curso_levantar,
                levantamiento.curso_matricular
            ])

        wb.save(buffer)
        buffer.seek(0)
        return buffer