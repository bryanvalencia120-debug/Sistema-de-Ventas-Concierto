
const formularioLogin = document.getElementById("formulario-login");
const formularioCompra = document.getElementById("formulario-compra");

const vistaLogin = document.getElementById("vista-login");
const vistaPrincipal = document.getElementById("vista-principal");

const mensaje = document.getElementById("mensaje");
const mensajeCompra = document.getElementById("mensaje-compra");

const eventos = [
    {
        nombre: "Festival Cali Vive",
        fecha: "20 de febrero de 2027",
        lugar: "Cali, Colombia"
    },
    {
        nombre: "Noche Urbana",
        fecha: "13 de marzo de 2027",
        lugar: "Cali, Colombia"
    },
    {
        nombre: "Rock en Vivo",
        fecha: "10 de abril de 2027",
        lugar: "Cali, Colombia"
    }
];

let indiceEvento = 0;

// INICIAR SESIÓN
formularioLogin.addEventListener("submit", async function(evento) {
    evento.preventDefault();

    const usuario = document.getElementById("usuario").value;
    const contrasena = document.getElementById("contrasena").value;

    try {
        const respuesta = await fetch("/api/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                usuario: usuario,
                contrasena: contrasena
            })
        });

        const resultado = await respuesta.json();

        if (respuesta.ok) {
            vistaLogin.hidden = true;
            vistaPrincipal.hidden = false;
            mostrarEvento();
            mostrarPestana("eventos");
        } else {
            mensaje.textContent = resultado.mensaje;
            mensaje.style.color = "red";
        }

    } catch (error) {
        mensaje.textContent = "No se pudo conectar con el servidor.";
        mensaje.style.color = "red";
    }
});

// CAMBIAR ENTRE PESTAÑAS
function mostrarPestana(nombre) {
    document.getElementById("seccion-eventos").hidden = nombre !== "eventos";
    document.getElementById("seccion-comprar").hidden = nombre !== "comprar";

    document.querySelectorAll(".boton-pestana").forEach(function(boton) {
        boton.classList.toggle("activa", boton.dataset.vista === nombre);
    });
}

document.querySelectorAll(".boton-pestana").forEach(function(boton) {
    boton.addEventListener("click", function() {
        const destino = boton.dataset.vista;

        if (destino === "cerrar") {
            vistaPrincipal.hidden = true;
            vistaLogin.hidden = false;
            formularioLogin.reset();
            mensaje.textContent = "";
        } else {
            mostrarPestana(destino);
        }
    });
});

// MOSTRAR EVENTOS EN EL CARRUSEL
function mostrarEvento() {
    const eventoActual = eventos[indiceEvento];

    document.getElementById("nombre-evento").textContent = eventoActual.nombre;
    document.getElementById("fecha-evento").textContent = eventoActual.fecha;
    document.getElementById("lugar-evento").textContent = eventoActual.lugar;

    document.getElementById("contador-eventos").textContent =
        `Evento ${indiceEvento + 1} de ${eventos.length}`;
}

document.getElementById("anterior").addEventListener("click", function() {
    indiceEvento = (indiceEvento - 1 + eventos.length) % eventos.length;
    mostrarEvento();
});

document.getElementById("siguiente").addEventListener("click", function() {
    indiceEvento = (indiceEvento + 1) % eventos.length;
    mostrarEvento();
});

// LLENAR LA LISTA DE EVENTOS PARA COMPRAR
const selectorEvento = document.getElementById("evento");

eventos.forEach(function(evento, indice) {
    const opcion = document.createElement("option");
    opcion.value = String(indice);
    opcion.textContent = evento.nombre;
    selectorEvento.appendChild(opcion);
});

// REGISTRAR COMPRA
formularioCompra.addEventListener("submit", function(evento) {
    evento.preventDefault();

    const identificacion = document.getElementById("identificacion").value.trim();
    const nombre = document.getElementById("nombre").value.trim();
    const apellido = document.getElementById("apellido").value.trim();
    const cantidad = Number(document.getElementById("cantidad").value);
    const indiceSeleccionado = Number(selectorEvento.value);
    const metodoPago = document.getElementById("pago").value;

    if (!identificacion || !nombre || !apellido) {
        mostrarError("Todos los campos son obligatorios.");
        return;
    }

    if (!Number.isInteger(cantidad) || cantidad < 1 || cantidad > 3) {
        mostrarError("Solo puedes comprar entre 1 y 3 boletas por compra.");
        return;
    }

    const compras = JSON.parse(localStorage.getItem("comprasCaliventas") || "{}");
    const cantidadAnterior = compras[identificacion] || 0;

    if (cantidadAnterior + cantidad > 3) {
        mostrarError(
            `Esta identificación ya tiene ${cantidadAnterior} boleta(s). El máximo permitido es 3.`
        );
        return;
    }

    const eventoSeleccionado = eventos[indiceSeleccionado];

    compras[identificacion] = cantidadAnterior + cantidad;
    localStorage.setItem("comprasCaliventas", JSON.stringify(compras));

    document.getElementById("informacion-compra").innerHTML = `
        <strong>Nombre:</strong> ${nombre} ${apellido}<br>
        <strong>Identificación:</strong> ${identificacion}<br>
        <strong>Evento:</strong> ${eventoSeleccionado.nombre}<br>
        <strong>Fecha:</strong> ${eventoSeleccionado.fecha}<br>
        <strong>Cantidad:</strong> ${cantidad}<br>
        <strong>Método de pago:</strong> ${metodoPago}<br>
        <strong>Total de boletas registradas para esta identificación:</strong>
        ${compras[identificacion]}
    `;

    mensajeCompra.textContent = "¡Compra registrada correctamente!";
    mensajeCompra.style.color = "green";

    formularioCompra.reset();
});

function mostrarError(texto) {
    mensajeCompra.textContent = texto;
    mensajeCompra.style.color = "red";
}
