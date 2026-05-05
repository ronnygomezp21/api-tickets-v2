creame un middleware para validar el rol del usuario que hace la peticion PATCH siguiendo 
las siguientes indicaciones:

1) los parametros del middleware son (req, res, next)
2) obtener el id del usuario medianta el Request de la variale req.auth.user.id
3) si por hay a o b motivo el usuario no existe en la base de datos retorna un error de que no esta autorizado.
4) si el usuario es ADMIN o SOPORTE permitirle la entrada a la peticion
5) si el usuario es CLIENTE denegarle la entrada a la peticion y retornarle un error de que no esta autorizado.

como recomendacion usa la estructura que hemos venido trabajando, aplica los metodos para capturar los errores,
no necesito que me des contexto de lo solicitado.