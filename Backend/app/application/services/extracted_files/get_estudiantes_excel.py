import pandas as pd
import os

def procesar_archivo_usuarios(archivo):
    # Procesa un archivo Excel con información de usuarios para realizar operaciones CRUD
    
    try:
        # Leer el archivo Excel
        df = pd.read_excel(archivo, sheet_name=0, engine='openpyxl')

        # Verificar columnas requeridas
        columnas_requeridas = ['Carne', 'Nombre', 'Apellido', 'Email', 'Contrasena','Rol']
        if not all(col in df.columns for col in columnas_requeridas):
            print("Error: El archivo no contiene las columnas requeridas")
            print(f"Columnas requeridas: {', '.join(columnas_requeridas)}")
            print(f"Columnas encontradas: {', '.join(df.columns)}")
            return None

        rol_map = { # No me acuerdo bien si hay otro rol :D
            'Administrador': 1,
            'Estudiante': 2
        }


        # Procesar cada registro
        usuarios = []
        for _, row in df.iterrows():
            if pd.isnull(row['Carne']) or pd.isnull(row['Nombre']):
                continue  # Saltar filas incompletas o con datos corruptos
            
            rol = rol_map.get(str(row['Rol']).strip().lower())
            if rol is None:
                raise ValueError(f"Rol inválido: {row['rol']}")

            usuario = {
                'carne': str(row['Carne']).strip(),
                'nombre': str(row['Nombre']).strip(),
                'apellido': str(row['Apellido']).strip(),
                'correo': str(row['Email']).strip(),
                'contrasena': str(row['Contrasena']).strip(),
                'rol': rol
            }
            
            usuarios.append(usuario)
        

        print("\nProcesamiento completado")
        print(f"Total de usuarios procesados: {len(usuarios)}")
        print(f"Usuarios procesados: {', '.join([u['carne'] for u in usuarios])}")
        return usuarios

    except Exception as e:
        print(f"Error al procesar el archivo: {str(e)}")
        return None

