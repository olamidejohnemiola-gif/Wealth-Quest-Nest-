(function () {
  var hdr = document.querySelector('.main-header');
  if (!hdr) return;

  // Header height -> CSS variable (so content never hides under it)
  function setH() { document.documentElement.style.setProperty('--hdr-h', hdr.offsetHeight + 'px'); }
  setH();
  window.addEventListener('resize', setH);
  window.addEventListener('load', setH);

  // Slightly denser glass after scrolling
  function onScroll() { hdr.classList.toggle('scrolled', window.scrollY > 30); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Turn the big Language block into a small globe button
  var lang = hdr.querySelector('.nav-language');
  var bar = hdr.querySelector('.header-container') || hdr;
  var toggle = document.getElementById('menu-toggle');
  if (lang) {
    var wrap = document.createElement('div');
    wrap.className = 'lang-wrap';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lang-btn';
    btn.setAttribute('aria-label', 'Change language');
    btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<i class="bx bx-globe" aria-hidden="true"></i>';
    wrap.appendChild(btn);
    wrap.appendChild(lang);

    // Phone: sits next to the menu button. Desktop: sits at the end of the nav.
    function place() {
      var mobile = toggle && getComputedStyle(toggle).display !== 'none';
      if (mobile) { if (wrap.nextSibling !== toggle) bar.insertBefore(wrap, toggle); }
      else { bar.appendChild(wrap); }
      setH();
    }
    place();
    window.addEventListener('resize', place);

    function close() { wrap.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = wrap.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', function (e) {
      if (!wrap.contains(e.target) && !e.target.closest('.goog-te-menu-frame')) close();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  // Pages that have the widget but never loaded Google Translate (privacy, terms)
  if (document.getElementById('google_translate_element') && typeof window.googleTranslateElementInit !== 'function') {
    window.googleTranslateElementInit = function () {
      new google.translate.TranslateElement({ pageLanguage: 'en', autoDisplay: false }, 'google_translate_element');
    };
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    document.body.appendChild(s);
  }
})();
