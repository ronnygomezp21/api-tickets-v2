en el mismo archivo que te menciona anteriormente agrega lo siguiente tomando en consideracion la variable de entorno:

1) una funcion para validar el token
2) recibira como parametro la Request, Response, NextFunction
3) valida que se este enviendo un token
4) valida que el token enviado es valido y no esta expirado
5) si todo es correcto asigna el payload a la request con una variable llamada auth.user que sea de tipo IPayload.
6) los mensajes de error los puedes colocar en el español. 

No necesito que me des contexto de lo que creas.