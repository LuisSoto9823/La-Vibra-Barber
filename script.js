
// ELEMENTOS DE LA PAGINA

const botonesTelefono =
    document.querySelectorAll(".ver-telefono");

const modal =
    document.getElementById("modalTelefono");

const cerrarModal =
    document.getElementById("cerrarModal");

const nombreBarbero =
    document.getElementById("nombreBarbero");

const numeroBarbero =
    document.getElementById("numeroBarbero");

const llamarBarbero =
    document.getElementById("llamarBarbero");

const copiarTelefono =
    document.getElementById("copiarTelefono");

const mensaje =
    document.getElementById("mensaje");

let telefonoActual = "";


// ABRIR VENTANA DE CONTACTO

botonesTelefono.forEach(function (boton) {

    boton.addEventListener("click", function () {

        const nombre = boton.dataset.nombre;

        const telefono = boton.dataset.telefono;

        telefonoActual = telefono;

        nombreBarbero.textContent = nombre;


        // FORMATO DEL NUMERO

        const numeroVisible = telefono.replace(
            /^\+1(\d{3})(\d{3})(\d{4})$/,
            "($1) $2-$3"
        );

        numeroBarbero.textContent = numeroVisible;


        // BOTON PARA LLAMAR

        llamarBarbero.href = "tel:" + telefono;

        mensaje.textContent = "";


        // ABRIR VENTANA

        modal.showModal();

    });

});


// COPIAR NUMERO DE TELEFONO

copiarTelefono.addEventListener("click", async function () {

    try {

        await navigator.clipboard.writeText(
            telefonoActual
        );

        mensaje.textContent =
            "Número copiado correctamente.";

    } catch (error) {

        mensaje.textContent =
            "Selecciona el número mostrado para copiarlo.";

    }

});


// CERRAR VENTANA

cerrarModal.addEventListener("click", function () {

    modal.close();

});


// CERRAR AL PULSAR FUERA

modal.addEventListener("click", function (evento) {

    if (evento.target === modal) {

        const limites = modal.getBoundingClientRect();

        const fuera =
            evento.clientX < limites.left ||
            evento.clientX > limites.right ||
            evento.clientY < limites.top ||
            evento.clientY > limites.bottom;

        if (fuera) {

            modal.close();

        }

    }

});


// AÑO AUTOMATICO

document.getElementById("year").textContent =
    new Date().getFullYear();

