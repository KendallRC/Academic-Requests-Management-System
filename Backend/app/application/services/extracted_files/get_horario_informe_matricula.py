import fitz  # PyMuPDF
import re

def get_horario():
    
    # Ruta del archivo PDF
    pdf_path = "C://Users//Pc Lenovo//Documents//TEC//Levantamiento-de-Requisitos-e-Inclusiones//Backend//app//application//services//extracted_files//informe matricula.pdf"

    # Abrir el PDF
    with fitz.open(pdf_path) as pdf:
        texto = ""
        for pagina in pdf:  # Iterar sobre todas las páginas
            texto += pagina.get_text("text") + "\n"
    
    
    resultados = {}
    
    
    carne = re.search(r'Carrera\s*(\d{10})', texto, re.DOTALL).group(1)
    resultados["carne"] = carne
    
    semestre_año = re.search(r'SEMESTRE\s*(\d+)\s*(\d{4})', texto)
    semestre = semestre_año.group(1)
    año = semestre_año.group(2)
    
    resultados["semestre"] = int(semestre)
    resultados["anho"] = int(año)
    
            
    # Expresión regular para extraer el contenido entre "Horario" y "Simbología"
    match = re.search(r'Horario(.*?)Simbología', texto, re.DOTALL)

    if match:
        contenido_extraido = match.group(1).strip()
        
    else:
        print("No se encontró la sección deseada.")
        
    # Expresión regular para encontrar cursos
    cursos = re.split(r'(?=(?:[A-Z]\d)(?!.*-))', contenido_extraido.strip())
            
    horarios = []
            
    for curso in cursos:
        
        # Buscar el segundo horario manualmente
        horarios.append(re.findall(r"([A-Z]{1})\s+([\d:]+)\s*-\s*([\d:]+)", curso))

    dias_semana = {
        'L': 'Lunes',
        'K': 'Martes',
        'M': 'Miércoles',
        'J': 'Jueves',
        'V': 'Viernes',
        'S': 'Sábado',
    }

  
    horarios_final = []
    for horario in horarios:
        for subhorario in horario:
            subhorario = list(subhorario)
            subhorario_dict = {
                'dia': dias_semana[subhorario[0]],
                'hora_entrada': subhorario[1],
                'hora_salida': subhorario[2]
            }
            horarios_final.append(subhorario_dict)

    resultados["horario"] = horarios_final
    
    return resultados
        
get_horario()
