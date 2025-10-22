
** Lista To-Do javaScript.

*** Descripción:

Este proyecto consiste en la creación de una lista de tareas dinámica donde podamos gestionar las siguientes funciones: 

    Agregar tareas mediante botón y pulsando Enter.
    Marcar como completadas.
    Eliminar tareas.
    Agregar un contador de tareas completadas y pendientes.
    Añadir validaciones en el input.


*** Estructura: 

El proyecto se divide en una página HTML enlazada a una hoja de estilo CSS y una página con el código JavaScript para poder manipular el DOM. 

Se han utilizado principalmente métodos y funciones como: 

document.getElementById() : Selecciona elementos HTML por su id para poder manipularlos.

addEventListener() : Agrega detectores de eventos para capturar acciones del usuario,.

document.createElement() : Crea nuevos elementos HTML dinámicamente.

element.appendChild() : Agrega un nodo hijo al final del nodo padre en el DOM.

element.classList.toggle() : Alterna una clase CSS en un elemento, por ejemplo para marcar una tarea como completada visualmente.

element.removeChild() : Elimina un hijo específico de un nodo padre.

event.stopPropagation() : Detiene que un evento se propaga a elementos padres, útil para evitar que haga clic en el botón borrado también la tarea (li).

*** Principales dificultades: 

Las principales dificultades encontradas han sido a la hora de aplicar la lógica para manipular el DOM  y seleccionar adecuadamente los métodos para obtener los elementos específicos. Además, al agregar elementos de manera dinámica desde el Js, en un principio no conseguiamos que se añadiera el botón borrar con un li.

Hemos encontrado especial dificultad a la hora de agregar la funcion del contador y entener en que momentos del código se debe utilizar, por lo que hemos tenido que utilizar numerosos recursos externos como apuntes, tutoriales o documentación oficial, entre otros.

