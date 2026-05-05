en el metodo updateTicket de archivo TicketService necesito que hagas algunas modificaciones que te voy a indicar:

1) usar transsacciones ya que al actualizar un ticket se insertara datos en tablas relacionadas y un fallo puede provocar que la informacion sea inconsistente.

2) cuando un usuario soporte (logueado) actualice el estado del ticket automaticamente el campo assigned_to debera actualizarce 

como recomendacion solo modifica lo que te indique, no realices validaciones del tipo de usuario y tampoco me des contexto de lo solicitado.

como recomendacion ten en cuenta de la entidad Assignment que tiene un campo llamado user_id que recibira el id del usuario soporte que tenga la peticion