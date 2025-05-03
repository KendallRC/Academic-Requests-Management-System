from repositories.curso_repository import CursoRepository
from application.dtos.curso_dto import CursoDTO

def validate_curso_levantamiento(codigo):
    # Llamar al repositorio para obtener el curso
    curso = CursoRepository.get_codigo_curso(codigo)
    
    if curso:
        curso = CursoDTO(curso)
        # Usamos el método todict() del modelo para convertir el objeto a un diccionario
        return curso.to_dict()  # Devuelve el diccionario con los datos del curso
    
    return None
