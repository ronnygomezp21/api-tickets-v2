ok, necesitare lo siguiente para validar los campos de entrada de los endpoint de User de los siguientes metodos que te voy a detallar a continuacion:

1) usa la libreria zod para crear los esquemas
2) crea un esquema para el metodo create el cual los campos (name, email, password, profile_id) deben ser obligatorios y deben ser string, todos estos campos vendran en el cuerpo de la peticion.
3) crea un esquema para el metodo update el cual los campos (name, email, password, profile_id) deben ser opcionales y deben ser string, todos estos campos vendran en el cuerpo de la peticion. el id vendra en los parametros de la peticion.
4) el metodo delete requiere unicamente el parametro id.
5) el metodo findById requiere unicamente el parametro id.
6) valida que el campo password cumple con con los parametros para una contrasena segura.
7) valida que el campo email sea valido.
8) valida que los campos profile_id y id sean de tipo uuid.
9) ninguno campo debe de poder ingresar valores vacios.
10) en los mensajes personalizados usa el objeto con la variable error ya que es la sistaxis de zod, ejemplo: {error:"mensaje personalizado"}  

una vez dichas estas indicaciones procede a la creacion de estos esquemas dentro del directorio validators, no me des contexto y los mensajes de errores colocales en espanol.

como recomendacion cuando termines de crear estos esquemas colocalos en el middleware de las rutas respectivamente usando la funcion validate() previamente creada.