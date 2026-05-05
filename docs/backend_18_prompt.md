ok ahora necesito una interfaz llamada IHttpResponse con las siguientes propiedades e indicaciones que te dare a continuacion:

1) propiedad res de tipo request que solo sea de lectura
2) propiedad statusCode que sea opcional y de tipo HttpStatus ( del enum que acabamos de crear hace un momento)
3) propiedad message que sea opcional y de tipo string
3) propiedad data que sea opcinal y que permita cual quier tipo de dato ya que esto podria tomar valores como string, objetos o arrays y que permita valores de null

tomando en consideracion todo esas indicaciones crea la interfaz en el directorio interfaces.