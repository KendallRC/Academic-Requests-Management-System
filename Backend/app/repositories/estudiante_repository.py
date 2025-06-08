from domain.estudiante import InformeMatriculaEstudiante, HorariosEstudiante, RegistroCursosEstudiante
from extensions import db

class InformeMatriculaEstudianteRepository:
    
    @staticmethod
    def create(estudiante, periodo, anho):
        existente = InformeMatriculaEstudianteRepository.get_informe(estudiante, periodo, anho)
        if existente: 
            return existente
        nuevo = InformeMatriculaEstudiante(
            estudiante=estudiante,
            periodo=periodo,
            anho=anho
        )
        try:
            db.session.add(nuevo)
            db.session.commit()
            return nuevo
        except:
            db.session.rollback()
            return None
        


    @staticmethod
    def get_all():
        return InformeMatriculaEstudiante.query.all()
    
    @staticmethod
    def get_informe(estudiante, periodo, anho):
        return InformeMatriculaEstudiante.query.filter_by(estudiante=estudiante, 
                                                          periodo=periodo, anho=anho).first()
    

    @staticmethod
    def get_informe_id(estudiante, periodo, anho):
        return InformeMatriculaEstudiante.query.filter_by(estudiante=estudiante, 
                                                          periodo=periodo, anho=anho).first().id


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
    
    
class RegistroCursosRepository:

    @staticmethod
    def save_to_db(estudiante, curso, nota, estado):
        
        
        existente = RegistroCursosRepository.get_by_estudiante_and_curso(estudiante, curso)
      
        if existente:
            return existente
        
        registro = RegistroCursosEstudiante(
            estudiante=estudiante,
            curso=curso,
            nota=nota,
            estado=estado
        )
       
        try:
            db.session.add(registro)
            db.session.commit()
         
            return registro
        except Exception as e:
            print(e)
            db.session.rollback()
            return None

    @staticmethod
    def get_by_estudiante(estudiante):
        return RegistroCursosEstudiante.query.filter_by(estudiante=estudiante).all()

    @staticmethod
    def get_by_estudiante_and_curso(estudiante, curso):
        return RegistroCursosEstudiante.query.filter_by(estudiante=estudiante, curso=curso).first()

    