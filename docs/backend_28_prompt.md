en el metodo login del servicio, necesitare lo siguiente que te detallare:

1) valida consultando al repositorio que el email que si intenta registrar no esta ya registrado por otro usuario.
2) la contraseña tiene que estar enciptada por un metodo que lo haga (asume que ya existe el metodo).
3) una vez creado el usuario no retornes la contraseña en la respuesta.   

como recomendacion usa la clase HttpError para capturar el error cuando un usuario ya existe y retorna el usuario que se acabo de crear.