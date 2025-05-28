import smtplib
from email.mime.text import MIMEText
import os


class CorreoService:
    
    @staticmethod
    def send_email(destinatario, asunto, mensaje):
        
        remitente = 'produccionindustrialtec2025@gmail.com'

        mensaje = MIMEText(mensaje)
        mensaje['Subject'] = asunto
        mensaje['From'] = remitente
        mensaje['To'] = destinatario

        # Conectar con el servidor SMTP de Gmail
        
        try:
            with smtplib.SMTP('smtp.gmail.com', 587) as server:
                server.starttls()

                server.login(remitente,  os.getenv('GMAIL_PASSWORD_GENERATED'))
                server.sendmail(remitente, destinatario, mensaje.as_string())
                return True, "Correo enviado exitosamente"
        except:
            return False, "Error al enviar el correo"
