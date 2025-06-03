import pandas as pd
import os

# procesa el archivo de anteproyectos en formato Excel
def get_info_anteproyecto(file):
   
    # validar que el archivo sea un Excel
    try:
        # leer el archivo 
        df = pd.read_excel(file, sheet_name=0, engine='openpyxl')

        # verifica las columnas 
        columnas_esperadas = ['Carnet', 'Empresa', 'Actividad de empresa', 'Estado del proyecto']
        if not all(col in df.columns for col in columnas_esperadas):
            print("Error: El archivo no contiene las columnas esperadas.")
            return None

        rol_map = { 
            'aprobado': 1,
            'pendiente': 2
        }

        # extrae los datos 
        anteproyectos = []
        for _, row in df.iterrows():

            estado = rol_map.get(str(row['Estado del proyecto']).strip().lower())
            if estado is None:
                raise ValueError(f"Estado inválido: {row['Estado del proyecto']}")

            proyecto = {
                'carne': str(row['Carnet']).strip(),
                'empresa': str(row['Empresa']).strip(),
                'contexto': str(row['Actividad de empresa']).strip(),
                'estado': estado
            }
            anteproyectos.append(proyecto)
           
        print("Carga de datos exitosa.")
        
        return anteproyectos

    except Exception as e:
        print(f"Error al procesar el archivo: {e}")
        return None

