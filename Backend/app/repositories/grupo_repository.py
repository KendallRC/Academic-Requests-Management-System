from domain.grupo import Grupo
from domain.horario import Horario
from extensions import db

class GruposRepository:

    @staticmethod # sus
    def create(codigo, numero, cupos, hora_inicio, hora_salida):
        nuevo = Grupo(codigo_curso=codigo, numero=numero, 
                                    cupos=cupos, hora_inicio=hora_inicio, 
                                    hora_salida=hora_salida)
        db.session.add(nuevo)
        db.session.commit()
        return nuevo

    @staticmethod
    def crear_grupo(codigo_curso, numero, cupos, horarios):
    
        nuevo = Grupo(
            codigo_curso=codigo_curso,
            numero=numero,
            cupos=cupos
        )
        
        # Asociar los horarios al grupo
        for id_horario in horarios:
            horario = Horario.query.get(id_horario)  # Buscar el horario por su ID
            if horario:
                nuevo.horarios.append(horario)  # Asociar el horario al grupo

        try:
            db.session.add(nuevo)
            db.session.commit()
            return nuevo
        except Exception as e:
            db.session.rollback()
            print(f"Error al crear el grupo: {e}")
            return None
    
    @staticmethod
    def get_all():
        return Grupo.query.all()
    
    
    @staticmethod
    def get_filter_by_codigo(codigo):
        return Grupo.query.filter_by(codigo_curso=codigo).all()
    

    @staticmethod
    def get_grupo(codigo_curso, numero):
        return Grupo.query.filter_by(codigo_curso=codigo_curso, numero=numero).first()
    
    @staticmethod
    def get_horarios_grupo(codigo_curso, numero_grupo):
        grupo = Grupo.query.filter_by(codigo_curso=codigo_curso, numero=numero_grupo).first()
        if grupo:
            return grupo.horarios
        return []
    
    @staticmethod
    def update_cupos(codigo_curso, numero_grupo, cantidad_cupos):
        grupo = Grupo.query.filter_by(codigo_curso=codigo_curso, numero=numero_grupo).first()
        if grupo:
            grupo.cupos = cantidad_cupos
            try:
                db.session.commit()
                return True
            except Exception as e:
                db.session.rollback()
                return False
        return False
    
    @staticmethod
    def delete(codigo_curso, numero_grupo):
        grupo = Grupo.query.filter_by(codigo_curso=codigo_curso, numero=numero_grupo).first()
        if grupo:
            try:
                db.session.delete(grupo)
                db.session.commit()
                return True
            except Exception:
                db.session.rollback()
                return False
        return False
    
    @staticmethod
    def update_grupo(codigo_curso, numero_grupo, cupos_nuevos, horarios_nuevos):
        grupo = Grupo.query.filter_by(codigo_curso=codigo_curso, numero=numero_grupo).first()
        if grupo:
            grupo.cupos = cupos_nuevos
            grupo.horarios.clear() # Limpiar horarios actuales
            
            for id_horario in horarios_nuevos:
                horario = Horario.query.get(id_horario)  # Buscar el horario por su ID
                if horario:
                    grupo.horarios.append(horario)  # Asociar el horario al grupo

            try:
                db.session.commit()
                return grupo
            except Exception:
                db.session.rollback()
        return None
