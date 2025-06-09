from flask import Blueprint, send_file
from application.services.reporte_service import ReporteService
from middleware.jwt_decorators import role_required

reporte_bp = Blueprint('reporte', __name__, url_prefix='/reporte')

    
# Esta ruta es para descargar el reporte de solicitudes en formato PDF
@reporte_bp.route('/pdf', methods=['GET'])
@role_required('Asistente', "Administrador")
def generar_reporte_pdf():
    pdf_buffer = ReporteService.generar_reporte_pdf_solicitudes()
    return send_file(
        pdf_buffer,
        as_attachment=True,
        download_name='reporte_solicitudes.pdf',
        mimetype='application/pdf'
    )
    
# Esta ruta es para descargar el reporte de solicitudes en formato Excel
@reporte_bp.route('/excel', methods=['GET'])
@role_required('Asistente', "Administrador")
def generar_reporte_excel():
    excel_buffer = ReporteService.generar_reporte_excel_solicitudes()
    return send_file(
        excel_buffer,
        as_attachment=True,
        download_name='reporte_solicitudes.xlsx',
        mimetype='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    )