// Able Player solo soporta un vídeo de lengua de signos fijo por reproductor
// (data-sign-src). Este script permite elegir entre varias variantes de país
// cambiando la fuente del vídeo de signos ya creado por Able Player
// (id="<video-id>-sign"), sin recargar el vídeo principal.
(function () {
  function initSignCountryGroup(group) {
    var video = document.getElementById(group.getAttribute('data-sign-target'));
    var tabs = group.querySelectorAll('[data-sign-src]');
    if (!video || !tabs.length) return;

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
