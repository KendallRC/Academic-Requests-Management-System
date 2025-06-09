
class SolicitudLevantamientoDTO:
    def __init__(self, solicitud):
        
        self.id = solicitud.solicitud_data.id
        self.estado = solicitud.estado_rel.nombre
        self.carne = solicitud.solicitud_data.carne_estudiante
        self.nombre_estudiante = solicitud.solicitud_data.estudiante.nombre
        self.curso_matricular = (solicitud.curso_matricular + " " + 
            solicitud.curso_levantamiento.curso_matricular_data.nombre)
        self.curso_levantar = (solicitud.curso_levantar + " " + 
            solicitud.curso_levantamiento.curso_levantar_data.nombre)
        self.situacion_especial = solicitud.solicitud_data.situacion_especial
        self.retroalimentacion = solicitud.solicitud_data.retroalimentacion
        self.periodo = solicitud.solicitud_data.periodo_rel.nombre
        self.anho = solicitud.solicitud_data.anho

     
    def to_dict(self):
        return {
            'id': self.id,
            'estado': self.estado,
            'carne_estudiante': self.carne,
            'nombre_estudiante': self.nombre_estudiante,
            'curso_matricular': self.curso_matricular,
            'curso_levantar': self.curso_levantar,
            'situacion_especial': self.situacion_especial,
            'retroalimentacion': self.retroalimentacion,
            'periodo': self.periodo,
            'anho': self.anho,
            'tipo': "Levantamiento"
        }
        