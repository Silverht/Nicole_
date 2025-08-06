window.addEventListener("load", function() {
    let musica = document.getElementById("musica");
    musica.play().catch(() => {
        console.log("El navegador bloqueó la reproducción automática. Haz clic en la página para iniciar la música.");
    });
});


