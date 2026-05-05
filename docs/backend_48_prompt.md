ok, ahora necesito que de la misma entidad Option crees lo siguiente que te indicare:

1) un controllador llamado OptionController en el directorio controllers.
2) el controlador tiene que tener acceso a cada metodo del OptionService.
3) la comunicacion de ambos archivos debe ser mediante inyeccion de dependencias.
4) los nombres de los metodos de OptionController deben ser los mismos que los del OptionService.
5) cada metodo debera enviar como parametro de la request hacia el OptionService solo los parametros necesarios
6) no apliques logica de negocio en el controlador.
7) crea el archivo option.routes en el directorio routers y define estas rutas:
 - PATH: / - METODO: GET (Obtener todas las opciones)
 - PATH: / - METODO: POST (Crear una opcion)
 - PATH: /:id - METODO: GET (Obtener una opcion por id)
 - PATH: /:id - METODO: PATCH (Actualizar una opcion)
 - PATH: /:id - METODO: DELETE (Eliminar una opcion)
8) los id que se pasan como parametro a los metodos del service deben ser de tipo string.
9) para retornar la informacion usa la clase HttpResponse con el metodo Success que hemos creado anteriormente.
10) usa el middleware de autenticacion que hemos creado anteriormente.
11) agrega el archivo de rutas creado en el archivo app.
12) la ruta base para las opciones es /api/options/

como recomendacion sigue trabajando con el patron que hemos implementado hasta ahora, no crees metodo innecesarios y tampoco necesito contexto de lo que te solicito.   