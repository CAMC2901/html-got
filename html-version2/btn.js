const boton = document.getElementById('btn-personajes');
const boton2 = document.getElementById('btn-inicio');
const btn = document.getElementById("btn-entrar");
const intro = document.getElementById("intro");
const audio = document.getElementById("intro-audio");

function irAPersonajes() {
    window.location.href = 'personajes.html';
}
function irAinicio() {
    window.location.href = 'pagina.html';
}

boton.addEventListener('click', irAPersonajes);
boton2.addEventListener('click',irAinicio);

btn.addEventListener("click", () => {
    audio.play();

    intro.style.opacity = "0";

    setTimeout(() => {
        intro.style.display = "none";
    }, 1000);
});