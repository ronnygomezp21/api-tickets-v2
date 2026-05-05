ok, necesitare lo siguiente para validar los campos de entrada de los endpoint de Option de los siguientes metodos que te voy a detallar a continuacion:

1) usa la libreria zod para crear los esquemas
2) crea un esquema para el metodo create el cual los campos (name, description, path, icon) deben ser obligatorios y deben ser string, el campo (module_id) debe ser un uuid valido y obligatorio, todos estos campos vendran en el cuerpo de la peticion
3) crea un esquema para el metodo update el cual los campos (name, description, path, icon) deben ser opcionales y deben ser string, el campo (module_id) debe ser un uuid valido y opcional, todos estos campos vendran en el cuerpo de la peticion. el id vendra en los parametros de la peticion y ser obligatorio de tipo uuid.
4) el metodo delete requiere unicamente el parametro id el cual se tiene que validar que sea de tipo uuid y requerido.
5) el metodo findById requiere unicamente el parametro id el cual se tiene que validar que sea de tipo uuid y requerido.
6) ninguno campo debe de poder ingresar valores vacios.
7) en los mensajes personalizados usa el objeto con la variable error ya que es la sistaxis de zod, ejemplo: {error:"mensaje personalizado"}

una vez dichas estas indicaciones procede a la creacion de estos esquemas dentro del directorio validators, no me des contexto y los mensajes de errores colocales en espanol.

como recomendacion cuando termines de crear estos esquemas colocalos en el middleware de las rutas respectivamente usando la funcion validate() previamente creada.