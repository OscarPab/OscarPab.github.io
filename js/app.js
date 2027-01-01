(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // ---------- Año ----------
  var y = $('#year');
  if (y) y.textContent = new Date().getFullYear();

  // ---------- Aparición al hacer scroll ----------
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    reveals.forEach(function (el) { ro.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  // ---------- Navegación activa ----------
  var links = $$('[data-nav]');
  var sections = $$('main section[id]');
  if ('IntersectionObserver' in window) {
    var no = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.id;
        links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('data-nav') === id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { no.observe(s); });
  }

  // ---------- Fotos: pop-up sobre la misma página ----------
  // Sin JavaScript cada foto es un enlace normal a la imagen.
  var visor = $('#visor'), fotos = $$('.foto');
  if (visor && visor.showModal && fotos.length) {
    var actual = 0, x0 = null, tira = $('.visor-tira', visor);
    fotos.forEach(function (f, n) {
      var b = document.createElement('button'), m = document.createElement('img');
      b.type = 'button';
      b.setAttribute('data-foto', n);
      b.setAttribute('aria-label', $('figcaption b', f).textContent);
      m.alt = ''; m.loading = 'lazy';
      m.src = $('img', f).getAttribute('srcset').split(' ')[0];
      b.appendChild(m); tira.appendChild(b);
    });
    var ver = function (n) {
      actual = (n + fotos.length) % fotos.length;
      var de = fotos[actual], foto = $('.visor-foto img', visor), src = $('img', de);
      // El fondo borroso se ve al instante mientras llega la foto grande.
      $('.visor-foto', visor).style.backgroundImage = de.style.backgroundImage;
      foto.src = src.getAttribute('src');
      foto.alt = src.alt;
      ['small', 'b', 'span'].forEach(function (t) { $('.visor-info > ' + t, visor).textContent = $('figcaption ' + t, de).textContent; });
      $('output', visor).textContent = 'Foto ' + (actual + 1) + ' de ' + fotos.length;
      $$('button', tira).forEach(function (b, k) { b.setAttribute('aria-current', k === actual); });
    };
    fotos.forEach(function (f, n) {
      $('a', f).addEventListener('click', function (e) {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault(); ver(n); visor.showModal();
      });
    });
    visor.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (e.target === visor || (b && b.classList.contains('visor-x'))) visor.close();
      else if (b && b.hasAttribute('data-ir')) ver(actual + Number(b.getAttribute('data-ir')));
      else if (b) ver(Number(b.getAttribute('data-foto')));
    });
    visor.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') ver(actual + 1);
      if (e.key === 'ArrowLeft') ver(actual - 1);
    });
    visor.addEventListener('touchstart', function (e) { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
    visor.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var d = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(d) > 50) ver(actual + (d < 0 ? 1 : -1));
    });
    visor.addEventListener('close', function () { $('a', fotos[actual]).focus({ preventScroll: true }); });
  }

  // ---------- Datos de la tarjeta ----------
  var PERFIL = {
    nombre: 'Oscar Pablo Morales Zuñiga',
    apellidos: 'Morales Zuñiga',
    nombres: 'Oscar Pablo',
    titulo: 'Física Computacional · Ingeniería de Software',
    org: 'LiminalCoded',
    tel: '+527441535937',
    mail: 'oscaripingui@gmail.com',
    linkedin: 'https://www.linkedin.com/in/oscarpab/',
    github: 'https://github.com/OscarPab',
    orcid: 'https://orcid.org/0009-0006-0860-2809',
    ciudad: 'Puebla',
    pais: 'México'
  };
  var pageUrl = location.origin + location.pathname.replace(/index\.html$/, '');
  if (location.protocol === 'file:') pageUrl = 'https://oscarpab.github.io/';
  var shareText = PERFIL.nombre + ' · ' + PERFIL.titulo + '. Mi portafolio y tarjeta digital:';

  // ---------- QR ----------
  var qrBox = $('#qr');
  if (qrBox && typeof qrcode === 'function') {
    try {
      var q = qrcode(0, 'M');
      q.addData(pageUrl);
      q.make();
      qrBox.innerHTML = q.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
      var svg = $('svg', qrBox);
      if (svg) { svg.setAttribute('aria-hidden', 'true'); }
    } catch (err) { qrBox.hidden = true; }
  }
  var qu = $('#qr-url');
  if (qu) qu.textContent = pageUrl.replace(/^https?:\/\//, '').replace(/\/$/, '');

  // ---------- Aviso ----------
  var toast = $('#toast'), toastT;
  function say(msg) {
    if (!toast) return;
    toast.textContent = msg;
    clearTimeout(toastT);
    toastT = setTimeout(function () { toast.textContent = ''; }, 3500);
  }

  // ---------- Compartir ----------
  var menu = $('#share-menu');
  function fillMenu() {
    var u = encodeURIComponent(pageUrl), t = encodeURIComponent(shareText);
    var set = function (id, href) { var a = $(id); if (a) a.href = href; };
    set('#sh-wa', 'https://wa.me/?text=' + t + '%20' + u);
    set('#sh-tg', 'https://t.me/share/url?url=' + u + '&text=' + t);
    set('#sh-li', 'https://www.linkedin.com/sharing/share-offsite/?url=' + u);
    set('#sh-fb', 'https://www.facebook.com/sharer/sharer.php?u=' + u);
    set('#sh-x', 'https://twitter.com/intent/tweet?text=' + t + '&url=' + u);
    set('#sh-mail', 'mailto:?subject=' + encodeURIComponent('Tarjeta digital · ' + PERFIL.nombre) + '&body=' + t + '%20' + u);
  }
  fillMenu();

  var btnShare = $('#btn-share');
  if (btnShare) btnShare.addEventListener('click', function () {
    if (navigator.share) {
      navigator.share({ title: PERFIL.nombre + ' · Tarjeta digital', text: shareText, url: pageUrl })
        .catch(function (e) { if (e && e.name !== 'AbortError' && menu) menu.hidden = false; });
    } else if (menu) {
      menu.hidden = !menu.hidden;
      if (!menu.hidden) menu.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

  // ---------- Copiar enlace ----------
  var btnCopy = $('#btn-copy');
  if (btnCopy) btnCopy.addEventListener('click', function () {
    var done = function () { say('Enlace copiado: ' + pageUrl); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(pageUrl).then(done, fallback);
    } else { fallback(); }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = pageUrl; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { say('Copia este enlace: ' + pageUrl); }
      document.body.removeChild(ta);
    }
  });

  // ---------- vCard (.vcf) ----------
  function esc(s) { return String(s).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;'); }
  function vcard() {
    return [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'N:' + esc(PERFIL.apellidos) + ';' + esc(PERFIL.nombres) + ';;;',
      'FN:' + esc(PERFIL.nombre),
      'ORG:' + esc(PERFIL.org),
      'TITLE:' + esc(PERFIL.titulo),
      'TEL;TYPE=CELL,VOICE:' + PERFIL.tel,
      'EMAIL;TYPE=INTERNET,PREF:' + PERFIL.mail,
      'ADR;TYPE=WORK:;;;' + esc(PERFIL.ciudad) + ';Puebla;;' + esc(PERFIL.pais),
      'URL:' + pageUrl,
      'URL:' + PERFIL.linkedin,
      'URL:' + PERFIL.github,
      'NOTE:' + esc('Física computacional (FCFM-BUAP) e ingeniería de software (UVEG). Founder de LiminalCoded y AxoSchool. ORCID: ' + PERFIL.orcid),
      'END:VCARD'
    ].join('\r\n');
  }
  var btnVcf = $('#btn-vcf');
  if (btnVcf) btnVcf.addEventListener('click', function () {
    var blob = new Blob([vcard()], { type: 'text/vcard;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'Oscar-Pablo-Morales-Zuniga.vcf';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); document.body.removeChild(a); }, 1000);
    say('Contacto descargado. Ábrelo para guardarlo en tu teléfono.');
  });

  // ---------- PWA: instalar y service worker ----------
  var deferred;
  var btnInstall = $('#btn-install');
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
    if (btnInstall) btnInstall.hidden = false;
  });
  if (btnInstall) btnInstall.addEventListener('click', function () {
    if (!deferred) return;
    deferred.prompt();
    deferred.userChoice.finally(function () { deferred = null; btnInstall.hidden = true; });
  });
  window.addEventListener('appinstalled', function () { if (btnInstall) btnInstall.hidden = true; });

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () { /* sin conexión o bloqueado: el sitio sigue funcionando */ });
    });
  }
})();
