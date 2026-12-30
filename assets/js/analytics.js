// Meta Pixel + Google Analytics 4 for every page.
// Paste the IDs between the quotes and publish. While an ID is empty, that service is not loaded at all.
(function () {
  var META_PIXEL_ID = '1172229592217154';   // numbers only, e.g. '123456789012345' (Meta Events Manager > Data sources)
  var GA4_ID = '';          // e.g. 'G-XXXXXXXXXX' (Google Analytics > Admin > Data streams)

  // Events sent to both services:
  //   PageView        every page
  //   ViewContent     a program page or a service page (content_name says which one)
  //   TrialDownload   click on a trial download button (content_name = program, version = x64 / x86)
  //   SendToPC        phone visitor sends the download link to their computer
  //   Contact         click on a WhatsApp / e-mail link
  //   Lead            the quote form opened WhatsApp with a ready message
  // What the visitor types in the quote form is never sent.
  var PAGES = {
    shopflow: ['ShopFlow', 'program'], clinicflow: ['ClinicFlow', 'program'],
    centerflow: ['CenterFlow', 'program'], caseflow: ['CaseFlow', 'program'], pharmaflow: ['PharmaFlow Plus', 'program'],
    websites: ['Websites', 'service'], 'mobile-apps': ['Mobile apps', 'service']
  };
  var STANDARD = { ViewContent: 1, Contact: 1, Lead: 1 };

  var part = location.pathname.replace(/^\/en\//, '/').split('/')[1];
  var page = PAGES[part] || null;
  var optedOut = false;
  try { optedOut = localStorage.getItem('oryn-no-tracking') === '1'; } catch (e) { /* storage blocked */ }
  var local = /^(localhost|127\.|\[::1\])/.test(location.hostname);
  var on = !optedOut && !local;
  var pixel = on && /^\d{6,20}$/.test(META_PIXEL_ID);
  var ga = on && /^G-[A-Z0-9]+$/.test(GA4_ID);

  if (pixel) {
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0;
      t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    fbq('set', 'autoConfig', false, META_PIXEL_ID);   // no automatic button/form scanning, only the events below
    fbq('init', META_PIXEL_ID);
    fbq('track', 'PageView');
  }
  if (ga) {
    var g = document.createElement('script');
    g.async = true;
    g.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA4_ID;
    document.head.appendChild(g);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', GA4_ID);
  }

  function track(name, data) {
    data = data || {};
    if (page && !data.content_name) { data.content_name = page[0]; data.content_category = page[1]; }
    if (pixel) fbq(STANDARD[name] ? 'track' : 'trackCustom', name, data);
    if (ga) gtag('event', name, data);
  }
  window.orynTrack = track;

  if (page) track('ViewContent');

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.href;
    if (/github\.com\/oryn-tech\/.+\.exe$/i.test(href)) track('TrialDownload', { version: /x86/i.test(href) ? 'x86' : 'x64' });
    else if (a.hasAttribute('data-send-pc')) track('SendToPC');
    else if (/^https:\/\/wa\.me\/\d/.test(href)) track('Contact', { method: 'whatsapp' });
    else if (/^mailto:/.test(href)) track('Contact', { method: 'email' });
  });
})();
