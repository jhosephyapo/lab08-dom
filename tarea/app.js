class Pelicula {
    constructor(titulo, director) {
        this.titulo = titulo;
        this.director = director;
    }
}

const formulario = document.getElementById("formulario-pelicula");
const campoTitulo = document.getElementById("titulo-pelicula");
const campoDirector = document.getElementById("director-pelicula");

const botonGuardar = document.getElementById("btn-guardar");
const botonCancelar = document.getElementById("btn-cancelar");

const lista = document.getElementById("lista-peliculas");
const contador = document.getElementById("contador");
const mensajeVacio = document.getElementById("mensaje-vacio");

const mensaje = document.getElementById("mensaje");
const confirmacionDeshacer = document.getElementById("confirmacion-deshacer");
const textoDeshacer = document.getElementById("texto-deshacer");
const botonDeshacer = document.getElementById("btn-deshacer");

let peliculas = [];
let indiceEdicion = null;
let peliculaEliminada = null;
let temporizadorMensaje = null;

function mostrarMensaje(texto) {
    mensaje.textContent = texto;

    clearTimeout(temporizadorMensaje);

    temporizadorMensaje = setTimeout(() => {
        mensaje.textContent = "";
    }, 4000);
}

function actualizarLista() {

    lista.innerHTML = "";

    peliculas.forEach((pelicula, indice) => {

        const li = document.createElement("li");
        li.className = "pelicula";

        const descripcion = document.createElement("div");
        descripcion.className = "descripcion";

        const titulo = document.createElement("strong");
        titulo.textContent = pelicula.titulo;

        const director = document.createElement("span");
        director.textContent = `Director: ${pelicula.director}`;

        descripcion.appendChild(titulo);
        descripcion.appendChild(director);

        const botones = document.createElement("div");
        botones.className = "botones-pelicula";

        const btnEditar = document.createElement("button");
        btnEditar.textContent = "Modificar";
        btnEditar.className = "btn-modificar";
        btnEditar.type = "button";

        btnEditar.addEventListener("click", () => {
            comenzarEdicion(indice);
        });

        const btnBorrar = document.createElement("button");
        btnBorrar.textContent = "Borrar";
        btnBorrar.className = "btn-borrar";
        btnBorrar.type = "button";

        btnBorrar.addEventListener("click", () => {
            borrarPelicula(indice);
        });

        botones.appendChild(btnEditar);
        botones.appendChild(btnBorrar);

        li.appendChild(descripcion);
        li.appendChild(botones);

        lista.appendChild(li);
    });

    contador.textContent =
        `${peliculas.length} ${peliculas.length === 1 ? "película" : "películas"}`;

    mensajeVacio.hidden = peliculas.length > 0;
}

function comenzarEdicion(indice) {

    const pelicula = peliculas[indice];

    indiceEdicion = indice;

    campoTitulo.value = pelicula.titulo;
    campoDirector.value = pelicula.director;

    botonGuardar.textContent = "Guardar cambios";
    botonCancelar.hidden = false;

    campoTitulo.focus();

    mostrarMensaje("Modificando película.");
}

function cancelarEdicion() {

    indiceEdicion = null;

    formulario.reset();

    botonGuardar.textContent = "Agregar película";
    botonCancelar.hidden = true;

    mostrarMensaje("Edición cancelada.");

    campoTitulo.focus();
}

function borrarPelicula(indice) {

    peliculaEliminada = {
        pelicula: peliculas[indice],
        indice: indice
    };

    peliculas.splice(indice, 1);

    actualizarLista();

    textoDeshacer.textContent =
        `Se eliminó "${peliculaEliminada.pelicula.titulo}".`;

    confirmacionDeshacer.hidden = false;

    mostrarMensaje("Película eliminada.");

    clearTimeout(window.temporizadorDeshacer);

    window.temporizadorDeshacer = setTimeout(() => {
        peliculaEliminada = null;
        confirmacionDeshacer.hidden = true;
    }, 10000);
}

function deshacerEliminacion() {

    if (peliculaEliminada === null) return;

    peliculas.splice(
        peliculaEliminada.indice,
        0,
        peliculaEliminada.pelicula
    );

    peliculaEliminada = null;

    clearTimeout(window.temporizadorDeshacer);

    confirmacionDeshacer.hidden = true;

    actualizarLista();

    mostrarMensaje("Película restaurada correctamente.");
}

formulario.addEventListener("submit", (evento) => {

    evento.preventDefault();

    const titulo = campoTitulo.value.trim();
    const director = campoDirector.value.trim();

    if (!titulo || !director) {
        mostrarMensaje("Completa todos los campos.");
        return;
    }

    if (indiceEdicion !== null) {

        peliculas[indiceEdicion].titulo = titulo;
        peliculas[indiceEdicion].director = director;

        indiceEdicion = null;

        mostrarMensaje("Película modificada correctamente.");

    } else {

        const pelicula = new Pelicula(titulo, director);

        peliculas.push(pelicula);

        mostrarMensaje("Película agregada correctamente.");
    }

    formulario.reset();

    botonGuardar.textContent = "Agregar película";
    botonCancelar.hidden = true;

    actualizarLista();

    campoTitulo.focus();
});

botonCancelar.addEventListener("click", cancelarEdicion);

botonDeshacer.addEventListener("click", deshacerEliminacion);

actualizarLista();