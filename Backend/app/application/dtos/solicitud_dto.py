class SolicitudDTO:
    def __init__(self, solicitud, curso_levantar_matricular, nombre_estudiante):
        self.id = solicitud.id
        self.tipo = solicitud.tipo_rel.nombre if solicitud.tipo_rel else None
        self.estado = solicitud.estado_rel.nombre if solicitud.estado_rel else None
        self.carne = solicitud.estudiante.carne
        self.nombre_estudiante = nombre_estudiante
        self.anho = solicitud.anho
        self.periodo = solicitud.periodo_rel.nombre
        self.retroalimentacion = solicitud.retroalimentacion
        self.curso_levantar_matricular = curso_levantar_matricular
     
    def to_dict(self):
        return {
            'id': self.id,
            'tipo': self.tipo,
            'estado': self.estado,
            'anho': self.anho,
            'periodo': self.periodo,
            'retroalimentacion': self.retroalimentacion,
            'carne_estudiante': self.carne,
            'nombre_estudiante': self.nombre_estudiante,
            "curso_levantar_matricular": self.curso_levantar_matricular
        }