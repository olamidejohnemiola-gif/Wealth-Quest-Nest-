/* WQN auto-generated course art.
   Every .course-card gets its own picture built from its title/category — no image files.
   Add a new course card and it gets artwork automatically. */
(function () {
  var ICONS = {
    ai:      '<path d="M32 8l5 15 15 5-15 5-5 15-5-15-15-5 15-5z"/><path d="M50 40l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
    image:   '<rect x="10" y="14" width="44" height="36" rx="5"/><circle cx="24" cy="27" r="5"/><path d="M12 46l13-13 9 9 7-7 11 11"/>',
    web:     '<path d="M22 20L10 32l12 12M42 20l12 12-12 12M36 14L28 50"/>',
    design:  '<path d="M12 52l6-18L44 8l12 12-26 26z"/><path d="M38 14l12 12M18 34l12 12"/>',
    video:   '<rect x="8" y="14" width="48" height="36" rx="6"/><path d="M27 25v14l13-7z"/>',
    code:    '<path d="M22 20L10 32l12 12M42 20l12 12-12 12"/>',
    business:'<path d="M10 50V30M24 50V18M38 50V26M52 50V10"/><path d="M8 52h48"/>',
    default: '<path d="M32 12L6 24l26 12 26-12z"/><path d="M16 31v12c0 4 7 8 16 8s16-4 16-8V31"/><path d="M58 24v16"/>'
  };
  var RULES = [
    [/prompt|chatgpt|\bai\b|artificial|automation|machine|content creation/i, 'ai'],
    [/image generation|ai art|midjourney|art\b/i, 'image'],
    [/web|html|css|javascript|developer|coding|website/i, 'web'],
    [/graphic|design|brand|logo|canva|photoshop|illustrat/i, 'design'],
    [/video|editing|film|motion|cinemat/i, 'video'],
    [/python|program|app\b/i, 'code'],
    [/business|market|sales|finance|money|wealth|entrepren/i, 'business']
  ];
  // brand-friendly colour pairs: [accent, glow]
  var PALETTES = [
    ['#ffd700', '#ff9a1f'], ['#38d6c4', '#2a7fff'], ['#b784ff', '#ff5fa8'],
    ['#ff8a5c', '#ffd700'], ['#4fc3f7', '#7c5cff'], ['#7be495', '#2bb3a3']
  ];

  /* Realistic photos shown on each course card (first match wins).
     Add your own: { match: /keyword/i, src: 'your-photo.jpg', pos: 'center 40%' }
     Or put data-photo="file.jpg" on a .course-card. If a photo can't load, the generated art stays. */
  var PHOTOS = [
    { match: /image generation|ai art|midjourney|creative ai/i,  src: ['https://images.unsplash.com/photo-1545239351-1141bd82e8a6?q=80&w=1200&auto=format&fit=crop', 'image8.jpg'],      pos: 'center 50%' },
    { match: /prompt|chatgpt|ai content|ai skills/i,             src: ['https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop', 'image2.jpg'],      pos: 'center 40%' },
    { match: /web|html|css|javascript|coding|developer/i,        src: ['https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop', 'image10.jpg'],     pos: 'center 45%' },
    { match: /graphic|design|brand|logo|canva|photoshop/i,       src: ['https://images.unsplash.com/photo-1545239351-1141bd82e8a6?q=80&w=1200&auto=format&fit=crop', 'image7.jpg'],      pos: 'center 50%' },
    { match: /video|editing|film|motion/i,                       src: ['https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?q=80&w=1200&auto=format&fit=crop', 'services-bg.jpg'], pos: 'center 55%' }
  ];
  function photoFor(card, text) {
    var custom = card.getAttribute('data-photo');
    if (custom) return { src: custom, pos: card.getAttribute('data-photo-pos') || 'center' };
    for (var i = 0; i < PHOTOS.length; i++) if (PHOTOS[i].match.test(text)) return PHOTOS[i];
    return null;
  }

  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rng(seed) {
    return function () { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
  }
  function pickIcon(text) {
    for (var i = 0; i < RULES.length; i++) if (RULES[i][0].test(text)) return RULES[i][1];
    return 'default';
  }

  function build(title, cat, idx) {
    var key = (title + '|' + cat), h = hash(key), r = rng(h);
    var pal = PALETTES[(idx > 0 ? idx : h) % PALETTES.length], c1 = pal[0], c2 = pal[1];
    var icon = ICONS[pickIcon(title + ' ' + cat)];
    var id = 'ca' + h.toString(36);
    var shapes = '';
    for (var i = 0; i < 9; i++) {
      var x = Math.round(r() * 400), y = Math.round(r() * 230), s = 6 + Math.round(r() * 26);
      var dur = (6 + r() * 8).toFixed(1), dl = (-r() * 6).toFixed(1), kind = r();
      var shape = kind < 0.45 ? '<circle r="' + s / 2 + '"/>' :
                  kind < 0.8 ? '<rect x="' + -s / 2 + '" y="' + -s / 2 + '" width="' + s + '" height="' + s + '" rx="' + s / 5 + '" transform="rotate(' + Math.round(r() * 60) + ')"/>' :
                               '<path d="M0 ' + -s / 2 + 'L' + s / 2 + ' ' + s / 2 + 'L' + -s / 2 + ' ' + s / 2 + 'z"/>';
      shapes += '<g transform="translate(' + x + ' ' + y + ')" fill="none" stroke="' + c1 + '" stroke-opacity="' + (0.18 + r() * 0.3).toFixed(2) + '" stroke-width="1.4">' +
        '<animateTransform attributeName="transform" type="translate" additive="sum" values="0 0;0 -14;0 0" dur="' + dur + 's" begin="' + dl + 's" repeatCount="indefinite"/>' + shape + '</g>';
    }
    var ang = Math.round(r() * 60) + 110;
    return '<svg viewBox="0 0 400 230" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" focusable="false">' +
      '<defs>' +
      '<linearGradient id="' + id + 'b" gradientTransform="rotate(' + ang + ' .5 .5)"><stop offset="0" stop-color="#0b1a2e"/><stop offset="1" stop-color="#050a14"/></linearGradient>' +
      '<radialGradient id="' + id + 'g" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="' + c1 + '" stop-opacity=".55"/><stop offset="1" stop-color="' + c2 + '" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="' + id + 'i" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient>' +
      '</defs>' +
      '<rect width="400" height="230" fill="url(#' + id + 'b)"/>' +
      '<circle cx="' + Math.round(120 + r() * 160) + '" cy="' + Math.round(70 + r() * 90) + '" r="150" fill="url(#' + id + 'g)"><animate attributeName="r" values="140;170;140" dur="9s" repeatCount="indefinite"/></circle>' +
      shapes +
      '<g transform="translate(168 83) scale(1.05)" fill="none" stroke="url(#' + id + 'i)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' + icon + '</g>' +
      '</svg>';
  }

  function run() {
    var cards = document.querySelectorAll('.course-card');
    cards.forEach(function (card, i) {
      if (card.querySelector('.course-art')) return;
      var t = card.querySelector('h3'), c = card.querySelector('.course-category');
      var title = t ? t.textContent.trim() : 'Course', cat = c ? c.textContent.trim() : '';
      var art = document.createElement('div');
      art.className = 'course-art';
      art.setAttribute('role', 'img');
      art.setAttribute('aria-label', title + ' course');
      art.innerHTML = build(title, cat, i);
      var ph = photoFor(card, title + ' ' + cat);
      if (ph) {
        var img = new Image();
        img.className = 'course-photo';
        img.alt = title + ' course';
        img.loading = 'lazy';
        img.decoding = 'async';
        img.style.objectPosition = ph.pos || 'center';
        var srcs = Array.isArray(ph.src) ? ph.src : [ph.src], si = 0;
        img.addEventListener('load', function () { img.classList.add('ready'); });
        img.addEventListener('error', function () {
          si++;
          if (si < srcs.length) { img.src = srcs[si]; } else { img.remove(); }
        });
        img.src = srcs[0];
        art.appendChild(img);
      }
      var wrap = card.querySelector('.course-image');
      var old = card.querySelector(':scope > img, .course-image img');
      if (old) old.remove();
      if (wrap) wrap.appendChild(art);
      else card.insertBefore(art, card.firstChild);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
