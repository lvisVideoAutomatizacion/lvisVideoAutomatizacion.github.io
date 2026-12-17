// Able Player solo soporta un vídeo de lengua de signos fijo por reproductor
// (data-sign-src). Este script permite elegir entre varias variantes de país
// cambiando la fuente del vídeo de signos ya creado por Able Player
// (id="<video-id>-sign"), sin recargar el vídeo principal.
(function () {
  // Able Player coloca la ventana flotante de signos donde haya hueco en la
  // ventana del navegador, sin saber que a la derecha del vídeo tenemos nuestro
  // propio panel de selección de país: por defecto queda tapado por la
  // ventana del signante. La reposicionamos dentro del propio recuadro del
  // vídeo (esquina superior derecha) para que nunca se solape con el panel.
  function keepSignWindowInsideVideo(playerWrapper) {
    var signWindow = playerWrapper.querySelector('.able-sign-window');
    if (!signWindow || signWindow.style.display === 'none') return;
    signWindow.style.position = 'absolute';
    signWindow.style.top = '12px';
    signWindow.style.right = '12px';
    signWindow.style.left = 'auto';
    signWindow.style.bottom = 'auto';
  }

  function initSignCountryGroup(group) {
    var video = document.getElementById(group.getAttribute('data-sign-target'));
    var tabs = group.querySelectorAll('[data-sign-src]');
    if (!video || !tabs.length) return;

    var playerWrapper = video.closest('.able-player-wrapper');
    if (playerWrapper) {
      // Delegación: el botón de Able Player se crea de forma asíncrona
      // (después de DOMContentLoaded), así que no podemos engancharnos
      // directamente a él al iniciar.
      // Fase de captura: Able Player detiene la propagación del clic en sus
      // propios botones, así que un listener en fase de burbuja nunca lo vería.
      playerWrapper.addEventListener('click', function (event) {
        if (!event.target.closest('.able-button-handler-sign')) return;
        setTimeout(function () { keepSignWindowInsideVideo(playerWrapper); }, 50);
      }, true);
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        if (tab.classList.contains('is-active')) return;

        var signVideo = document.getElementById(video.id + '-sign');
        if (!signVideo) return;

        var wasPlaying = !signVideo.paused;
        var currentTime = video.currentTime;

        var source = signVideo.querySelector('source');
        if (!source) {
          source = document.createElement('source');
          signVideo.appendChild(source);
        }
        source.setAttribute('src', tab.getAttribute('data-sign-src'));

        signVideo.addEventListener('loadedmetadata', function onReady() {
          signVideo.removeEventListener('loadedmetadata', onReady);
          signVideo.currentTime = currentTime;
          if (wasPlaying) signVideo.play();
        });
        signVideo.load();

        tabs.forEach(function (t) {
          var active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-sign-target]').forEach(initSignCountryGroup);
  });
})();
