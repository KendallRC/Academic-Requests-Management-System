from domain.anteproyecto import Anteproyecto, EstadoAnteproyecto
from domain.usuario import Usuario
from extensions import db
from application.dtos.anteproyecto_dto import AnteproyectoDTO

class AnteproyectosRepository:

    def anteproyectos_desde_excel(lista_datos):
        # Procesa una lista de diccionarios y crea usuarios en la base de datos.
        anteproyectos_creados = []
        anteproyectos_omitidos = []  # Lista para registrar los usuarios omitidos

        for data in lista_datos:
            usuario_existente = Usuario.query.filter_by(carne=data['carne']).first()
            if not usuario_existente:
                # Si el carne ya existe, omitir este usuario
                anteproyectos_omitidos.append({
                    'carne': data['carne'],
                    'empresa': data['empresa'],
                    'contexto': data['contexto'],
                    'estado': data['estado']
                })
                continue
            nuevo = Anteproyecto(
                carne=data['carne'],
                empresa=data['empresa'],
                contexto=data['contexto'],
                estado=data['estado']
            )
            db.session.add(nuevo)
            anteproyectos_creados.append(AnteproyectoDTO.to_dict(nuevo))  # Agregar el usuario creado a la lista
        
        print(f"Anteproyectos omitidos: {len(anteproyectos_omitidos)}")
        db.session.commit()  # Confirmar todos los cambios en la base de datos de una sola vez
        return anteproyectos_creados
    
    @staticmethod
    def get_filter_by_estudiante(carne):
        return Anteproyecto.query.filter_by(carne=carne).first()
    
    @staticmethod
    def get_all():
        return Anteproyecto.query.all()
    
    
    @staticmethod
    def create(carne, empresa, contexto, estado):
        
        anteproyecto = Anteproyecto.query.filter_by(carne=carne).first()
        try:
            if not anteproyecto:
                anteproyecto = Anteproyecto(carne=carne, empresa=empresa, contexto=contexto, estado=estado)
                db.session.add(anteproyecto)
                db.session.commit()
                return True 
            else:
                anteproyecto.empresa = empresa
                anteproyecto.contexto = contexto
                anteproyecto.estado = estado
                db.session.commit()
                return True
        except:
            db.session.rollback()
            return False
        
        
class EstadoAnteproyectoRepository:
    
    @staticmethod
    def get_filter_by_descripcion(descripcion):
        return EstadoAnteproyecto.query.filter_by(descripcion=descripcion).first()
        
        