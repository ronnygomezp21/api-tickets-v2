necesito que en el metodo login del archivo services realices lo siguiente:

1) validar que el usuario que se te intenndo loguear exista, caso contrario retorna un mensaje de error indicando credenciales incorrectas y con el respectivo statuscode del enum que ya creamos 
2) realiza lo mismo con el paso 1, pero en este tendras que validar la password si es igual a la enciptada que esta guardada en la base de datos
3) si todo lo anterior es correcto, genera un token con el metodo generateAuthToken pasandole como parametro la interfaz IPayload
4) una vez generado retorna el token con la informacion del usuario y el perfil asociado

como recomendacion no retornes la password ya que esto implica un nivel de vulnerabilidad alto.

Usa los metodos que ya hemos creado y venido trabajando desde los promts anterior.

no me des contexto de lo que te estoy solicitando ni mucho menos crees alguna funcion nueva.