from validations.validate_curso_levantamiento import validate_curso_levantable
from validations.validate_registro_curso import validate_aprobado_nota_50, validate_estado_curso
from repositories.solicitudes_repository import SolicitudesLevantamientoRepository

def approve_levantamiento_requests(id_solicitud, curso_matricular, curso_levantar):
    
    solicitudes = SolicitudesLevantamientoRepository.get_solicitud_filter_by_id(id_solicitud)
    
    for solicitud in solicitudes:
        
        curso_matricular = solicitud.curso_matricular
        curso_levantar = solicitud.curso_levantar
    
        if(validate_curso_levantable(curso_matricular, curso_levantar) == False):
            return False
        
        if (validate_aprobado_nota_50(curso_matricular, curso_levantar) == False):
            return False
        
        if (validate_estado_curso(curso_matricular, curso_levantar) == False):
            return False
    
    
    # La solicitud de levantamiento cumple con todo lo necesario
    return True

    
    
    
    
    
    
    
    