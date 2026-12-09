// Mobile menu, screenshot zoom, footer year. No libraries.
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') links.classList.remove('open');
    });
  }

  var shots = document.querySelectorAll('.shots img');
  if (shots.length) {
    var box = document.createElement('div');
    box.className = 'lightbox';
    box.innerHTML = '<img alt="">';
    document.body.appendChild(box);
    var big = box.querySelector('img');
    shots.forEach(function (img) {
      img.addEventListener('click', function () {
        big.src = img.src;
        big.alt = img.alt;
        box.classList.add('open');
      });
    });
    box.addEventListener('click', function () { box.classList.remove('open'); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') box.classList.remove('open'); });
  }

  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // YouTube videos: the page shows only the thumbnail (a plain link to YouTube), and the real
  // player loads when the visitor presses play, so the page stays fast and sets no YouTube cookies before that.
  document.querySelectorAll('a.yt[data-yt]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + a.getAttribute('data-yt') + '?autoplay=1&rel=0&playsinline=1';
      f.title = a.getAttribute('aria-label') || 'YouTube video';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      var box = document.createElement('div');
      box.className = 'yt';
      box.appendChild(f);
      a.replaceWith(box);
    });
  });

  // Floating WhatsApp button on every page. The pre-filled message names the product of the page
  // (/shopflow/, /clinicflow/, /centerflow/) in the page's language.
  var ar = document.documentElement.lang !== 'en';
  var m = location.pathname.match(/\/(shopflow|clinicflow|centerflow)\//);
  var product = m ? { shopflow: 'ShopFlow', clinicflow: 'ClinicFlow', centerflow: 'CenterFlow' }[m[1]] : null;
  var text = ar
    ? 'مرحباً، أريد الاستفسار عن ' + (product || 'برامج ORYN')
    : "Hi, I'd like to know more about " + (product || 'ORYN software');
  var wa = document.createElement('a');
  wa.className = 'wa-float';
  wa.href = 'https://wa.me/201117907911?text=' + encodeURIComponent(text);
  wa.target = '_blank';
  wa.rel = 'noopener';
  wa.setAttribute('aria-label', ar ? 'تواصل معنا على واتساب' : 'Chat with us on WhatsApp');
  wa.innerHTML =
    '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">' +
    '<path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M12 2.5a9.5 9.5 0 0 0-8.2 14.3L2.5 21.5l4.8-1.3A9.5 9.5 0 1 0 12 2.5z"/>' +
    '<path fill="currentColor" transform="translate(6.6 6.6) scale(.45)" d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>' +
    '</svg><span>' + (ar ? 'واتساب' : 'WhatsApp') + '</span>';
  document.body.appendChild(wa);
})();
