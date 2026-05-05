Necesito un CREATE y READ basico de la entidad Comment, el cual tendras que seguir estas indicaciones:

1) crea un archivo llamado CommentRepository en el directorio repositories.
2) crea un archivo llamado CommentService en el directorio services.
3) la comunicacion de ambos sera por inyeccion de dependencias, es decir el servicio inyecta el repositorio por el constructor.
4) metodo de obtener todo los comentarios por id del ticket al que pertenece. el creador del comentario es el usuario que esta autenticado.
5) el metodo de crear recibira un objeto de tipo Partial<Comment>.
6) el metodo crear recibira como parametro de la request hacia el CommentService solo los parametros necesarios
7) valida si existe el ticket con el id enviado si no existe retorna un mensaje usando la clase HttpError con statusCode 404 (usa el enum HttpStatus para el codigo http)
8) un controllador llamado CommentController en el directorio controllers.
9) el controlador tiene que tener acceso a cada metodo del CommentService.
10) la comunicacion de ambos archivos debe ser mediante inyeccion de dependencias.
11) los nombres de los metodos de CommentController deben ser los mismos que los del CommentService.
12) cada metodo debera enviar como parametro de la request hacia el CommentService solo los parametros necesarios
13) no apliques logica de negocio en el controlador.
14) crea el archivo comment.routes en el directorio routers y define estas rutas:
 - PATH: /:id - METODO: GET (Obtener todos los comentarios registrados por el id del ticket)
 - PATH: / - METODO: POST (Crear un comentario)
15) los id que se pasan como parametro a los metodos del service deben ser de tipo string.
16) para retornar la informacion usa la clase HttpResponse con el metodo Success que hemos creado anteriormente.
17) usa el middleware de autenticacion que hemos creado anteriormente.
18) agrega el archivo de rutas creado en el archivo app.
19) la ruta base para los comentarios es /api/comments/

como recomandacion sigue trabajando con el patron que hemos implementado hasta ahora, no crees metodo innecesarios y tampoco necesito contexto de lo que te solicito.