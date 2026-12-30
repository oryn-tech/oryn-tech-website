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

  var shots = document.querySelectorAll('.zoom img');
  if (shots.length) {
    var box = document.createElement('div');
    box.className = 'lightbox';
    box.innerHTML = '<img alt="">';
    document.body.appendChild(box);
    var big = box.querySelector('img');
    shots.forEach(function (img) {
      img.tabIndex = 0;
      img.setAttribute('role', 'button');
      img.addEventListener('keydown', function (e) { if (e.key === 'Enter') img.click(); });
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
  // (/shopflow/, /clinicflow/, /centerflow/, /caseflow/) in the page's language.
  var ar = document.documentElement.lang !== 'en';
  var m = location.pathname.match(/\/(shopflow|clinicflow|centerflow|caseflow|pharmaflow)\//);
  var product = m ? { shopflow: 'ShopFlow', clinicflow: 'ClinicFlow', centerflow: 'CenterFlow', caseflow: 'CaseFlow', pharmaflow: 'PharmaFlow Plus' }[m[1]] : null;
  var text = ar
    ? 'مرحباً، أريد الاستفسار عن ' + (product || 'خدمات ORYN')
    : "Hi, I'd like to know more about " + (product || 'ORYN services');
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

  // Program pages opened on a phone: the programs run on Windows, so offer to send the link to the computer.
  var downloads = document.querySelector('.downloads');
  if (downloads && product && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
    var link = location.origin + location.pathname + '#download';
    var card = document.createElement('div');
    card.className = 'card to-pc';
    card.innerHTML = ar
      ? '<h3>أنت الآن على الموبايل، والبرنامج يعمل على كمبيوتر ويندوز</h3><p>أرسل رابط التحميل لنفسك على واتساب، ثم افتحه من الكمبيوتر.</p>'
      : '<h3>You are on a phone, and this program runs on a Windows PC</h3><p>Send yourself the download link on WhatsApp, then open it on your computer.</p>';
    var row = document.createElement('div');
    row.className = 'btn-row';
    var send = document.createElement('a');
    send.className = 'btn btn-whatsapp';
    send.setAttribute('data-send-pc', '');
    send.target = '_blank';
    send.rel = 'noopener';
    send.href = 'https://wa.me/?text=' + encodeURIComponent((ar ? 'رابط تحميل ' : 'Download link for ') + product + ': ' + link);
    send.textContent = ar ? 'أرسل الرابط على واتساب' : 'Send the link on WhatsApp';
    row.appendChild(send);
    if (navigator.clipboard) {
      var copy = document.createElement('button');
      copy.type = 'button';
      copy.className = 'btn btn-ghost';
      copy.textContent = ar ? 'انسخ الرابط' : 'Copy the link';
      copy.addEventListener('click', function () {
        navigator.clipboard.writeText(link).then(
          function () { copy.textContent = ar ? 'تم نسخ الرابط' : 'Link copied'; },
          function () { copy.textContent = link; });
      });
      row.appendChild(copy);
    }
    card.appendChild(row);
    downloads.parentNode.insertBefore(card, downloads);
  }

  // Quote form: builds a WhatsApp message from the answers. Nothing is stored or sent anywhere else.
  var quote = document.querySelector('form.quote');
  if (quote) {
    quote.addEventListener('submit', function (e) {
      e.preventDefault();
      var kind = quote.querySelector('input[name=kind]:checked');
      var business = quote.business.value.trim();
      var details = quote.details.value.trim();
      var lines = [(ar ? 'مرحباً، أريد عرض سعر: ' : "Hi, I'd like a quote for: ") + kind.value];
      if (business) lines.push((ar ? 'النشاط: ' : 'Business: ') + business);
      if (details) lines.push((ar ? 'التفاصيل: ' : 'Details: ') + details);
      if (window.orynTrack) window.orynTrack('Lead', { service: kind.getAttribute('data-kind') });
      var url = 'https://wa.me/201117907911?text=' + encodeURIComponent(lines.join('\n'));
      var w = window.open(url, '_blank');
      if (w) w.opener = null; else location.href = url;
    });
  }

  // Privacy page: switch visit measurement off or on for this browser.
  var opt = document.querySelector('[data-tracking-switch]');
  if (opt) {
    var off = function () { try { return localStorage.getItem('oryn-no-tracking') === '1'; } catch (e) { return false; } };
    var show = function () {
      opt.textContent = off() ? (ar ? 'القياس متوقف. اضغط لتشغيله' : 'Measurement is off. Turn it on')
                              : (ar ? 'أوقف قياس زياراتي' : 'Turn off measurement for me');
    };
    opt.addEventListener('click', function () {
      try { if (off()) localStorage.removeItem('oryn-no-tracking'); else localStorage.setItem('oryn-no-tracking', '1'); } catch (e) { /* storage blocked */ }
      show();
    });
    show();
  }
})();
