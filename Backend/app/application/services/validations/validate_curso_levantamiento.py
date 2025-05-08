from repositories.curso_repository import CursosLevantamientoRepository
from application.dtos.curso_dto import CursoDTO

def validate_curso_levantable(codigo_curso_matricular, codigo_curso_levantar):
    # Llamar al repositorio para obtener el tipo del curso
    tipo_curso_levantar = CursosLevantamientoRepository.get_tipo_curso_levantar(codigo_curso_matricular, codigo_curso_levantar)
    
    if(tipo_curso_levantar == "levantable"): # levantable o indispensable
        return True
    
    return False
