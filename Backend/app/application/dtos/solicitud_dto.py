class SolicitudDTO:
    def __init__(self, solicitud):
        self.id = solicitud.id
        self.tipo = solicitud.tipo_rel.nombre if solicitud.tipo_rel else None
        self.estado = solicitud.estado_rel.nombre if solicitud.estado_rel else None
        self.estudiante = solicitud.estudiante.carne
        self.anho = solicitud.anho
        self.periodo = solicitud.periodo
        self.retroalimentacion = solicitud.retroalimentacion


    def to_dict(self):
        return {
            'id': self.id,
            'tipo': self.tipo,
            'estado': self.estado,
            'anho': self.anho,
            'periodo': self.periodo,
            'retroalimentacion': self.retroalimentacion,
            'estudiante': self.estudiante
        }