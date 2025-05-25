from flask import Blueprint, jsonify, request
from repositories.curso_repository import CursoRepository
from middleware.jwt_decorators import role_required

curso_bp = Blueprint('curso', __name__, url_prefix='/curso')


# Ruta para crear un curso
# Recibe un JSON con los campos: codigo (str), nombre (str), y opcionalmente estado (bool).
# Crea un nuevo curso si no existe y retorna un mensaje de éxito. Si ya existe, devuelve un error 400.
@role_required('Asistente')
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


# Ruta para obtener todos los cursos
# No recibe parámetros. Retorna una lista con todos los cursos registrados.
@role_required('Asistente', 'Estudiante')
@curso_bp.route('/get_all', methods=['GET'])
def obtener_todos():
    cursos = CursoRepository.get_all()
    resultado = [{'codigo': c.codigo, 'nombre': c.nombre, 'estado': c.estado} for c in cursos]
    return jsonify(resultado), 200


# Ruta para obtener un curso por su código
# Recibe el código del curso como parámetro en la URL.
# Retorna los datos del curso si se encuentra, o un error 404 si no existe.
@role_required('Asistente')
@curso_bp.route('/codigo/<codigo>', methods=['GET'])
def obtener_por_codigo(codigo):
    curso = CursoRepository.get_by_codigo(codigo)
    if curso:
        return jsonify({'codigo': curso.codigo, 'nombre': curso.nombre, 'estado': curso.estado}), 200
    return jsonify({'message': 'Curso no encontrado'}), 404


# Ruta para obtener los cursos que están activos para el proceso de inclusion
# Recibe un parámetro de consulta "estado" (true o false).
# Retorna una lista de cursos que coinciden con ese estado.
@role_required('Asistente', 'Estudiante')
@curso_bp.route('/by_state', methods=['GET'])
def obtener_por_estado():
    estado = request.args.get('estado', default=1)
    cursos = CursoRepository.get_all_by_estado(estado)
    resultado = [{'codigo': c.codigo, 'nombre': c.nombre, 'estado': c.estado} for c in cursos]
    return jsonify(resultado), 200


# Ruta para editar un curso
# Recibe el código del curso como parámetro en la URL.
# Recibe un JSON con los campos a modificar: nombre (str) y estado (bool).
# Actualiza los datos del curso si existe y retorna un mensaje de éxito. Si no existe, retorna error 404.
@role_required('Asistente')
@curso_bp.route('/editar/<codigo>', methods=['PUT'])
def editar_curso(codigo):
    data = request.json
    nombre = data.get('nombre')
    estado = data.get('estado')
    
    curso = CursoRepository.edit(codigo, nombre, estado)
    if curso:
        return jsonify({'message': 'Curso actualizado exitosamente'}), 200
    return jsonify({'message': 'Curso no encontrado'}), 404


# Ruta para eliminar un curso
# Recibe el código del curso como parámetro en la URL.
# Elimina el curso si existe y retorna un mensaje de éxito. Si no existe, retorna error 404.
@role_required('Asistente')
@curso_bp.route('/eliminar/<codigo>', methods=['DELETE'])
def eliminar_curso(codigo):
    eliminado = CursoRepository.delete(codigo)
    if eliminado:
        return jsonify({'message': 'Curso eliminado exitosamente'}), 200
    return jsonify({'message': 'Curso no encontrado'}), 404
