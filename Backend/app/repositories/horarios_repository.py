from domain.horario import Horario
from domain.horarios_grupo import HorariosGrupo
from extensions import db

class HorarioRepository:
    
    @staticmethod
    def create(dia, hora_entrada, hora_salida):
        
        horario_existente = HorarioRepository.get_horario(dia, hora_entrada, hora_salida)
        
        if horario_existente:
            return horario_existente
        
        nuevo = Horario(
            dia=dia,
            hora_entrada=hora_entrada,
            hora_salida=hora_salida
        )
        db.session.add(nuevo)
        db.session.commit()
        return nuevo

    @staticmethod
    def get_horario(dia, hora_entrada, hora_salida):
        return Horario.query.filter_by(dia=dia, hora_entrada=hora_entrada, hora_salida=hora_salida).first()

    @staticmethod
    def get_all():
        return Horario.query.all()


class HorarioGrupoRepository:
    
    @staticmethod
    def create(id_horario, codigo_curso, numero_grupo):
        
        existente = HorariosGrupo.query.filter_by(id_horario=id_horario, 
                                                  codigo_curso=codigo_curso, 
                                                  numero_grupo=numero_grupo).first()
        
        if existente:
            return existente
        
        nuevo = HorariosGrupo(codigo_curso=codigo_curso, numero_grupo=numero_grupo, 
                              id_horario=id_horario)
        
        try:
            db.session.add(nuevo)
            db.session.commit()
            return nuevo
        except Exception as e:
            db.session.rollback()
            return None
        
    @staticmethod
    def get_horario(codigo_curso, numero_grupo, id_horario):
        horario_grupo = HorariosGrupo.query.filter_by(codigo_curso=codigo_curso,
                                                        numero_grupo=numero_grupo,
                                                        id_horario=id_horario
                                                        ).first()
       
        if horario_grupo:
            return horario_grupo
        else:
            return None
    
    @staticmethod
    def delete(codigo_curso, numero_grupo):
        horarios_grupos = HorariosGrupo.query.filter_by(codigo_curso=codigo_curso,
                                                        numero_grupo=numero_grupo).all()
        if not horarios_grupos:
            return False  # No se encontraron registros

        for horario_grupo in horarios_grupos:
            db.session.delete(horario_grupo)
        db.session.commit()
        return True
    
    
    @staticmethod
    def delete_horario(codigo_curso, numero_grupo, id_horario):
        horario_grupo = HorariosGrupo.query.filter_by(codigo_curso=codigo_curso,
                                                        numero_grupo=numero_grupo,
                                                        id_horario=id_horario
                                                        ).first()
        try:
            db.session.delete(horario_grupo)
            db.session.commit()
            return True
        except:
            db.session.rollback()
            return False
        