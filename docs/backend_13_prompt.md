una vez creado lo anterior, ahora creame un archivo llamado auth.middleware en el directorio middleware, este archivo contendra lo siguiente:

1) una funcion el cual tendra como parametro la interfaz IPayload

2) la funcion retornara el token creado con la informacion pasada como parametro.

3) usa la variable de entorno JWT_SECRET para firmar el token y la duracion del token que expira en 7 dias.

4) usa la biblioteca jsonwebtoken para crear el token.

esto creaalo en el directorio middleware. No necesito que me des contexto de lo que creas.