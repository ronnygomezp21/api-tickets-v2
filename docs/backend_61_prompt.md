ok, necesitare lo siguiente para validar los campos de entrada de los endpoint de Comment de los siguientes metodos que te voy a detallar a continuacion:

1) usa la libreria zod para crear los esquemas
2) crea un esquema para el metodo create el cual los campos (content) deben ser obligatorios y deben ser string, el campo (ticket_id) debe ser obligatorio y debe ser de tipo uuid, todos estos campos vendran en el cuerpo de la peticion.
3) el metodo getCommentsByTicketId requiere unicamente el parametro id que debe ser de tipo uuid y vendra en los parametros de la peticion.
4) ninguno campo debe de poder ingresar valores vacios.
5) en los mensajes personalizados usa el objeto con la variable error ya que es la sistaxis de zod, ejemplo: {error:"mensaje personalizado"}  

una vez dichas estas indicaciones procede a la creacion de estos esquemas dentro del directorio validators, no me des contexto y los mensajes de errores colocales en espanol.

como recomendacion cuando termines de crear estos esquemas colocalos en el middleware de las rutas respectivamente usando la funcion validate() previamente creada.