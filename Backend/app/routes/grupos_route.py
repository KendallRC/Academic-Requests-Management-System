from flask import Blueprint, request, jsonify
from repositories.grupo_repository import GruposRepository
from application.services.cursos_service import CursosService
from middleware.jwt_decorators import role_required
from application.dtos.grupo_dto import GrupoDTO

grupo_bp = Blueprint('grupos', __name__, url_prefix='/grupos')

# Ruta para crear un grupo
@grupo_bp.route('/crear_grupo', methods=['POST'])
@role_required('Asistente', "Administrador")
def crear_grupo():
    data = request.get_json()
    codigo_curso, numero, cupos, horarios = data.get('codigo_curso'), data.get('numero'), data.get('cupos'), data.get('horarios')

    nuevo_grupo = CursosService.crear_grupo(codigo_curso, numero, cupos, horarios)

    if nuevo_grupo is not None:
        return jsonify(GrupoDTO.to_dict(nuevo_grupo)), 201
    return jsonify({'error': 'Error al crear el grupo. Puede que ya exista o haya datos inválidos.'}), 400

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

# Ruta para actualizar un grupo por código de curso y número
@grupo_bp.route('/modificar_grupo', methods=['POST'])
@role_required('Asistente', "Administrador")
def modificar_grupo():
    datos = request.get_json()
    codigo, numero, cupos, horarios = datos.get('codigo_curso'), datos.get('numero'), datos.get('cupos'), datos.get('horarios')
    grupo_actualizado = GruposRepository.update_grupo(codigo, numero, cupos, horarios)
    if grupo_actualizado:
        return jsonify(GrupoDTO.to_dict(grupo_actualizado)), 200
    return jsonify({'error': 'Grupo no encontrado o datos inválidos'}), 400


# Ruta para eliminar un grupo por código de curso y número
@grupo_bp.route('/<codigo_curso>', methods=['DELETE'])
@role_required('Asistente', 'Administrador')
def eliminar_grupo(codigo_curso):
    
    data = request.get_json()
    grupos = data["grupos"]
    
    exito = CursosService.delete_grupos(grupos, codigo_curso)
    
    if exito:
        return jsonify({'mensaje': 'Grupos eliminados correctamente'}), 200
    return jsonify({'mensaje': 'Grupo no encontrado'}), 404

