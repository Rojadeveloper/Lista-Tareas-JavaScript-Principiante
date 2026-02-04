function agregarTarea(){
    
    let input = document.getElementById("tarea");
    let tareas = input.value;

    if (tareas.trim() === "") {
        alert("Ingrese nueva tarea");
        return;
    }
    let li = document.createElement("li");
    li.textContent = tareas+" ";
    
    let botonEliminar = document.createElement("button");
    botonEliminar.textContent = "Eliminar";
    botonEliminar.onclick = function(){
        li.remove();
    }

    li.appendChild(botonEliminar);
    document.getElementById("miLista").appendChild(li);

    input.value=" ";
    input.focus();
}



/*
for(let i =0;i<Lista_Tareas.length;i++){
    console.log(Lista_Tareas[i]);
    
}*/
