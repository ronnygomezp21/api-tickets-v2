Necesito un CRUD basico de la entidad Profile, el cual tendras que seguir estas indicaciones:

1) crea un archivo llamado ProfileRepository en el directorio repositories.
2) crea un archivo llamado ProfileService en el directorio services.
3) la comunicacion de ambos sera por inyeccion de dependencias, es decir el servicio inyecta el repositorio por el constructor.
4) metodo de obtener todos los perfiles registrados.
5) metodo de obtener un perfil por id.
6) el metodo de crear recibira un objeto de tipo Partial<Profile>.
7) el metodo de actualizar recibira el id como parametro y el objeto de tipo Partial<Profile> como parametro.
8) el metodo borrar tendra que recibir como parametro el id del perfil a borrar.
9) en los metodos que es de editar, eliminar y obtener (ProfileService) por id previamente valida si existe el perfil con el id enviado si no existe retorna un mensaje usando la clase HttpError con statusCode 404 (usa el enum HttpStatus para el codigo http)

como recomandacion sigue trabajando con el patron que hemos implementado hasta ahora, no crees metodo innecesarios y tampoco necesito contexto de lo que te solicito.