import pdfplumber

def get_cursos_notas():
    
    # Ruta del archivo PDF
    pdf_path = "C://Users//Pc Lenovo//Documents//TEC//Levantamiento-de-Requisitos-e-Inclusiones//Backend//app//application//services//extracted_files//2022049438_Registro de notas-Todas las materias.pdf"

    # Lista para almacenar las materias extraídas
    resultados = {}
    cursos = []

    # Abrir y leer el PDF
    with pdfplumber.open(pdf_path) as pdf:
        for page in pdf.pages:
            text = page.extract_text()
            
            if text:
                # Buscar líneas que contengan materias
                for line in text.split("\n"):
                    
                    if "carne" in line:
                        resultados["carne"] = line[-10:]
                  
                    parts = line.split(" ")  # Separar por espacios
                
                    #######################  CASO 1 ########################
                    # Caso para las materias que aparecen con año
                    # Las lineas deben dividirse en mas de 3 columnas (año, estado, nota, materia...)
                    # Deben empezar por un numero (año)
                    # La columna 1 debe tener solo letras (estado)
                    if(len(parts) > 3 and parts[0].isdigit() and parts[1].isalpha()):
                        estado = parts[1]
                        nota = int(parts[2])  
                        curso = " ".join(parts[3:-3]) 
                        codigo_curso = curso.split("-")[1]
                        curso = curso.split("-")[0]
                        cursos.append((estado, nota, curso, codigo_curso))
                        
                    #######################  CASO 2 ########################
                    # Caso para las materias que aparecen sin año
                    # Las lineas deben dividirse en mas de 3 columnas (año, estado, nota, materia...)
                    # La columna 1 debe tener solo letras (estado)
                    # La columna 2 debe ser un numero (año)
                    if len(parts) > 3 and parts[0].isalpha() and parts[1].isdigit():
                        estado = parts[0]
                        nota = int(parts[1])
                        curso = " ".join(parts[2:-3])
                        codigo_curso = curso.split("-")[1]
                        curso = curso.split("-")[0]
                        cursos.append((estado, nota, curso, codigo_curso))


    resultados["cursos"] = cursos
               
    
    return resultados

    
get_cursos_notas()