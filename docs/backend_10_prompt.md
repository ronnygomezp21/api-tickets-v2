creame la siguiente entidad el cual tendra los siguientes campos y recomendaciones que te dare a continuacion:

1) tickets: id, title, description, status, priority, created_at, updated_at, user_id, assigned_to

2) en el campo status tiene que recibir los siguientes datos (OPEN, IN_PROGRESS, RESOLVED, REJECTED) y por defecto que este OPEN

3) el campo priority ("LOW", "MEDIUM", "HIGH") y por defecto estara LOW

4) los campos user_id y assigned_to se relacionan con la entidad User y estos permitiran null

5) los campos status y priority deben ser tipo enum

toma en consideracion las recomendaciones antes mencionadas en las otras entidades para evitar cualquier tipo de conflicto o error. no necesito que me des contexto de lo que creas