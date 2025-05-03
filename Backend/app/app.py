from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from dotenv import load_dotenv
import os

# Cargar las variables de entorno desde el archivo .env
load_dotenv()

app = Flask(__name__)
app.config.from_object('config.Config')  # Cargar la configuración desde config.py

db = SQLAlchemy(app)

# Registrar Blueprint (rutas)
from routes.curso_route import curso_bp
app.register_blueprint(curso_bp)

if __name__ == '__main__':
    app.run(debug=True)
