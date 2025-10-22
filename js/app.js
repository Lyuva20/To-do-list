const inputUno = document.getElementById("inputUno")
const botonUno = document.getElementById("botonUno")
const lista = document.getElementById("listaTareas")
const mensajes = document.getElementById("mensajes")
const pendientes = document.getElementById("pendientes")
const completadas = document.getElementById("completadas")



botonUno.addEventListener("click", insertarLi)

inputUno.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            insertarLi();
    }
})


function insertarLi(){

    // Validaciones: 

    const texto = inputUno.value.trim();

    if (texto === ""){
        mensajes.textContent = "No puedes agregar una tarea vacia."
        return
    } // Si inserta valor vacio acaba la función.
    
    if (texto.length > 60) {

        mensajes.textContent = "La tarea debe medir menos de 60 caracteres."
        return

    }

    const li = document.createElement("li")
    li.textContent = texto

    const borrar = document.createElement("button");
    borrar.textContent = "Borrar tarea";
    borrar.style.marginLeft = "10px";
    borrar.addEventListener("click", function(e){
        e.stopPropagation();
        // para que no borre todo
        lista.removeChild(li);
        actualizar();
    })

     // Alternar tarea entre pendiente y completada.
    
    
    li.addEventListener("click", () => {
        li.classList.toggle("completada")
        actualizar();
    })


    // Agregar elementos: 

    li.appendChild(borrar)
    lista.appendChild(li)
    actualizar()
    


    // Actualizar el contador:


    function actualizar(){
        const tareas = lista.getElementsByTagName("li");
        let pendientesContador = 0
        let completadasContador = 0
        for (let tarea of tareas){
            if(tarea.classList.contains("completada")){
                completadasContador++
            } else {
                pendientesContador++
            }
        }
        pendientes.textContent = pendientesContador
        completadas.textContent = completadasContador
    }
}


