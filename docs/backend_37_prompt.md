ok, ahora necesito que de la misma entidad Ticket crees lo siguiente:

1) crea un controlador el cual se comunique con el servicio por medio de inyeccion de dependencias

2) el controlador tiene que tener acceso a cada metodo del servicio que previamente se creo.

3) crea el archivo routers con las rutas:
 - PATH : /tickets , Metodo: GET
 - PATH: /tickets, METODO: POST
 - PATH: /tickets/:id/status METODO: PATCH

4) usa el middleware de autenticacion que hemos creado anteriormente

5) agrega el archivo de rutas en el app.ts

una vez dada las indicaciones, toma en consideracion las siguientes recomendaciones, sigue utilizando la misma estructura que hemos venido desarrollando, no crees metodo o clases innecesarias y tampoco me des contexto de lo que te solicito.