from services.extracted_files import get_cursos_registro_notas


def get_curso(codigo_curso):
    
    cursos = get_cursos_registro_notas()
    
    for curso in cursos:
        
        if curso[-1] == codigo_curso:
            
            return curso
        
    return False


def validate_aprobado_nota_50(codigo_curso):
    
    curso = get_curso(codigo_curso)
    
    if(curso[1] > 50):
        return True
    return False
        
    

def validate_estado_curso(codigo_curso):
    
    curso = get_curso(codigo_curso)
    
    estados_curso = {"AC", "RPA", "IN", "RTJ", "RTEP", "RT"}
    
    if(curso[0] not in estados_curso):
        return True
    return False
    
   
        
        
