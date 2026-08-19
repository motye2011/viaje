(function () {
    var pista = document.getElementById('carruselPista');
    var slides = pista.querySelectorAll('.carrusel__slide');
    var puntos = document.querySelectorAll('#carruselPuntos .carrusel__punto');
    var btnIzq = document.getElementById('btnIzq');
    var btnDer = document.getElementById('btnDer');
    var total = slides.length;
    var actual = 0;
    var intervalo;

    function irA(idx) {
        actual = (idx + total) % total;
        pista.style.transform = 'translateX(-' + (actual * 100) + '%)';
        puntos.forEach(function (p, i) {
            p.classList.toggle('activo', i === actual);
        });
    }

    function siguiente() { irA(actual + 1); }
    function anterior() { irA(actual - 1); }

    btnDer.addEventListener('click', function () { siguiente(); reiniciar(); });
    btnIzq.addEventListener('click', function () { anterior(); reiniciar(); });

    puntos.forEach(function (p) {
        p.addEventListener('click', function () {
            irA(parseInt(this.dataset.index));
            reiniciar();
        });
    });

    function iniciar() { intervalo = setInterval(siguiente, 5000); }
    function reiniciar() { clearInterval(intervalo); iniciar(); }

    iniciar();
})();
