from functools import wraps
from flask import jsonify, request
from flask_jwt_extended import decode_token, exceptions as jwt_exceptions
from jwt.exceptions import ExpiredSignatureError

def role_required(*roles):
    def decorator(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            token = request.cookies.get("access_token")
            if not token:
                return jsonify(msg="Token no encontrado en la cookie"), 401
            try:
                decoded = decode_token(token)
            except (jwt_exceptions.NoAuthorizationError, jwt_exceptions.JWTDecodeError, ExpiredSignatureError, Exception):
                return jsonify(msg="Token inválido o expirado"), 401

            user_role = decoded.get("role")
            if user_role is None:
                return jsonify(msg="Rol no especificado en el token"), 403

            # Permitir siempre si es Administrador
            if user_role == 'Administrador' or user_role in roles:
                return fn(*args, **kwargs)

            return jsonify(msg="No tienes permiso para acceder a esta ruta"), 403
        return wrapper
    return decorator
