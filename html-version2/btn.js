const boton = document.getElementById('btn-personajes');
const boton2 = document.getElementById('btn-inicio');
const boton3 = document.getElementById('btn-contactos')
const btn = document.getElementById("btn-entrar");
const intro = document.getElementById("intro");
const audio = document.getElementById("intro-audio");

function irAPersonajes() {
    window.location.href = 'personajes.html';
}
function irAinicio() {
    window.location.href = 'pagina.html';
}

function irAcontactos() {

    window.location.href = 'contactos.html'
}

boton.addEventListener('click', irAPersonajes);
boton2.addEventListener('click',irAinicio);
boton3.addEventListener('click',irAcontactos);
btn.addEventListener("click", () => {
    audio.play();

    intro.style.opacity = "0";

    setTimeout(() => {
        intro.style.display = "none";
    }, 1000);
});
