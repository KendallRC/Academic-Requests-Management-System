# app/app.py
from flask import Flask
from extensions import db, scheduler
from dotenv import load_dotenv

import os

load_dotenv()

def create_app():
    app = Flask(__name__)
    app.config.from_object('config.Config')

    # 🔹 Habilitar API del scheduler (opcional para monitoreo)
    app.config['SCHEDULER_API_ENABLED'] = True

    # 🔹 Inicializar extensiones
    db.init_app(app)
    scheduler.init_app(app)
    
    # 🔹 Importar y registrar Blueprints
    from routes.prueba_route import prueba_bp
    app.register_blueprint(prueba_bp)

    from routes.usuario_route import usuario_bp
    app.register_blueprint(usuario_bp)

    from routes.anteproyecto_route import anteproyecto_bp
    app.register_blueprint(anteproyecto_bp)
    
    from routes.recepcion_solicitudes_route import recepcion_bp
    app.register_blueprint(recepcion_bp)
    
    from routes.solicitudes_route import solicitud_bp
    app.register_blueprint(solicitud_bp)

    from routes.curso_route import curso_bp
    app.register_blueprint(curso_bp)

    # 🔹 Crear tablas si no existen
    with app.app_context():
        db.create_all()

    return app

app = create_app()

if __name__ == '__main__':
    app.run(debug=True)
    scheduler.start()  # Solo aquí, una vez
