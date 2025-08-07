let amigos = [];
const listaAmigos = document.getElementById("listaAmigos");
let amigo = "";
let nombreAleatorio = "";

function mostrarListaAmigos() {
    listaAmigos.innerHTML = "";
    for (let i = 0; i < amigos.length; i++) {
        const li = document.createElement("li");
        li.textContent = amigos[i];
        listaAmigos.appendChild(li);
    }
    // Limpiar el campo de entrada
    document.getElementById("amigo").value = "";
}

function agregarAmigo() {
    amigo = document.getElementById("amigo").value;
    if (amigo === "") {
        alert("Por favor, inserte un nombre");
        return;
    }
    amigos.push(amigo);
    
    //mostrar la lista actualizada
    mostrarListaAmigos();
    // Limpiar el campo de entrada del sorteo
    document.getElementById("resultado").innerHTML = "";

}

function sortearAmigo() {

if (amigos.length === 0) {
        document.getElementById("resultado").innerHTML = "No hay amigos para sortear.";
        return;
    }
nombreAleatorio = Math.floor(Math.random() * amigos.length);
document.getElementById("amigo").value = "";
document.getElementById("resultado").innerHTML = `El amigo secreto sorteado es: ${amigos[nombreAleatorio]}`;           ;
}

