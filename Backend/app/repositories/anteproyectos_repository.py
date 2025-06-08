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
            
            estado = data["estado"]
            if estado != "Aprobado" and estado != "Rechazado":
                estado = "Esperando Correcciones"
            
            estado = EstadoAnteproyecto.query.filter_by(descripcion=estado).first().id
        
            nuevo = AnteproyectosRepository.create(data['carne'], data['empresa'], data['contexto'], estado)
            if nuevo:
                anteproyectos_creados.append(AnteproyectoDTO(nuevo).to_dict())  # Agregar el usuario creado a la lista

        print(f"Anteproyectos omitidos: {len(anteproyectos_omitidos)}")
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
            if anteproyecto is None:
            
                anteproyecto = Anteproyecto(carne=carne, empresa=empresa, contexto=contexto, estado=estado)
                db.session.add(anteproyecto)
                db.session.commit()
                return anteproyecto 
            else:
                anteproyecto.empresa = empresa
                anteproyecto.contexto = contexto
                anteproyecto.estado = estado
                db.session.commit()
                return anteproyecto
        except Exception as e:
            db.session.rollback()
            print(e)
            return None
        
        
class EstadoAnteproyectoRepository:
    
    @staticmethod
    def get_filter_by_descripcion(descripcion):
        return EstadoAnteproyecto.query.filter_by(descripcion=descripcion).first()
        
        