from repositories.curso_repository import CursoRepository
from application.dtos.curso_dto import CursoDTO

def validate_curso_levantamiento(codigo_curso_matricular, codigo_curso_levantar):
    # Llamar al repositorio para obtener el tipo del curso
    tipo_curso_levantar = CursoRepository.get_tipo_curso_levantar(codigo_curso_matricular, codigo_curso_levantar)
    
    if(tipo_curso_levantar == "levantable"): # levantable o indispensable
        return True
    
    return False
