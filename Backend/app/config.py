import os

class Config:
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SQLALCHEMY_DATABASE_URI = "mssql+pyodbc://sa:1234@localhost/PIS?driver=ODBC+Driver+17+for+SQL+Server"
