from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas
from reportlab.platypus import SimpleDocTemplate, Table, TableStyle, Paragraph, Spacer
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from openpyxl.utils import get_column_letter
from openpyxl.styles import Font, PatternFill, Alignment
from io import BytesIO
from textwrap import wrap
from openpyxl import Workbook

from application.services.solicitudes_service import SolicitudesService

class ReporteService:
    
    @staticmethod
    def generar_reporte_excel_solicitudes():
        wb = Workbook()
        ws = wb.active
        ws.title = "Solicitudes"

        # Datos
        levantamientos = SolicitudesService.obtener_solicitudes_con_levantamiento()
        inclusiones = SolicitudesService.obtener_solicitudes_con_inclusion()

        # Estilos
        header_fill = PatternFill(start_color="4F81BD", end_color="4F81BD", fill_type="solid")
        header_font = Font(color="FFFFFF", bold=False)
        center_alignment = Alignment(horizontal="center", vertical="center")

        # Encabezados y orden de columnas
        headers_levantamientos = [
            "Carne", "Periodo", "Año", "Curso a matricular", "Curso a levantar", "Estado"
        ]

        headers_inclusiones = [
            "Carne", "Periodo", "Año", "Curso a matricular", "Curso a levantar", "Grupo", "Estado"
        ]

        def escribir_tabla(titulo, data, headers, start_row):
            ws.cell(row=start_row, column=1, value=titulo).font = Font(bold=True, size=14)
            current_row = start_row + 2

            # Escribir encabezado
            for col_num, header in enumerate(headers, 1):
                cell = ws.cell(row=current_row, column=col_num, value=header)
                cell.fill = header_fill
                cell.font = header_font
                cell.alignment = center_alignment
            current_row += 1

            # Escribir filas con fondo alternado
            for i, solicitud in enumerate(data):
                fill = PatternFill(start_color="FFFFFF", end_color="FFFFFF", fill_type="solid") if i % 2 == 0 else PatternFill(start_color="F2F2F2", end_color="F2F2F2", fill_type="solid")

                if titulo == "Solicitudes de Levantamiento":
                    fila = [
                        solicitud.get("carne_estudiante", "-"),
                        solicitud.get("periodo", "-"),
                        solicitud.get("anho", "-"),
                        solicitud.get("curso_matricular", "-"),
                        solicitud.get("curso_levantar", "-"),
                        solicitud.get("estado", "-"),
                    ]
                else:  # inclusiones
                    fila = [
                        solicitud.get("carne_estudiante", "-"),
                        solicitud.get("periodo", "-"),
                        solicitud.get("anho", "-"),
                        solicitud.get("curso_matricular", "-"),
                        solicitud.get("curso_levantar", "-"),
                        solicitud.get("numero_grupo", "-"),
                        solicitud.get("estado", "-"),
                    ]

                for col_num, value in enumerate(fila, 1):
                    cell = ws.cell(row=current_row, column=col_num, value=value)
                    cell.fill = fill
                    cell.alignment = center_alignment
                current_row += 1

            # Ajustar ancho columnas según headers
            col_widths = {
                "Carne": 20,
                "Periodo": 10,
                "Año": 10,
                "Curso a matricular": 20,
                "Curso a levantar": 20,
                "Grupo": 15,
                "Estado": 15,
            }

            for col_num, header in enumerate(headers, 1):
                ws.column_dimensions[get_column_letter(col_num)].width = col_widths.get(header, 15)

            return current_row + 1  # fila donde termina + 1 para siguiente tabla

        fila_siguiente = escribir_tabla("Solicitudes de Levantamiento", levantamientos, headers_levantamientos, 1)
        escribir_tabla("Solicitudes de Inclusión", inclusiones, headers_inclusiones, fila_siguiente)

        # Guardar en memoria y retornar
        buffer = BytesIO()
        wb.save(buffer)
        buffer.seek(0)
        return buffer
    
    @staticmethod
    def generar_reporte_pdf_solicitudes():
        buffer = BytesIO()
        
        left_margin = right_margin = 50
        page_width, page_height = letter
        usable_width = page_width - left_margin - right_margin
        
        doc = SimpleDocTemplate(buffer, pagesize=letter,
                                rightMargin=right_margin, leftMargin=left_margin,
                                topMargin=50, bottomMargin=50)

        styles = getSampleStyleSheet()
        elements = []

        titulo = Paragraph("Reporte de Solicitudes", styles['Title'])
        elements.append(titulo)
        elements.append(Spacer(1, 12))

        levantamientos = SolicitudesService.obtener_solicitudes_con_levantamiento()
        inclusiones = SolicitudesService.obtener_solicitudes_con_inclusion()

        def crear_tabla(solicitudes, titulo_tabla):
            elements.append(Spacer(1, 12))
            elements.append(Paragraph(titulo_tabla, styles['Heading2']))
            elements.append(Spacer(1, 6))

            if titulo_tabla == "Solicitudes de Levantamiento":
                header = [
                    "Carne", "Periodo", "Año", "Curso a matricular", "Curso a levantar", "Estado"
                ]
            else:  # Inclusiones
                header = [
                    "Carne", "Periodo", "Año", "Curso a matricular", "Curso a levantar", "Grupo", "Estado"
                ]
            
            header_style = ParagraphStyle(
                'header_style',
                parent=styles['Normal'],
                textColor=colors.white,
                alignment=1,  # Centrado
                fontSize=12,
                leading=14
            )

            data = [[Paragraph(h, header_style) for h in header]]

            for s in solicitudes:
                if titulo_tabla == "Solicitudes de Levantamiento":
                    fila = [
                        Paragraph(str(s.get("carne_estudiante", "-")), styles['Normal']),
                        Paragraph(str(s.get("periodo", "-")), styles['Normal']),
                        Paragraph(str(s.get("anho", "-")), styles['Normal']),
                        Paragraph(str(s.get("curso_matricular", "-")), styles['Normal']),
                        Paragraph(str(s.get("curso_levantar", "-")), styles['Normal']),
                        Paragraph(str(s.get("estado", "-")), styles['Normal']),
                    ]
                else:
                    fila = [
                        Paragraph(str(s.get("carne_estudiante", "-")), styles['Normal']),
                        Paragraph(str(s.get("periodo", "-")), styles['Normal']),
                        Paragraph(str(s.get("anho", "-")), styles['Normal']),
                        Paragraph(str(s.get("curso_matricular", "-")), styles['Normal']),
                        Paragraph(str(s.get("curso_levantar", "-")), styles['Normal']),
                        Paragraph(str(s.get("numero_grupo", "-")), styles['Normal']),
                        Paragraph(str(s.get("estado", "-")), styles['Normal']),
                    ]
                data.append(fila)

            # Anchos proporcionales (ajusta según el número de columnas)
            num_cols = len(header)
            col_widths = [usable_width / num_cols] * num_cols

            style = TableStyle([
                ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#4F81BD')),  # Fondo azul
                ('TEXTCOLOR',(0,0),(-1,0),colors.white),                    # Texto blanco en header
                ('ALIGN',(0,0),(-1,0),'CENTER'),
                ('VALIGN',(0,0),(-1,-1),'TOP'),
                ('FONTSIZE', (0,0), (-1,0), 12),
                ('BOTTOMPADDING', (0,0), (-1,0), 8),
                ('BACKGROUND',(0,1),(-1,-1),colors.whitesmoke),
                ('GRID', (0,0), (-1,-1), 0.5, colors.grey),
            ])

            tabla = Table(data, colWidths=col_widths, hAlign='LEFT')
            tabla.setStyle(style)
            elements.append(tabla)

        crear_tabla(levantamientos, "Solicitudes de Levantamiento")
        crear_tabla(inclusiones, "Solicitudes de Inclusión")

        doc.build(elements)
        buffer.seek(0)
        return buffer

    
    