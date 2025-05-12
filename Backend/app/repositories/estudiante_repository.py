from domain.estudiante import InformeMatriculaEstudiante, HorariosEstudiante
from extensions import db

class InformeMatriculaEstudianteRepository:
    
    @staticmethod
    def create(estudiante, semestre, anho):
        existente = InformeMatriculaEstudianteRepository.get_informe(estudiante, semestre, anho)
        if existente: 
            return existente
        nuevo = InformeMatriculaEstudiante(
            estudiante=estudiante,
            semestre=semestre,
            anho=anho
        )
        db.session.add(nuevo)
        db.session.commit()
        return nuevo


    @staticmethod
    def get_all():
        return InformeMatriculaEstudiante.query.all()
    
    @staticmethod
    def get_informe(estudiante, semestre, anho):
        return InformeMatriculaEstudiante.query.filter_by(estudiante=estudiante, 
                                                          semestre=semestre, anho=anho).first()
    

    @staticmethod
    def get_informe_id(estudiante, semestre, anho):
        return InformeMatriculaEstudiante.query.filter_by(estudiante=estudiante, 
                                                          semestre=semestre, anho=anho).first().id


class HorariosEstudianteRepository:
    
    @staticmethod
    def create(id_informe, id_horario):
        existente = HorariosEstudiante.query.filter_by(id_informe=id_informe, id_horario=id_horario).first()
        if existente:
            return existente  # o None, si prefieres
        nuevo = HorariosEstudiante(id_informe=id_informe, id_horario=id_horario)
        db.session.add(nuevo)
        db.session.commit()
        return nuevo

    