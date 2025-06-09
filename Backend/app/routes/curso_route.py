from flask import Blueprint, jsonify, request
from repositories.curso_repository import CursoRepository, CursosLevantamientoRepository
from middleware.jwt_decorators import role_required
from application.services.cursos_service import CursosService
from application.dtos.curso_dto import CursoDTO

curso_bp = Blueprint('curso', __name__, url_prefix='/curso')


# Ruta para crear un curso
# Recibe un JSON con los campos: codigo (str), nombre (str), y opcionalmente estado (bool).
# Crea un nuevo curso si no existe y retorna un mensaje de éxito. Si ya existe, devuelve un error 400.
@curso_bp.route('', methods=['POST'])
@role_required('Asistente', "Administrador")
def crear_curso():
    data = request.json
    codigo = data.get('codigo')
    nombre = data.get('nombre')
    cursos_indispensables = data.get('cursos_indispensables')
    cursos_levantables = data.get('cursos_levantables')

    curso = CursosService.create(codigo, nombre, cursos_indispensables, cursos_levantables)
    if not curso:
        return jsonify({'message': 'El curso ya existe'}), 400
    return jsonify({'message': 'Curso creado exitosamente'}), 201


# Ruta para obtener todos los cursos
# No recibe parámetros. Retorna una lista con todos los cursos registrados.
@curso_bp.route('/get_all', methods=['GET'])
@role_required('Asistente', 'Administrador', 'Estudiante')
def obtener_todos():
    return jsonify(CursosService.get_all()), 200


# Ruta para obtener un curso por su código
# Recibe el código del curso como parámetro en la URL.
# Retorna los datos del curso si se encuentra, o un error 404 si no existe.
@curso_bp.route('/codigo/<codigo>', methods=['GET'])
@role_required('Asistente', "Administrador")
def obtener_por_codigo(codigo):
    curso = CursoRepository.get_by_codigo(codigo)
    if curso:
        return jsonify({'codigo': curso.codigo, 'nombre': curso.nombre, 'estado': curso.estado}), 200
    return jsonify({'message': 'Curso no encontrado'}), 404


# Ruta para obtener los cursos que están activos para el proceso de inclusion
# Recibe un parámetro de consulta "estado" (true o false).
# Retorna una lista de cursos que coinciden con ese estado.
@curso_bp.route('/by_state', methods=['GET'])
@role_required('Asistente', 'Estudiante', "Administrador")
def obtener_por_estado():
    estado = request.args.get('estado', default=1)
    cursos = CursoRepository.get_all_by_estado(estado)
    resultado = [{'codigo': c.codigo, 'nombre': c.nombre, 'estado': c.estado} for c in cursos]
    return jsonify(resultado), 200


# Ruta para editar un curso
# Recibe el código del curso como parámetro en la URL.
# Recibe un JSON con los campos a modificar: nombre (str) y estado (bool).
# Actualiza los datos del curso si existe y retorna un mensaje de éxito. Si no existe, retorna error 404.
@curso_bp.route('/editar/<codigo>', methods=['PUT'])
@role_required('Asistente', "Administrador")
def editar_curso(codigo):
    data = request.json
    nombre = data.get('nombre')
    estado = data.get('estado')
    cursos_indispensables = data.get('cursos_indispensables')
    cursos_levantables = data.get('cursos_levantables')
    cursos_inactivar = data.get('cursos_inactivar')
    grupos = data.get('grupos')
    
    curso = CursosService.update(codigo, nombre, estado, cursos_indispensables, 
                                 cursos_levantables, cursos_inactivar, grupos)
    
    if curso:
        return jsonify({'message': 'Curso actualizado exitosamente'}), 200
    return jsonify({'message': 'Curso no encontrado'}), 404


# Ruta para eliminar un curso
# Recibe el código del curso como parámetro en la URL.
# Elimina el curso si existe y retorna un mensaje de éxito. Si no existe, retorna error 404.
@curso_bp.route('', methods=['DELETE'])
@role_required('Asistente', "Administrador")
def eliminar_curso():
    data = request.json
   
    codigos_cursos = data["codigos_cursos"]
    
    CursosService.delete(codigos_cursos)
    
    return jsonify({'message': 'Cursos eliminados exitosamente'}), 200


# Ruta que recibe el codigo de un curso y retorna los posibles a levantar
@curso_bp.route('/posibles_levantar', methods=['GET'])
@role_required('Estudiante', 'Asistente', "Administrador")
def get_posibles_levantar():
    codigo = request.args.get('codigo_curso_matricular')
    
    cursos = CursosLevantamientoRepository.get_cursos_levantables_by_curso_matricular(codigo)

    cursos = [CursoDTO(curso).to_dict() for curso in cursos]

    return jsonify(cursos), 200

# Ruta que recibe el codigo de un curso y retorna los indispensables
@curso_bp.route('/indispensables', methods=['GET'])
@role_required('Estudiante', 'Asistente', "Administrador")
def get_indispensables():
    codigo = request.args.get('codigo_curso_matricular')
    
    cursos = CursosLevantamientoRepository.get_cursos_indispensables_by_curso_matricular(codigo)

    cursos = [CursoDTO(curso).to_dict() for curso in cursos]
    print(cursos)
    return jsonify(cursos), 200
   
   