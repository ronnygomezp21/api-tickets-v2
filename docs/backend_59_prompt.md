necesito que corrijas el metodo create del archivo UserService que detecte algunos errores de seguridad y de creacion, sigue estas indicaciones:

1) valida con el email que viene de la data no se encuentre registrado en la base de datos si es asi retorna un error con la clase HttpError indicando que ya existe. 
2) usa el metodo encryptPassword() para encriptar la password ya que se esta guardando como texto plano.
3) no realices validaciones de campos ya que estos vienen validados desde el validador.
4) modifica el tipo de retorno del metodo que sea Partial<User>.
5) crea un nuevo objeto sin la password y retornalo.

como recomendacion trabaja sbre las indicaciones que te di, no generes codigo de mas y no me des contexto de lo solicitado. 