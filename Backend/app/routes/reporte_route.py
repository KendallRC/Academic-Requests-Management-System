from flask import Blueprint, send_file
from application.services.reporte_service import ReporteService
from middleware.jwt_decorators import role_required

reporte_bp = Blueprint('reporte', __name__, url_prefix='/reporte')


# Esta ruta es para descargar el reporte de levantamientos en formato PDF
@reporte_bp.route('/levantamientos/pdf', methods=['GET'])
@role_required('Asistente', "Administrador")
def generar_reporte_levantamientos():
    pdf_buffer = ReporteService.generar_pdf_levantamientos()
    return send_file(
        pdf_buffer,
        as_attachment=True,
        download_name='reporte_levantamientos.pdf',
        mimetype='application/pdf'
    )

# Esta ruta es para descargar el reporte de inclusiones en formato PDF
@reporte_bp.route('/inclusiones/pdf', methods=['GET'])
def generar_reporte_inclusiones():
    pdf_buffer = ReporteService.generar_pdf_inclusiones()
    return send_file(
        pdf_buffer,
        as_attachment=True,
        download_name='reporte_inclusiones.pdf',
        mimetype='application/pdf'
    )

# Esta ruta es para descargar el reporte de inclusiones en formato Excel
@reporte_bp.route('/inclusiones/excel', methods=['GET'])
def descargar_excel_inclusiones():
    excel_buffer = ReporteService.generar_excel_inclusiones()
    return send_file(
        excel_buffer,
        as_attachment=True,
        download_name='reporte_inclusiones.xlsx',
        mimetype='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    )

# Esta ruta es para descargar el reporte de levantamientos en formato Excel
@reporte_bp.route('/levantamientos/excel', methods=['GET'])
def descargar_excel_levantamientos():
    excel_buffer = ReporteService.generar_excel_levantamientos()
    return send_file(
        excel_buffer,
        as_attachment=True,
        download_name='reporte_levantamientos.xlsx',
        mimetype='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    )