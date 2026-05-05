ahora necesito una clase llamada HttpResponse la cual tendra un metodo de Error para manejar las respuestas http con express, estas son las indicaciones o restricciones: 

1) el metodo tiene que recibir como parametro llamado httpResponse que sera de tipo IHttpResponse( de la interfaz que acabamos de crear hace poco) 
2) utiliza la propiedad res de la interfaz que estas recibiendo como parametro para retornar la respuesta.
3) los metodos status y json deben de estar en la respuesta.
4) el metodo status tomara el valor del statusCode si tal caso venga un valor indefinido toma del httpStatus ( enum que ya creamos anteriormente) el codigo 500 
5) la respuesta del metodo json devolvera un objeto el cual tiene las siguientes propiedades : statusCode, message y data. Estas propiedades tienes que tomarla del parametro que esta recibiendo el metodo y validando que si statusCode no este definido coloques un error 500 del enum antes mencionado y asi mismo que si data no tenga algun valor coloques la palabra reservada null

una vez tomando en cosideracion las indicaciones que te detalle, creame lo solicitado en el directorio utils.