// Minimal vanilla JS: mobile menu, photo fallback, and the special-diet list filter.
(function () {
  var btn = document.querySelector('.nav-toggle');
  var nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    // Escape closes the mobile menu and returns focus to the toggle.
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        btn.focus();
      }
    });
  }

  // If a photo file is missing from assets/photos/, hide the broken image so the
  // CI-coloured gradient behind it shows instead.
  document.querySelectorAll('.photo img').forEach(function (im) {
    function gone() { im.style.display = 'none'; }
    if (im.complete && im.naturalWidth === 0) gone();
    im.addEventListener('error', gone);
  });

  // Filter for the Taipei halal and special-diet list. Without JS the full list shows.
  var bar = document.querySelector('.filters');
  if (bar) {
    var items = document.querySelectorAll('.diet li');
    var count = bar.querySelector('.count');
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      var f = b.getAttribute('data-filter'), n = 0;
      bar.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      items.forEach(function (li) {
        var show = f === 'all' || li.getAttribute('data-kind') === f;
        li.hidden = !show;
        if (show) n++;
      });
      if (count) count.textContent = n + ' shown';
    });
  }
})();
