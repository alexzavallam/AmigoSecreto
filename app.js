const listaDeNombre = [];

function limpiarCaja() {
    const entrada = document.querySelector("#amigo");
    entrada.value = "";
    entrada.focus();
}

function agregarAmigo() {
    const entrada = document.querySelector("#amigo");
    const nombre = entrada.value.trim();

    if (!nombre) {
        alert("Por favor, inserte un nombre.");
        entrada.focus();
        return;
    }

    const existe = listaDeNombre.some(
        (amigo) => amigo.toLocaleLowerCase() === nombre.toLocaleLowerCase()
    );

    if (existe) {
        alert("Ese nombre ya está en la lista.");
        entrada.select();
        return;
    }

    listaDeNombre.push(nombre);
    limpiarCaja();
    listaDeAmigos();
    document.querySelector("#resultado").textContent = "";
}

function listaDeAmigos() {
    const listaParaMostrar = document.querySelector("#listaAmigos");
    listaParaMostrar.replaceChildren();

    listaDeNombre.forEach((nombre) => {
        const item = document.createElement("li");
        item.textContent = nombre;
        listaParaMostrar.appendChild(item);
    });
}

function sortearAmigo() {
    if (listaDeNombre.length === 0) {
        alert("Agregue al menos un nombre antes de realizar el sorteo.");
        document.querySelector("#amigo").focus();
        return;
    }

    const indiceSorteado = Math.floor(Math.random() * listaDeNombre.length);
    const resultado = document.querySelector("#resultado");
    resultado.textContent = `El amigo secreto es: ${listaDeNombre[indiceSorteado]}`;
}
