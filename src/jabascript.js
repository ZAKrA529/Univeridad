const input = document.getElementById('input-tarea');
const button = document.getElementById('addtarea');
const lista = document.getElementById('lista-tareas');

//funcion para agregar tareas a la lista
button.addEventListener('click', function() {
    const tarea = input.value.trim();
    
    if (tarea === "") {
        Swal.fire({
            icon: 'error',
            title: 'Oops..',
            text: 'No puedes agregar una tarea vacía',
        });
        return;  // Sale de la función aquí si está vacío
    }
    
    // ↓ TODO ESTO debe estar FUERA del if ↓
    const li = document.createElement('li');
    
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';

    const span = document.createElement('span');
    span.textContent = tarea;

    const btnEliminar = document.createElement('button');
    btnEliminar.textContent = 'Eliminar tarea';
    btnEliminar.className = "btn-eliminar";

    //evento de la checkbox 
    checkbox.addEventListener('change', function(){
        li.classList.toggle("Completada");
    });

    //evento del boton de eliminar
    btnEliminar.addEventListener("click", function(){
        li.remove();
    });

    //armar el li
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(btnEliminar);

    lista.appendChild(li);

    //limpiar el input
    input.value = "";

    Swal.fire({
        icon: 'success',
        title: '¡Tarea agregada!',
        showConfirmButton: false,
        timer: 1000
    });
});

//presionar enter
input.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        button.click();
    }   
});