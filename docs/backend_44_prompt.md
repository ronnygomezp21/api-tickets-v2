Necesito un CRUD basico de la entidad Module, el cual tendras que seguir estas indicaciones:

1) crea un archivo llamado ModuleRepository.ts en el directorio repositories.
2) crea un archivo llamado ModuleService.ts en el directorio services.
3) la comunicacion de ambos sera por inyeccion de dependencias, es decir el servicio inyecta el repositorio por el constructor.
4) metodo de obtener todos los modulos registrados.
5) metodo de obtener un modulo por id.
6) el metodo de crear recibira un objeto de tipo Partial<Module>.
7) el mnetodo de actualizar recibira el id como parametro y el objeto de tipo Partial<Module> como parametro.
8) el metodo borrar tendra que hacer una eliminacion logica, actualizar el estado a false.
9) cuando se obtenga un module se tendra que filtrar por el estado activo.
10) no incluyas logica de negocios en los metodos.

como recomandacion sigue trabajando con el patron que hemos implementado hasta ahora, no crees metodo innecesarios y tampoco necesito contexto de lo que te solicito.