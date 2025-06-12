class SolicitudDTO:
    def __init__(self, solicitud, curso_matricular, nombre_estudiante, grupo=None, curso_levantar=None): # Added grupo parameter
        self.id = solicitud.id
        self.tipo = solicitud.tipo_rel.nombre if solicitud.tipo_rel else None
        self.estado = solicitud.estado_rel.nombre if solicitud.estado_rel else None
        self.carne = solicitud.estudiante.carne
        self.nombre_estudiante = nombre_estudiante
        self.anho = solicitud.anho
        self.periodo = solicitud.periodo_rel.nombre
        self.retroalimentacion = solicitud.retroalimentacion
        self.curso_matricular = curso_matricular
        self.situacion_especial = solicitud.situacion_especial if hasattr(solicitud, 'situacion_especial') else None
        self.grupo = grupo # Assign grupo
        self.curso_levantar = curso_levantar  # Assign curso_levantar

    def to_dict(self):
        return {
            'id': self.id,
            'tipo': self.tipo,
            'estado': self.estado,
            'carne_estudiante': self.carne,
            'nombre_estudiante': "self.nombre_estudiante",
            'curso_matricular': self.curso_matricular,
            'situacion_especial': self.situacion_especial,
            'retroalimentacion': self.retroalimentacion,
            'periodo': self.periodo,
            'anho': self.anho,
            'grupo': self.grupo, # Add grupo to dictionary
            'curso_levantar': self.curso_levantar  # Add curso_levantar to dictionary
        }