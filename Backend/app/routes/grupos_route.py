from flask import Blueprint, request, jsonify
from repositories.grupo_repository import GruposRepository
from application.services.cursos_service import CursosService
from middleware.jwt_decorators import role_required
from application.dtos.grupo_dto import GrupoDTO

grupo_bp = Blueprint('grupos', __name__, url_prefix='/grupos')

# Ruta para obtener todos los grupos
@grupo_bp.route('/', methods=['GET'])
@role_required('Asistente', 'Estudiante', "Administrador")
def obtener_grupos():
    grupos = GruposRepository.get_all()
    
    grupos = [GrupoDTO(grupo).to_dict() for grupo in grupos]
    return jsonify(grupos), 200

# Ruta para obtener todos los grupos
@grupo_bp.route('/filter_by_codigo_curso', methods=['GET'])
@role_required('Estudiante', 'Asistente', "Administrador")
def obtener_grupos_por_codigo_curso():
    codigo_curso = request.args.get('codigo_curso')
    grupos = GruposRepository.get_filter_by_codigo(codigo_curso)
    if grupos:
        grupos = [GrupoDTO(grupo).to_dict() for grupo in grupos]
        return jsonify(grupos), 200
       
    return jsonify({'error': 'No hay grupos con el código de curso especificado'}), 400


# Ruta para obtener todos los grupos
@grupo_bp.route('/get_grupo', methods=['GET'])
@role_required('Estudiante', 'Asistente', "Administrador")
def get_grupo():
    codigo_curso = request.args.get('codigo_curso')
    numero_grupo = request.args.get('numero_grupo')
    grupo = GruposRepository.get_grupo(codigo_curso, numero_grupo)

    if grupo:
        return jsonify(GrupoDTO(grupo).to_dict()), 200
       
    return jsonify({'error': 'No hay grupos con el código de curso especificado'}), 400

# Ruta para actualizar un grupo por código de curso y número
@grupo_bp.route('/update_grupo', methods=['PUT'])
@role_required('Asistente', "Administrador")
def update_grupo():
    datos = request.get_json()
    codigo = datos.get('codigo_curso')
    numero = datos.get('numero')
    cupos = datos.get('cupos')
    horarios = datos.get('horarios')
    
    grupo_actualizado = CursosService.update_grupo(codigo, numero, cupos, horarios)
    if grupo_actualizado:
        return jsonify("Se actualizó correctamente"), 200
    return jsonify({'error': 'Grupo no encontrado o datos inválidos'}), 400


# Ruta para eliminar un grupo por código de curso y número
@grupo_bp.route('/<codigo_curso>', methods=['DELETE'])
@role_required('Asistente', 'Administrador')
def eliminar_grupo(codigo_curso):
    
    data = request.get_json()
    grupos = data["grupos"]
    
    print("Los grupos son ", grupos)
    
    exito = CursosService.delete_grupos(grupos, codigo_curso)
    
    if exito:
        return jsonify({'mensaje': 'Grupos eliminados correctamente'}), 200
    return jsonify({'mensaje': 'Grupo no encontrado'}), 404

