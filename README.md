# Levantamiento-de-Requisitos-e-Inclusiones
Proyecto de Levantamiento de Requisitos e Inclusiones para la escuela de Ingeniería en Producción Industrial del Instituto Tecnológico de Costa Rica


NOTAS:

Ruta react en azure

https://icy-dune-015a34b10.6.azurestaticapps.net/


Para produccion en la ruta de login

response.set_cookie(
        "access_token", "",  # Valor vacío
        httponly=True,
        samesite="None",
        secure=True,  # True en producción con HTTPS
        max_age=0      # Expira inmediatamente
    )

Para desarrollo

response.set_cookie(
        "access_token", "",  # Valor vacío
        httponly=True,
        samesite="Lax",
        secure=False,  # True en producción con HTTPS
        max_age=0      # Expira inmediatamente
    )


