import fitz  # PyMuPDF
import re

def read_horario():
    
    # Ruta del archivo PDF
    pdf_path = "informe matricula.pdf"

    # Abrir el PDF
    with fitz.open(pdf_path) as pdf:
        texto = ""
        for pagina in pdf:  # Iterar sobre todas las páginas
            texto += pagina.get_text("text") + "\n"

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
            subhorario[0] = dias_semana[subhorario[0]]
            horarios_final.append(subhorario)

    print(horarios_final)
    
    return horarios_final
        

