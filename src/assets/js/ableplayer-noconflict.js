// Able Player requiere jQuery 3.x; el resto del sitio usa jQuery 2.2.4 para
// slick/venobox/stickit. Se carga jQuery 3.7.1 justo antes de ableplayer.min.js
// (que lo captura internamente) y aquí se restaura jQuery 2.2.4 como global
// para que el resto de scripts del sitio no se vean afectados.
jQuery.noConflict(true);
