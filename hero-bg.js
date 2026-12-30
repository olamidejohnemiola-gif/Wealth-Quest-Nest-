/* WQN animated showreel background — replaces the old hero video.
   A cinematic slideshow built from your own images (logo, services, people, reviews)
   with slow zoom/pan, cross-fades, rotating review captions and gold sparkle on top.
   Pure HTML/CSS/JS: no video file. To change it, edit the SCENES lists below. */
(function () {
  var SCENES = {
    home: [
      { img: 'image3.jpg',      pos: 'center 40%', label: 'Wealth Quest Nest', sub: 'Designing Ideas. Building Impact. Creating Wealth.' },
      { img: 'welcome.jpg',     label: 'Our Services', sub: 'Branding · Design · Printing · Web Development · Digital Solutions' },
      { img: 'branding.jpg',    review: 'Wealth Quest Nest transformed our local business into a stronger, more trusted brand.', who: 'WQN Client' },
      { img: 'image2.jpg',      pos: 'center 35%', label: 'WQN Tech & AI Academy', sub: 'Learn. Build. Innovate. Lead the future.' },
      { img: 'web.jpg',         review: 'Fast, professional, and very creative. The delivery was clean.', who: 'Dr. Jude' },
      { img: 'success1.jpg',    pos: 'center 25%', review: 'Before Wealth Quest Nest, I struggled to understand online skills. Now I confidently design for clients and grow online.', who: 'Deborah A.' },
      { img: 'image10.jpg',     pos: 'center 55%', label: 'Websites That Work Everywhere', sub: 'Modern, fast and mobile-friendly' },
      { img: 'image9.jpg',      label: 'Printing & Outdoor Branding', sub: 'Flyers, banners, billboards and more' },
      { img: 'services-bg.jpg', review: 'The AI Lab created a brand video that helped us reach more people.', who: 'Sarah O.' }
    ],
    academy: [
      { img: 'image2.jpg',   pos: 'center 35%' },
      { img: 'success1.jpg', pos: 'center 25%' },
      { img: 'course.jpg' },
      { img: 'web.jpg' }
    ]
  };
  var HOLD = 6200, FADE = 1300;

  var boxes = document.querySelectorAll('[data-reel]');
  if (!boxes.length) boxes = document.querySelectorAll('.hero-video-bg');
  Array.prototype.forEach.call(boxes, init);

  function init(box) {
    var key = box.getAttribute('data-reel') || 'home';
    var list = SCENES[key] || SCENES.home;
    var showCaption = key === 'home';
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var saveData = navigator.connection && navigator.connection.saveData;
    if (saveData) list = list.slice(0, 3);

    var wrap = document.createElement('div'); wrap.className = 'reel-scenes';
    box.appendChild(wrap);
    var chip = null, chipInner = null;
    if (showCaption) {
      chip = document.createElement('div'); chip.className = 'reel-chip';
      chipInner = document.createElement('div'); chipInner.className = 'reel-chip-inner';
      chip.appendChild(chipInner); box.appendChild(chip);
    }

    var scenes = [], idx = -1, timer = 0, running = false, started = false;
    var pans = [['0%','0%','-2%','-1.5%'], ['0%','0%','2%','-1%'], ['0%','0%','-1.5%','1.5%'], ['0%','0%','1.5%','1.2%']];

    function load(i) {
      return new Promise(function (res) {
        var s = scenes[i]; if (s.loaded) return res(true);
        var im = new Image();
        im.onload = function () { s.el.style.backgroundImage = 'url("' + list[i].img + '")'; s.loaded = true; res(true); };
        im.onerror = function () { s.failed = true; res(false); };
        im.src = list[i].img;
      });
    }
    list.forEach(function (d, i) {
      var el = document.createElement('div'); el.className = 'reel-scene';
      el.style.backgroundPosition = d.pos || 'center';
      var p = pans[i % pans.length];
      el.style.setProperty('--fx', p[0]); el.style.setProperty('--fy', p[1]);
      el.style.setProperty('--tx', p[2]); el.style.setProperty('--ty', p[3]);
      el.style.setProperty('--kb', (HOLD + FADE + 800) + 'ms');
      wrap.appendChild(el); scenes.push({ el: el, loaded: false, failed: false });
    });

    function caption(d) {
      if (!chipInner) return;
      chip.classList.remove('show');
      setTimeout(function () {
        chipInner.textContent = '';
        if (d.review) {
          var st = document.createElement('span'); st.className = 'reel-stars'; st.textContent = '★★★★★';
          var q = document.createElement('span'); q.className = 'reel-quote'; q.textContent = '“' + d.review + '”';
          var w = document.createElement('span'); w.className = 'reel-who'; w.textContent = '— ' + d.who;
          chipInner.appendChild(st); chipInner.appendChild(q); chipInner.appendChild(w);
        } else {
          var l = document.createElement('span'); l.className = 'reel-label'; l.textContent = d.label;
          var s = document.createElement('span'); s.className = 'reel-sub'; s.textContent = d.sub || '';
          chipInner.appendChild(l); chipInner.appendChild(s);
        }
        chip.classList.add('show');
      }, 380);
    }

    function show(i) {
      var prev = idx; idx = i;
      var s = scenes[i];
      s.el.classList.remove('kb'); void s.el.offsetWidth;
      if (!reduce) s.el.classList.add('kb');
      s.el.classList.add('on');
      if (prev > -1 && prev !== i) {
        var pe = scenes[prev].el;
        setTimeout(function () { if (idx !== prev) { pe.classList.remove('on'); pe.classList.remove('kb'); } }, FADE + 100);
      }
      caption(list[i]);
      var nx = (i + 1) % list.length; load(nx);
    }

    function next() {
      if (!running) return;
      var n = idx, tries = 0;
      do { n = (n + 1) % list.length; tries++; } while (scenes[n].failed && tries <= list.length);
      load(n).then(function (ok) {
        if (!running) return;
        if (ok) show(n);
        timer = setTimeout(next, HOLD);
      });
    }

    function start() {
      if (running) return; running = true;
      if (!started) {
        started = true;
        load(0).then(function (ok) {
          if (ok) show(0);
          if (!reduce) timer = setTimeout(next, HOLD); else running = false;
        });
      } else if (!reduce) { timer = setTimeout(next, HOLD); }
    }
    function stop() { running = false; clearTimeout(timer); }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { e[0].isIntersecting ? start() : stop(); }, { threshold: 0.01 }).observe(box);
    } else { start(); }
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });

    sparkle(box, reduce);
  }

  /* gold sparkle dust drifting over the pictures */
  function sparkle(box, reduce) {
    var canvas = document.createElement('canvas'); canvas.setAttribute('aria-hidden', 'true');
    box.appendChild(canvas);
    var ctx = canvas.getContext('2d'); if (!ctx) return;
    var W = 0, H = 0, dots = [], raf = 0, on = false, last = 0;
    function size() {
      var r = box.getBoundingClientRect(); W = Math.max(1, r.width | 0); H = Math.max(1, r.height | 0);
      var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.max(18, Math.min(55, Math.round(W * H / 22000))); dots = [];
      for (var i = 0; i < n; i++) dots.push({ x: Math.random() * W, y: Math.random() * H, r: 0.6 + Math.random() * 1.8, vy: -(0.08 + Math.random() * 0.25), vx: (Math.random() - 0.5) * 0.12, t: Math.random() * 6.28, s: 0.01 + Math.random() * 0.03 });
      paint();
    }
    function paint() {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < dots.length; i++) {
        var d = dots[i]; var a = 0.25 + 0.55 * Math.abs(Math.sin(d.t));
        ctx.fillStyle = 'rgba(255,215,0,' + a.toFixed(2) + ')'; ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.2832); ctx.fill();
        ctx.fillStyle = 'rgba(255,215,0,' + (a * 0.14).toFixed(3) + ')'; ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 4.5, 0, 6.2832); ctx.fill();
      }
    }
    function tick(ts) {
      if (!on) return;
      if (ts - last > 33) {
        last = ts;
        for (var i = 0; i < dots.length; i++) { var d = dots[i]; d.x += d.vx; d.y += d.vy; d.t += d.s; if (d.y < -8) { d.y = H + 8; d.x = Math.random() * W; } }
        paint();
      }
      raf = requestAnimationFrame(tick);
    }
    function go() { if (on || reduce) return; on = true; raf = requestAnimationFrame(tick); }
    function halt() { on = false; cancelAnimationFrame(raf); }
    size(); window.addEventListener('resize', function () { clearTimeout(size._t); size._t = setTimeout(size, 150); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { e[0].isIntersecting ? go() : halt(); }, { threshold: 0.01 }).observe(box); else go();
    document.addEventListener('visibilitychange', function () { document.hidden ? halt() : go(); });
  }
})();
