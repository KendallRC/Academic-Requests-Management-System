from flask import Blueprint, request, jsonify
from repositories.anteproyectos_repository import AnteproyectosRepository
from application.services.anteproyectos_service import AnteproyectosService
from application.services.extracted_files.get_info_anteproyecto import get_info_anteproyecto
from middleware.jwt_decorators import role_required


anteproyecto_bp = Blueprint('anteproyectos', __name__, url_prefix='/anteproyectos')

# Ruta para registrar anteproyectos
# Recibe el anteproyecto en excel
@anteproyecto_bp.route('/anteproyectos_excel', methods=['POST'])
@role_required('Profesora', 'Administrador')
def registrar_usuarios_excel():
    
    # Endpoint para registrar usuarios desde un archivo Excel.
    
    # Verificar si se envió un archivo
    if 'archivo' not in request.files:
        return jsonify({"error": "No se proporcionó un archivo"}), 400

    archivo = request.files['archivo']

    try:
        # Llamar a la función existente para procesar el archivo Excel
        anteproyectos = get_info_anteproyecto(archivo)

        if not anteproyectos:
            return jsonify({"error": "No se encontraron usuarios válidos en el archivo"}), 400

        # Crear usuarios en la base de datos
        anteproyectos_creados = AnteproyectosRepository.anteproyectos_desde_excel(anteproyectos)
        
        return jsonify(anteproyectos_creados), 201

    except Exception as e:
        return jsonify({"error": f"Error al procesar el archivo: {str(e)}"}), 500
    

# Ruta que retorna todos los anteproyectos
@anteproyecto_bp.route('/get_all', methods=['GET'])
@role_required('Profesora', 'Administrador')
def get_all():
    return jsonify(AnteproyectosService.get_all()), 200


# Ruta para agregar los anteproyectos manualmente
@anteproyecto_bp.route('/agregar_anteproyecto', methods=['POST'])
@role_required('Profesora', 'Administrador')
def create_anteproyecto():
    
    data = request.json
    
    carne = data['carne']
    empresa = data['empresa']
    contexto = data['contexto']
    estado = data['estado']
    
    if AnteproyectosService.create(carne, empresa, contexto, estado) is None:
        return jsonify({"error": "Error al crear el anteproyecto"}), 400
    return jsonify("Se creó correctamente"), 201


