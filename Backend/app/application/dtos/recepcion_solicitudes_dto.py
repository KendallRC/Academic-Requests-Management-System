class RecepcionSolicitudesInclusionDTO:
    def __init__(self, recepcion, periodo=None):
        if periodo is not None:
            self.periodo = periodo
        else:
            self.periodo = recepcion.periodo
        self.anho = recepcion.anho
        self.fecha_inicial = recepcion.fecha_inicial
        self.fecha_final = recepcion.fecha_final
        self.estado = recepcion.estado

    def to_dict(self):
        return {
            "periodo": self.periodo,
            "anho": self.anho,
            "fecha_inicial": self.fecha_inicial.isoformat() if self.fecha_inicial else None,
            "fecha_final": self.fecha_final.isoformat() if self.fecha_final else None,
            "estado": self.estado
        }
        
        
        
class RecepcionSolicitudesLevantamientoDTO:
    def __init__(self, recepcion, periodo=None):
        if periodo is not None:
            self.periodo = periodo
        else:
            self.periodo = recepcion.periodo
        self.anho = recepcion.anho
        self.fecha_inicial = recepcion.fecha_inicial
        self.fecha_final = recepcion.fecha_final
        self.estado = recepcion.estado

    def to_dict(self):
        return {
            "periodo": self.periodo,
            "anho": self.anho,
            "fecha_inicial": self.fecha_inicial.isoformat() if self.fecha_inicial else None,
            "fecha_final": self.fecha_final.isoformat() if self.fecha_final else None,
            "estado": self.estado
        }

