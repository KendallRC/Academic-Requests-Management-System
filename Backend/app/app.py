from flask import Flask
from extensions import db, scheduler, jwt  
from dotenv import load_dotenv
import os
from flask_cors import CORS
from datetime import timedelta

load_dotenv()


def create_app():
    app = Flask(__name__)
    app.config.from_object('config.Config')
    
    app.config.update(
        SESSION_COOKIE_SAMESITE="None",
        SESSION_COOKIE_SECURE=True
    )
    
    # Configura zona horaria para APScheduler
    app.config['SCHEDULER_TIMEZONE'] = 'UTC'

    # 🔹 Configuración del JWT
    app.config["JWT_ACCESS_TOKEN_EXPIRES"] = timedelta(minutes=60)  # Ejemplo: 30 minutos
    app.config["JWT_ACCESS_COOKIE_NAME"] = "access_token"
    app.config['JWT_SECRET_KEY'] = os.getenv("JWT_SECRET_KEY", "super-secret")  # clave secreta

    app.secret_key = os.getenv("FLASK_SECRET_KEY", "clave-flask-secreta")

    # 🔹 Habilitar CORS para permitir peticiones desde el frontend en React
    #CORS(app, resources={r"/*": {"origins": ["http://localhost:5173"]}}, supports_credentials=True)
    #CORS(app)
    CORS(app, supports_credentials=True, origins=["https://icy-dune-015a34b10.6.azurestaticapps.net",
                                                   "http://localhost:5173"])

    # 🔹 Inicializar extensiones
    db.init_app(app)
    scheduler.init_app(app)
    jwt.init_app(app) 
    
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
    
    from routes.login_route import login_bp
    app.register_blueprint(login_bp)

    from routes.grupos_route import grupo_bp
    app.register_blueprint(grupo_bp)

    from routes.estadisticas_route import estadistica_bp
    app.register_blueprint(estadistica_bp)

    from routes.reporte_route import reporte_bp
    app.register_blueprint(reporte_bp)
    
    from routes.notificaciones_route import notificaciones_bp
    app.register_blueprint(notificaciones_bp)
    
    with app.app_context():
        db.create_all()

    return app

app = create_app()

if __name__ == '__main__':
    # Evita arrancar scheduler varias veces en debug con autoreload
    if not scheduler.running and os.environ.get("WERKZEUG_RUN_MAIN") == "true":
        scheduler.start()
    app.run(debug=True)
 
