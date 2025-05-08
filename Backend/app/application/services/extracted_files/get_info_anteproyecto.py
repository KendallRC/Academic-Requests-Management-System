import pandas as pd
import os

# procesa el archivo de anteproyectos en formato Excel
def get_info_anteproyecto():
   
    # ruta del archivo 
    file_path = "C:/Users/deyto/OneDrive/Escritorio/anteproyectos.xlsx"

    # validar que el archivo sea un Excel
    if not file_path.endswith('.xlsx'):
        print("Error: El archivo no estÃ¡ en formato .xlsx.")
        return None

    try:
        # leer el archivo 
        df = pd.read_excel(file_path, sheet_name=0, engine='openpyxl')

        # verifica las columnas 
        columnas_esperadas = ['Carnet', 'Nombre del Estudiante', 'Correo', 'Empresa', 'Contexto', 'Estado del proyecto']
        if not all(col in df.columns for col in columnas_esperadas):
            print("Error: El archivo no contiene las columnas esperadas.")
            return None

        # extrae los datos 
        anteproyectos = []
        for _, row in df.iterrows():
            proyecto = {
                'carnet': str(row['Carnet']).strip(),
                'nombre_estudiante': str(row['Nombre del Estudiante']).strip(),
                'correo': str(row['Correo']).strip(),
                'empresa': str(row['Empresa']).strip(),
                'contexto': str(row['Contexto']).strip(),
                'estado_proyecto': str(row['Estado del proyecto']).strip()
            }
            anteproyectos.append(proyecto)
            print(f"Proyecto procesado: {proyecto['carnet']} - {proyecto['nombre_estudiante']}")

        print("Carga de datos exitosa.")
        print(f"Total de anteproyectos procesados: {len(anteproyectos)}")
        return anteproyectos

    except Exception as e:
        print(f"Error al procesar el archivo: {e}")
        return None

print("Ejecutando el script...")
get_info_anteproyecto()