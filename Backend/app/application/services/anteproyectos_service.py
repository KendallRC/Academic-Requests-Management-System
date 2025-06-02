
from repositories.anteproyectos_repository import AnteproyectosRepository
from application.dtos.anteproyecto_dto import AnteproyectoDTO

class AnteproyectosService:
    
    @staticmethod
    def get_all():
        anteproyectos =  AnteproyectosRepository.get_all()
        anteproyectos_dto = [AnteproyectoDTO(anteproyecto).to_dict() for anteproyecto in anteproyectos]
        
        return anteproyectos_dto