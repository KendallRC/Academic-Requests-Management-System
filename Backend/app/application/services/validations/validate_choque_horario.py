from services.extracted_files import get_horario_informe_matricula

def validate_choque_horario(horario_curso):
    
    horario_estudiante = get_horario_informe_matricula()
    
    if(horario_curso in horario_estudiante):
        return False
    
    return True


    