Necesito un CRUD basico de la entidad ProfileOption, el cual tendras que seguir estas indicaciones:

1) crea un archivo llamado ProfileOptionRepository en el directorio repositories.
2) crea un archivo llamado ProfileOptionService en el directorio services.
3) la comunicacion de ambos sera por inyeccion de dependencias, es decir el servicio inyecta el repositorio por el constructor.
4) metodo de obtener todas las opciones del perfil registrados.
5) metodo de obtener una opcion del perfil por id.
6) el metodo de crear recibira un objeto de tipo Partial<ProfileOption>.
7) el metodo de actualizar recibira el id como parametro y el objeto de tipo Partial<ProfileOption> como parametro.
8) el metodo borrar tendra que recibir como parametro el id de la opcion del perfil a borrar.
9) en los metodos que es de editar, eliminar y obtener (ProfileOptionService) por id previamente valida si existe la opcion del perfil con el id enviado si no existe retorna un mensaje usando la clase HttpError con statusCode 404 (usa el enum HttpStatus para el codigo http)

como recomandacion sigue trabajando con el patron que hemos implementado hasta ahora, no crees metodo innecesarios y tampoco necesito contexto de lo que te solicito.