
class SolicitudInclusionDTO:
    def __init__(self, solicitud, curso_levantar):
        self.id = solicitud.solicitud_data.id
        self.estado = solicitud.solicitud_data.estado_rel.nombre
        self.carne = solicitud.solicitud_data.carne_estudiante
        self.nombre_estudiante = solicitud.solicitud_data.estudiante.nombre
        self.curso_matricular = solicitud.curso + " " + solicitud.curso_rel.nombre
        self.curso_levantar = curso_levantar
        self.numero_grupo = solicitud.numero_grupo
        self.cupos = solicitud.grupo.cupos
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
            'numero_grupo': self.numero_grupo,
            'cupos': self.cupos,
            'situacion_especial': self.situacion_especial,
            'retroalimentacion': self.retroalimentacion,
            'periodo': self.periodo,
            'anho': self.anho,
            'tipo': "Inclusion"
        }
        