console.log("💖 Página cargada correctamente 💖");

document.addEventListener("DOMContentLoaded", () => {

    const titulo = document.querySelector(".titulo h1");

    setInterval(() => {

        titulo.style.transform = "scale(1.03)";

        setTimeout(() => {

            titulo.style.transform = "scale(1)";

        }, 600);

    }, 2000);

});