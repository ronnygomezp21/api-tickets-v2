Necesito un CRUD basico de la entidad User, el cual tendras que seguir estas indicaciones:

1) crea un archivo llamado UserService en el directorio services.
2) la comunicacion de ambos sera por inyeccion de dependencias, es decir el servicio inyecta el repositorio por el constructor.
3) metodo de obtener todos los usuarios registrados.
4) el metodo de actualizar recibira el id como parametro y el objeto de tipo Partial<User> como parametro.
5) el metodo borrar tendra que recibir como parametro el id del usuario a borrar.
6) en los metodos de editar, eliminar y obtener por id (UserService) previamente valida si existe el usuario con el id enviado si no existe retorna un mensaje usando la clase HttpError con statusCode 404 (usa el enum HttpStatus para el codigo http)

como recomandacion sigue trabajando con el patron que hemos implementado hasta ahora, no crees metodo innecesarios y tampoco necesito contexto de lo que te solicito. no puedes crear un archivo UserRepository desde cero, debes trabajar sobre el archivo que ya existe y mantener su codigo.