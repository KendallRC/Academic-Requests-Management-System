from functools import wraps
from flask import jsonify
from flask_jwt_extended import verify_jwt_in_request, get_jwt

def role_required(role):
    def decorator(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            # Verifica que el token esté presente y válido
            verify_jwt_in_request()
            claims = get_jwt()  # Obtiene el payload del token
        
            # Comprueba si el rol en el token es el esperado
            if claims.get("role", None) != role:
                return jsonify(msg="No tienes permiso para acceder a esta ruta"), 403
            
            # Si es el rol correcto, sigue con la función original
            return fn(*args, **kwargs)
        return wrapper
    return decorator
