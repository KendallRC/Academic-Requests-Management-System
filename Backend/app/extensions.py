from flask_sqlalchemy import SQLAlchemy
from flask_apscheduler import APScheduler
from flask_jwt_extended import JWTManager

db = SQLAlchemy()
scheduler = APScheduler()
jwt = JWTManager()
