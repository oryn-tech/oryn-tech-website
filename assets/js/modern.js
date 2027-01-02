// Movement for the modern look (modern.css). No libraries. Without this file the page is complete, only still.
(function () {
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Computers: the pictures at the top follow the mouse a little.
  var top = document.querySelector('.hero, .p-hero');
  if (top && !calm && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    var waiting = false, x = 0, y = 0;
    top.addEventListener('pointermove', function (e) {
      var r = top.getBoundingClientRect();
      x = (e.clientX - r.left) / r.width * 2 - 1;
      y = (e.clientY - r.top) / r.height * 2 - 1;
      if (waiting) return;
      waiting = true;
      requestAnimationFrame(function () {
        waiting = false;
        top.style.setProperty('--mx', x.toFixed(3));
        top.style.setProperty('--my', y.toFixed(3));
      });
    });
    top.addEventListener('pointerleave', function () {
      x = y = 0;
      top.style.setProperty('--mx', 0);
      top.style.setProperty('--my', 0);
    });
  }

  if (!('IntersectionObserver' in window)) return;

  // Program pages on a wide screen: the picture stays in place and changes with the text beside it.
  // On a smaller screen everything goes back to where it was in the page.
  var tours = [].slice.call(document.querySelectorAll('#features .tour'));
  var wide = matchMedia('(min-width: 1000px) and (min-height: 620px)');
  var stage = null, watch = null;
  function pin() {
    if (wide.matches === !!stage || tours.length < 3) return;
    if (!wide.matches) {
      watch.disconnect();
      tours.forEach(function (t) {
        t.classList.remove('on');
        t._pic.classList.remove('on');
        t.insertBefore(t._pic, t.firstChild);
        stage.parentNode.insertBefore(t, stage);
      });
      stage.remove();
      stage = null;
      return;
    }
    stage = document.createElement('div');
    stage.className = 'tour-stage';
    stage.innerHTML = '<div class="tour-pin"></div><div class="tour-steps"></div>';
    tours[0].parentNode.insertBefore(stage, tours[0]);
    tours.forEach(function (t) {
      t._pic = t.querySelector('figure');
      stage.firstChild.appendChild(t._pic);
      stage.lastChild.appendChild(t);
    });
    function show(now) {
      tours.forEach(function (t) {
        t.classList.toggle('on', t === now);
        t._pic.classList.toggle('on', t === now);
      });
    }
    show(tours[0]);
    // the text that crosses the middle of the screen is the one shown
    watch = new IntersectionObserver(function (list) {
      list.forEach(function (e) { if (e.isIntersecting) show(e.target); });
    }, { rootMargin: '-50% 0px -50% 0px' });
    tours.forEach(function (t) { watch.observe(t); });
  }
  pin();
  wide.addEventListener('change', pin);

  // Blocks appear one after another while scrolling, once. What is already on the screen never hides.
  if (calm) return;
  var blocks = document.querySelectorAll('.section-head, .service, .program, .steps li, .points > div, .shots figure, .downloads .card, .plans .card, .faq details, .quote, .contact-item, .yt, .cta-band' + (stage ? '' : ', .tour'));
  var seen = new IntersectionObserver(function (list) {
    var n = 0;
    list.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      seen.unobserve(el);
      el.style.setProperty('--wait', Math.min(n++, 5) * 70 + 'ms');
      el.classList.add('in');
      setTimeout(function () {
        el.classList.remove('rise', 'in');
        el.style.removeProperty('--wait');
      }, 1100);
    });
  }, { rootMargin: '0px 0px -6% 0px' });
  var line = innerHeight;
  [].map.call(blocks, function (el) { return el.getBoundingClientRect().top > line ? el : null; }).forEach(function (el) {
    if (!el) return;
    el.classList.add('rise');
    seen.observe(el);
  });
})();
