/* Oso Mates - look navideño de temporada.
   Se prende solo del 1 de diciembre al 6 de enero (Reyes) y se apaga solo después.
   Para probarlo fuera de fecha: agregar ?navidad=1 a la URL (?navidad=0 lo apaga).
   - Cartel de arriba rojo con guarda dorada.
   - Portada: guirnalda de luces, nieve que cae y sello "Felices Fiestas".
   - Cinta que corre con mensajes navideños y copos.
   - Gorrito de Papá Noel para el osito y el logo.
   - Sección de regalos (campana.js) y pie de página con detalles navideños.
   Respeta "reducir movimiento" del sistema (sin nieve ni luces titilando). */
(function () {
  var q = /[?&]navidad=([01])/.exec(location.search);
  var hoy = new Date(), m = hoy.getMonth(), d = hoy.getDate();
  var enFecha = (m === 11) || (m === 0 && d <= 6);
  if (q ? q[1] === '0' : !enFecha) return;

  var html = document.documentElement;
  html.classList.add('navidad');
  var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function en() { try { return (localStorage.getItem('om_lang') || 'es') === 'en'; } catch (e) { return false; } }

  var ROJO = '#a3182b', ROJO_OSC = '#6e0f1c', VERDE = '#1d4a35', VERDE_OSC = '#10291e', ORO = '#d9b056';

  var css = document.createElement('style');
  css.id = 'navidad-css';
  css.textContent =
    /* Cartel de arriba */
    '.navidad .promo-banner{background:linear-gradient(90deg,' + ROJO_OSC + ',' + ROJO + ' 50%,' + ROJO_OSC + ')!important;color:#fff8ee!important;}' +
    '.navidad .promo-banner::after{content:"";position:absolute;left:0;right:0;bottom:0;height:3px;' +
      'background:repeating-linear-gradient(-45deg,' + ORO + ' 0 8px,#fff8ee 8px 16px,' + VERDE + ' 16px 24px,#fff8ee 24px 32px);}' +
    '.navidad .promo-banner strong{color:#ffd877!important;}' +
    '.navidad .promo-close{color:rgba(255,248,238,.7)!important;}' +

    /* Logo con gorrito */
    '.navidad .logo{position:relative;}' +
    '.navidad .logo::before{content:"";position:absolute;left:-.55em;top:-.62em;width:1.15em;height:1.15em;transform:rotate(-24deg);pointer-events:none;' +
      'background:url("data:image/svg+xml,' + encodeURIComponent(gorroSVG()) + '") center/contain no-repeat;}' +

    /* Portada */
    '.navidad #hero{position:relative;}' +
    '@media(min-width:901px){.navidad #hero .hero-left{background:radial-gradient(120% 80% at 0% 100%,rgba(29,74,53,.55),transparent 60%),radial-gradient(90% 70% at 100% 0%,rgba(163,24,43,.35),transparent 60%),#0a0a0a!important;}}' +
    '.navidad .nav-nieve{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;}' +
    '.navidad .nav-luces{position:absolute;left:0;right:0;top:80px;height:46px;pointer-events:none;z-index:3;overflow:hidden;}' +
    '@media(max-width:900px){.navidad .nav-luces{top:78px;height:38px;}}' +
    '.navidad .nav-luces svg{display:block;width:100%;height:100%;}' +
    '.navidad .nav-luces .foco{transform-box:fill-box;transform-origin:center;animation:nav-titila 2.4s ease-in-out infinite;}' +
    '.navidad .nav-luces .foco:nth-child(3n){animation-delay:.8s}.navidad .nav-luces .foco:nth-child(3n+1){animation-delay:1.6s}' +
    '@keyframes nav-titila{0%,100%{opacity:1;filter:drop-shadow(0 0 5px currentColor)}50%{opacity:.35;filter:none}}' +
    '.navidad .nav-sello{display:inline-flex;align-items:center;gap:.6rem;margin-bottom:1.3rem;padding:.45rem .95rem;border:1px solid rgba(217,176,86,.55);' +
      'color:' + ORO + ';font-size:.6rem;letter-spacing:.3em;text-transform:uppercase;position:relative;z-index:4;}' +
    '.navidad .nav-sello span{font-size:.8rem;letter-spacing:0;}' +
    '.navidad .hero-title em{color:#f3dfb0;}' +
    '.navidad .hero-eyebrow{color:' + ORO + '!important;}' +
    '.navidad .hero-left .hero-content,.navidad .hero-left > div{position:relative;z-index:4;}' +

    /* Cinta que corre */
    '.navidad .marquee-strip{background:linear-gradient(90deg,' + VERDE_OSC + ',' + VERDE + ',' + VERDE_OSC + ')!important;border-top:1px solid rgba(217,176,86,.35);border-bottom:1px solid rgba(217,176,86,.35);}' +
    '.navidad .marquee-inner span{opacity:.85!important;color:#fff8ee!important;}' +
    '.navidad .marquee-inner span.dot{opacity:1!important;color:' + ORO + '!important;font-size:.8rem;}' +

    /* Detalles en botones y carrito */
    '.navidad .cart-count{background:' + ROJO + '!important;color:#fff!important;}' +

    /* Sección de regalos (campana.js) */
    '.navidad #regalos{position:relative;background:linear-gradient(180deg,#f7efe6,#f3e6da)!important;border-top:4px solid ' + ROJO + ';}' +
    '.navidad #regalos::before{content:"";position:absolute;left:0;right:0;top:0;height:10px;' +
      'background:repeating-linear-gradient(-45deg,' + ROJO + ' 0 10px,#fff 10px 20px);opacity:.9;}' +
    '[data-theme="dark"].navidad #regalos{background:linear-gradient(180deg,#1f1714,#1a1412)!important;}' +
    '.navidad #regalos .dm-eyebrow{color:' + ROJO + '!important;font-weight:600;}' +
    '[data-theme="dark"].navidad #regalos .dm-eyebrow{color:#e0707e!important;}' +
    '.navidad #regalos .dm-title em{color:' + ROJO + ';}' +
    '[data-theme="dark"].navidad #regalos .dm-title em{color:#e0707e;}' +
    '.navidad #regalos .dm-card{position:relative;}' +
    '.navidad #regalos .dm-card::after{content:"";position:absolute;top:10px;right:10px;width:34px;height:34px;pointer-events:none;' +
      'background:url("data:image/svg+xml,' + encodeURIComponent(monioSVG()) + '") center/contain no-repeat;filter:drop-shadow(0 2px 3px rgba(0,0,0,.25));}' +
    '.navidad #regalos .dm-card img{box-shadow:0 0 0 1px rgba(163,24,43,.12);}' +
    '.navidad #regalos .dm-btn:not(.ghost){background:' + ROJO + ';}' +

    /* Títulos de sección: un toque de color en la cursiva */
    '.navidad .section-title em,.navidad h2 em{color:' + ROJO + ';}' +
    '[data-theme="dark"].navidad .section-title em,[data-theme="dark"].navidad h2 em{color:#e0707e;}' +

    /* Pie de página */
    '.navidad footer{position:relative;border-top:4px solid ' + ROJO + ';}' +
    '.navidad .nav-fiestas{text-align:center;padding:2.2rem 1rem 0;font-family:"Cormorant Garamond",serif;font-style:italic;font-size:clamp(1.6rem,3vw,2.2rem);font-weight:300;color:#f3dfb0;}' +
    '.navidad .nav-fiestas small{display:block;margin-top:.4rem;font-family:Montserrat,sans-serif;font-style:normal;font-size:.6rem;letter-spacing:.28em;text-transform:uppercase;color:' + ORO + ';}' +

    /* Osito con gorrito */
    '.navidad #oso-hat .pom{animation:nav-pompon 3s ease-in-out infinite;transform-box:fill-box;transform-origin:center;}' +
    '@keyframes nav-pompon{0%,100%{transform:rotate(0)}50%{transform:rotate(8deg)}}' +

    '@media(max-width:768px){.navidad .nav-sello{font-size:.52rem;letter-spacing:.22em;margin-bottom:1rem;}.navidad #regalos .dm-card::after{width:28px;height:28px;}}' +
    '@media(prefers-reduced-motion:reduce){.navidad .nav-luces .foco,.navidad #oso-hat .pom{animation:none!important;}}';
  document.head.appendChild(css);

  function gorroSVG() {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' +
      '<path d="M8 46 C14 22 30 8 46 10 C54 11 58 20 56 30 C52 24 46 22 42 26 C40 34 40 40 42 46 Z" fill="' + ROJO + '"/>' +
      '<rect x="4" y="44" width="42" height="12" rx="6" fill="#fff8ee"/>' +
      '<circle cx="56" cy="32" r="7" fill="#fff8ee"/></svg>';
  }
  function monioSVG() {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' +
      '<path d="M32 30 C22 14 8 16 10 26 C12 34 26 32 32 30 Z" fill="' + ROJO + '"/>' +
      '<path d="M32 30 C42 14 56 16 54 26 C52 34 38 32 32 30 Z" fill="' + ROJO + '"/>' +
      '<path d="M30 32 L20 52 L26 50 L28 56 L32 36 Z" fill="' + ROJO_OSC + '"/>' +
      '<path d="M34 32 L44 52 L38 50 L36 56 L32 36 Z" fill="' + ROJO_OSC + '"/>' +
      '<circle cx="32" cy="30" r="5" fill="' + ORO + '"/></svg>';
  }

  /* ---- Guirnalda de luces sobre la portada ---- */
  function luces(hero) {
    if (hero.querySelector('.nav-luces')) return;
    var colores = ['#ff4d5e', ORO, '#3fd17f', '#ffffff', '#ff9f43'];
    var w = 1200, n = 26, cable = 'M0 6', focos = '';
    for (var i = 0; i <= n; i++) {
      var x = (w / n) * i, y = 6 + Math.sin(i / n * Math.PI * 6) * 0 + (i % 2 ? 14 : 6);
      cable += ' Q' + (x - w / n / 2).toFixed(1) + ' ' + (y + 10) + ' ' + x.toFixed(1) + ' ' + y;
      if (i > 0 && i < n) {
        var c = colores[i % colores.length];
        focos += '<g class="foco" style="color:' + c + '"><rect x="' + (x - 2.5) + '" y="' + (y) + '" width="5" height="5" fill="#2b2b2b"/>' +
          '<ellipse cx="' + x + '" cy="' + (y + 13) + '" rx="5" ry="8" fill="' + c + '"/></g>';
      }
    }
    var div = document.createElement('div');
    div.className = 'nav-luces';
    div.setAttribute('aria-hidden', 'true');
    div.innerHTML = '<svg viewBox="0 0 ' + w + ' 46" preserveAspectRatio="none"><path d="' + cable + '" fill="none" stroke="#1d1d1d" stroke-width="2"/>' + focos + '</svg>';
    hero.appendChild(div);
  }

  /* ---- Nieve en la portada ---- */
  function nieve(hero) {
    if (quieto || hero.querySelector('.nav-nieve')) return;
    var cv = document.createElement('canvas');
    cv.className = 'nav-nieve';
    cv.setAttribute('aria-hidden', 'true');
    hero.appendChild(cv);
    var ctx = cv.getContext('2d'), copos = [], W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2), visible = true;
    function medir() {
      W = hero.clientWidth; H = hero.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var cant = Math.round(Math.min(110, W * H / 9000));
      while (copos.length < cant) copos.push(nuevo(true));
      copos.length = cant;
    }
    function nuevo(alAzar) {
      return { x: Math.random() * W, y: alAzar ? Math.random() * H : -10, r: 1 + Math.random() * 2.6,
               v: .35 + Math.random() * .9, o: Math.random() * Math.PI * 2, a: .45 + Math.random() * .5 };
    }
    function paso() {
      if (visible) {
        ctx.clearRect(0, 0, W, H);
        for (var i = 0; i < copos.length; i++) {
          var c = copos[i];
          c.y += c.v; c.o += .012; c.x += Math.sin(c.o) * .45;
          if (c.y > H + 10) copos[i] = c = nuevo(false);
          ctx.beginPath(); ctx.arc(c.x, c.y, c.r, 0, 6.283);
          ctx.fillStyle = 'rgba(255,255,255,' + c.a + ')'; ctx.fill();
        }
      }
      requestAnimationFrame(paso);
    }
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(hero);
    window.addEventListener('resize', medir);
    medir(); paso();
  }

  /* ---- Sello "Felices Fiestas" en la portada ---- */
  function sello() {
    var eb = document.querySelector('.hero-eyebrow');
    if (!eb || document.querySelector('.nav-sello')) return;
    var s = document.createElement('div');
    s.className = 'nav-sello';
    s.innerHTML = '<span>❄</span>' + (en() ? 'Happy Holidays' : 'Felices Fiestas') + '<span>❄</span>';
    eb.parentNode.insertBefore(s, eb);
  }

  /* ---- Cinta que corre ---- */
  function cinta() {
    var mi = document.querySelector('.marquee-inner');
    if (!mi || mi.dataset.navidad) return;
    mi.dataset.navidad = '1';
    var frases = en()
      ? ['Merry Christmas', 'Give a hand-carved mate', 'Personal engraving', 'Shipping nationwide', 'Unique pieces', 'Happy New Year']
      : ['Feliz Navidad', 'Regalá un mate tallado a mano', 'Grabado personalizado', 'Envíos a todo el país', 'Piezas únicas', 'Feliz Año Nuevo'];
    var uno = frases.map(function (f) { return '<span>' + f + '</span><span class="dot">❄</span>'; }).join('');
    mi.innerHTML = uno + uno;
  }

  /* ---- Gorrito para el osito ---- */
  function osito() {
    var cabeza = document.getElementById('oso-nod');
    if (!cabeza || document.getElementById('oso-hat')) return;
    var ns = 'http://www.w3.org/2000/svg';
    var g = document.createElementNS(ns, 'g');
    g.setAttribute('id', 'oso-hat');
    g.innerHTML =
      '<path d="M98 34 C104 0 140 -26 176 -22 C196 -20 214 -4 222 14 C210 8 198 10 190 18 C176 18 150 24 98 34 Z" fill="' + ROJO + '"/>' +
      '<path d="M120 -6 C140 -20 168 -24 186 -18" fill="none" stroke="' + ROJO_OSC + '" stroke-width="4" stroke-linecap="round" opacity=".55"/>' +
      '<path d="M88 30 C120 14 170 6 214 16 C220 18 222 30 214 32 C172 24 124 32 94 44 C86 46 82 34 88 30 Z" fill="#fff8ee" stroke="#1a1714" stroke-width="2.5"/>' +
      '<g class="pom"><circle cx="226" cy="18" r="12" fill="#fff8ee" stroke="#1a1714" stroke-width="2.5"/></g>';
    cabeza.appendChild(g);
  }

  /* ---- Pie de página ---- */
  function pie() {
    var f = document.querySelector('footer');
    if (!f || f.querySelector('.nav-fiestas')) return;
    var d = document.createElement('div');
    d.className = 'nav-fiestas';
    d.innerHTML = en()
      ? 'Merry Christmas &amp; Happy New Year<small>❄ Thanks for sharing a mate with us this year ❄</small>'
      : 'Feliz Navidad y próspero Año Nuevo<small>❄ Gracias por compartir unos mates con nosotros este año ❄</small>';
    f.insertBefore(d, f.firstChild);
  }

  function armar() {
    var hero = document.getElementById('hero');
    if (hero) { luces(hero); nieve(hero); sello(); }
    cinta(); osito(); pie();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', armar); else armar();
  /* El osito y algunas partes se arman después: un segundo intento por las dudas */
  window.addEventListener('load', armar);
})();
