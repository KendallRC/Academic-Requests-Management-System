import pdfplumber

def get_cursos_notas(pdf_file):

    # Lista para almacenar las materias extraídas
    resultados = {}
    cursos = []

    # Abrir y leer el PDF
    with pdfplumber.open(pdf_file) as pdf:
        for page in pdf.pages:
            text = page.extract_text()
            
            if text:
                # Buscar líneas que contengan materias
                for line in text.split("\n"):
                    
                    if "Carné" in line:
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
                        try:
                            codigo_curso = curso.split("-")[1]
                        except:
                            continue
                        
                        curso = curso.split("-")[0]
                        
                        curso_dict = {
                            "estado": estado,
                            "nota": nota,
                            "codigo": codigo_curso
                        }
                        
                        cursos.append(curso_dict)
                        
                    #######################  CASO 2 ########################
                    # Caso para las materias que aparecen sin año
                    # Las lineas deben dividirse en mas de 3 columnas (año, estado, nota, materia...)
                    # La columna 1 debe tener solo letras (estado)
                    # La columna 2 debe ser un numero (año)
                    if len(parts) > 3 and parts[0].isalpha() and parts[1].isdigit():
                        estado = parts[0]
                        nota = int(parts[1])
                        curso = " ".join(parts[2:-3])
                        try:
                            codigo_curso = curso.split("-")[1]
                        except:
                            continue
                        curso = curso.split("-")[0]
                        curso_dict = {
                            "estado": estado,
                            "nota": nota,
                            "codigo": codigo_curso
                        }

                        cursos.append(curso_dict)


    resultados["cursos"] = cursos
               
    
    return resultados
