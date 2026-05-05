ok, ya casi terminanos de hacer las configuraciones para centralizar los errores...necesito un middleware el cual se encargara de capturar todo los errores http generados, estas con las indicaciones:

1) una funcion que reciba como parametro res de tipo response, req de tipo request, next de tipo nextFunction, todo estos 3 parametros seran de express
2) para el parametro error el tipo dato tiene que ser una interfaz que extienda de error el cual tenga como propiedad statusCode de tipo number esto con el fin de evitar colocar any.
3) crea las respectivas variables de statusCode y message asignando sus valores que vengan del parametro error.
4) el retorno de respueta tienes que usar el metodo Error de la clase HttpResponse que acabamos de crear hace poco
5) respeta el tipo de parametro que reciba dicha funcion mencionada en el punto anterior.

con estas indicaciones o recomendaciones dadas crea en el directorio middleware en un solo archivo todo lo antes mencionado. No es necesario que me des contexto de lo solicitado.