from flask import Blueprint, jsonify, request
from repositories.curso_repository import CursoRepository

curso_bp = Blueprint('curso', __name__, url_prefix='/curso')

#Crear un curso
@curso_bp.route('/', methods=['POST'])
def crear_curso():
    data = request.json
    codigo = data.get('codigo')
    nombre = data.get('nombre')
    estado = data.get('estado', True)
    
    curso = CursoRepository.save(codigo, nombre, estado)
    if not curso:
        return jsonify({'message': 'El curso ya existe'}), 400
    return jsonify({'message': 'Curso creado exitosamente'}), 201


# Obtener todos los cursos
@curso_bp.route('/get_all', methods=['GET'])
def obtener_todos():
    cursos = CursoRepository.get_all()
    resultado = [{'codigo': c.codigo, 'nombre': c.nombre, 'estado': c.estado} for c in cursos]
    return jsonify(resultado), 200


#Obtener curso por código
@curso_bp.route('/codigo/<codigo>', methods=['GET'])
def obtener_por_codigo(codigo):
    curso = CursoRepository.get_by_codigo(codigo)
    if curso:
        return jsonify({'codigo': curso.codigo, 'nombre': curso.nombre, 'estado': curso.estado}), 200
    return jsonify({'message': 'Curso no encontrado'}), 404


#Obtener cursos por estado (true o false como query param)
@curso_bp.route('/by_state', methods=['GET'])
def obtener_por_estado():
    estado = request.args.get('estado', default=1) # posiblemente hay que cambiar a valores como true o false
    cursos = CursoRepository.get_all_by_estado(estado)
    resultado = [{'codigo': c.codigo, 'nombre': c.nombre, 'estado': c.estado} for c in cursos]
    return jsonify(resultado), 200


#Editar un curso
@curso_bp.route('/editar/<codigo>', methods=['PUT'])
def editar_curso(codigo):
    data = request.json
    nombre = data.get('nombre')
    estado = data.get('estado')
    
    curso = CursoRepository.edit(codigo, nombre, estado)
    if curso:
        return jsonify({'message': 'Curso actualizado exitosamente'}), 200
    return jsonify({'message': 'Curso no encontrado'}), 404


#Eliminar un curso
@curso_bp.route('/eliminar/<codigo>', methods=['DELETE'])
def eliminar_curso(codigo):
    eliminado = CursoRepository.delete(codigo)
    if eliminado:
        return jsonify({'message': 'Curso eliminado exitosamente'}), 200
    return jsonify({'message': 'Curso no encontrado'}), 404
