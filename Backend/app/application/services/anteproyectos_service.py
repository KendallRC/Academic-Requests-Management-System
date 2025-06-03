
from repositories.anteproyectos_repository import AnteproyectosRepository, EstadoAnteproyectoRepository
from application.dtos.anteproyecto_dto import AnteproyectoDTO

class AnteproyectosService:
    
    @staticmethod
    def get_all():
        anteproyectos =  AnteproyectosRepository.get_all()
        anteproyectos_dto = [AnteproyectoDTO(anteproyecto).to_dict() for anteproyecto in anteproyectos]
        
        return anteproyectos_dto
    
    
    @staticmethod
    def create(carne, empresa, contexto, estado):
        
        estado = EstadoAnteproyectoRepository.get_filter_by_descripcion(estado)
        
        if estado is None:
            return None
    
        return AnteproyectosRepository.create(carne, empresa, contexto, estado.id)
    