ok, necesitare lo siguiente para validar los campos de entrada de los metodos login y registro, te voy a detallar:

1) usa la libreria zod para crear los esquemas
2) crea un esquema para los campos de entrada (email y password) estos campos vendran en el cuerpo de la peticion (body)
3) crea otro esquema para los campos de entrada(name, email, password) vendran el el cuerpo de la peticion 
3) estos campos deben de ser obligatorios
4) para el campo email valida que sea un email valido
5) para la password valida con una expresion regular que cumple los parametros de una password segura
6) para el name valida que solo sea string 

una vez dicha estas indicaciones procede a la creacion de estos esquemas dentro delk directorio validators. No me des contexto de lo creado

procura de colocar los mensajes de error en espanol y respetando su sintaxis.

cuando termines de crear estos esquemas colocalos en el middleware de las rutas de login y registro respectivamente usando la funcion validate() previamente creada.