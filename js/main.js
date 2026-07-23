/* ══════════════════════════════════════════════════════════════
   FT RENTAS LIAN — Renta de Andamios y Herramientas
   Interactions: preloader, reveals, typewriter, counters,
   particles, parallax, marquee, mobile menu, WhatsApp form
   ══════════════════════════════════════════════════════════════ */
(function(){
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isMobile = window.matchMedia('(max-width: 900px)').matches;
  var WHATSAPP_NUMBER = '526861420936';

  /* ────────────────────────────────────────────────
     PRELOADER
     Minimum on-screen time so it never feels instant,
     then a dramatic two-panel curtain wipe reveal.
  ──────────────────────────────────────────────── */
  function initLoader(){
    var loader = document.getElementById('loader');
    if(!loader) return;
    document.body.classList.add('loading');

    var fill = loader.querySelector('.loader-bar-fill');
    var pct = 0;
    var progressTimer = setInterval(function(){
      pct += Math.random() * 14;
      if(pct > 92) pct = 92;
      if(fill) fill.style.width = pct + '%';
    }, 160);

    var MIN_MS = 2400;
    var start = Date.now();
    var finished = false;

    function finish(){
      if(finished) return;
      finished = true;
      var elapsed = Date.now() - start;
      var wait = Math.max(0, MIN_MS - elapsed);
      setTimeout(function(){
        clearInterval(progressTimer);
        if(fill) fill.style.width = '100%';
        setTimeout(function(){
          loader.classList.add('leaving');
          document.body.classList.remove('loading');
          document.body.classList.add('loaded');
          startHeroSequence();
          setTimeout(function(){
            loader.setAttribute('aria-hidden','true');
            loader.style.display = 'none';
          }, 1200);
        }, 260);
      }, wait);
    }

    if(document.readyState === 'complete'){ finish(); }
    else{ window.addEventListener('load', finish); }
    // Safety net so the loader can never hang forever
    setTimeout(finish, 5500);
  }

  /* ────────────────────────────────────────────────
     HERO — typewriter accent + cursor
  ──────────────────────────────────────────────── */
  var heroSequenceStarted = false;
  function startHeroSequence(){
    if(heroSequenceStarted) return;
    heroSequenceStarted = true;
    var el = document.querySelector('[data-typewriter]');
    if(!el || reduceMotion) return;
    var full = el.getAttribute('data-typewriter');
    el.textContent = '';
    var cursor = document.createElement('span');
    cursor.className = 'typed-cursor';
    cursor.innerHTML = '&nbsp;';
    el.parentNode.insertBefore(cursor, el.nextSibling);

    var i = 0;
    setTimeout(function type(){
      if(i <= full.length){
        el.textContent = full.slice(0, i);
        i++;
        setTimeout(type, 46 + Math.random() * 40);
      }
    }, 950);
  }

  /* ────────────────────────────────────────────────
     NAVBAR — scrolled state + mobile menu
  ──────────────────────────────────────────────── */
  function initNavbar(){
    var nav = document.getElementById('navbar');
    var burger = document.getElementById('hamburger');
    var mobMenu = document.getElementById('mob-menu');
    var backdrop = document.querySelector('.mob-backdrop');

    function onScroll(){
      if(!nav) return;
      if(window.scrollY > 40) nav.classList.add('scrolled');
      else nav.classList.remove('scrolled');
    }
    window.addEventListener('scroll', onScroll, { passive:true });
    onScroll();

    function toggleMenu(open){
      var willOpen = open !== undefined ? open : !mobMenu.classList.contains('active');
      mobMenu.classList.toggle('active', willOpen);
      if(backdrop) backdrop.classList.toggle('active', willOpen);
      burger.classList.toggle('active', willOpen);
      burger.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      document.documentElement.classList.toggle('lock', willOpen);
    }

    if(burger && mobMenu){
      burger.addEventListener('click', function(){ toggleMenu(); });
      if(backdrop) backdrop.addEventListener('click', function(){ toggleMenu(false); });
      mobMenu.querySelectorAll('a').forEach(function(a){
        a.addEventListener('click', function(){ toggleMenu(false); });
      });
    }
  }

  /* ────────────────────────────────────────────────
     SCROLL REVEAL
  ──────────────────────────────────────────────── */
  function initReveal(){
    var items = document.querySelectorAll('.reveal');
    if(!items.length) return;
    if(reduceMotion){
      items.forEach(function(el){ el.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
    items.forEach(function(el){ io.observe(el); });
  }

  /* ────────────────────────────────────────────────
     COUNTERS
  ──────────────────────────────────────────────── */
  function initCounters(){
    var nums = document.querySelectorAll('.stat-num[data-count]');
    if(!nums.length) return;
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(!entry.isIntersecting) return;
        var el = entry.target;
        io.unobserve(el);
        var target = parseFloat(el.getAttribute('data-count'));
        var prefix = el.getAttribute('data-prefix') || '';
        var suffix = el.getAttribute('data-suffix') || '';
        var dur = 1900;
        var t0 = null;
        function step(ts){
          if(!t0) t0 = ts;
          var p = Math.min(1, (ts - t0) / dur);
          var eased = 1 - Math.pow(1 - p, 3);
          var val = Math.round(target * eased);
          el.textContent = prefix + val + suffix;
          if(p < 1) requestAnimationFrame(step);
          else el.textContent = prefix + target + suffix;
        }
        if(reduceMotion){ el.textContent = prefix + target + suffix; }
        else requestAnimationFrame(step);
      });
    }, { threshold: 0.5 });
    nums.forEach(function(el){ io.observe(el); });
  }

  /* ────────────────────────────────────────────────
     MARQUEE — populate + duplicate for seamless loop
  ──────────────────────────────────────────────── */
  function initMarquee(){
    var track = document.getElementById('marquee');
    if(!track) return;
    var items = [
      'Andamios', 'Andadores', 'Elevadores', 'Generadores',
      'Martillos Demoledores', 'Escaleras', 'Puntales',
      'Trabajos de Construcción', 'Zanjadoras', 'Ratones',
      'Vibradores para Concreto', 'Revolvedoras', 'Bailarinas', 'Renta por Obra'
    ];
    var html = items.map(function(t){ return '<span><i class="fa-solid fa-circle"></i>' + t + '</span>'; }).join('');
    track.innerHTML = html + html;
  }

  /* ────────────────────────────────────────────────
     PARALLAX — subtle translate on fixed-feel bg layers
  ──────────────────────────────────────────────── */
  function initParallax(){
    if(reduceMotion) return;
    var layers = document.querySelectorAll('.hero-bg, .bg-parallax');
    if(!layers.length) return;
    var ticking = false;
    function update(){
      var y = window.scrollY;
      layers.forEach(function(el){
        var speed = parseFloat(el.getAttribute('data-speed') || '0.12');
        el.style.transform = 'translateY(' + (y * speed) + 'px) scale(1.08)';
      });
      ticking = false;
    }
    window.addEventListener('scroll', function(){
      if(!ticking){ requestAnimationFrame(update); ticking = true; }
    }, { passive:true });
    update();
  }

  /* ────────────────────────────────────────────────
     PARTICLES — lightweight canvas dust/orbs
  ──────────────────────────────────────────────── */
  function initParticleCanvas(canvas, opts){
    if(!canvas || reduceMotion) return;
    var ctx = canvas.getContext('2d');
    var particles = [];
    var count = opts && opts.count || (isMobile ? 22 : 46);
    var color = opts && opts.color || '122,31,43';
    var running = true;
    var w, h, dpr;

    function resize(){
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr,0,0,dpr,0,0);
    }

    function make(){
      particles = [];
      for(var i=0;i<count;i++){
        particles.push({
          x: Math.random()*w,
          y: Math.random()*h,
          r: Math.random()*2 + 0.6,
          vx: (Math.random()-0.5)*0.18,
          vy: -Math.random()*0.28 - 0.05,
          a: Math.random()*0.5 + 0.15
        });
      }
    }

    function tick(){
      if(!running) return;
      ctx.clearRect(0,0,w,h);
      particles.forEach(function(p){
        p.x += p.vx; p.y += p.vy;
        if(p.y < -10){ p.y = h + 10; p.x = Math.random()*w; }
        if(p.x < -10) p.x = w+10;
        if(p.x > w+10) p.x = -10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
        ctx.fillStyle = 'rgba(' + color + ',' + p.a + ')';
        ctx.fill();
      });
      requestAnimationFrame(tick);
    }

    resize(); make(); tick();
    window.addEventListener('resize', function(){ resize(); make(); });

    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        running = entry.isIntersecting;
        if(running) requestAnimationFrame(tick);
      });
    }, { threshold: 0 });
    io.observe(canvas);
  }

  function initAllParticles(){
    document.querySelectorAll('canvas[data-particles]').forEach(function(c){
      initParticleCanvas(c, {
        count: c.getAttribute('data-count') ? parseInt(c.getAttribute('data-count'),10) : undefined,
        color: c.getAttribute('data-color') || undefined
      });
    });
  }

  /* ────────────────────────────────────────────────
     CONTACT FORM → WhatsApp redirect
  ──────────────────────────────────────────────── */
  function initForm(){
    var form = document.getElementById('wa-form');
    if(!form) return;
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var name = document.getElementById('f-name').value.trim();
      var interest = document.getElementById('f-interest').value;
      var msg = document.getElementById('f-msg').value.trim();

      if(!name || !msg){
        form.reportValidity ? form.reportValidity() : alert('Por favor completa tu nombre y el detalle de tu proyecto.');
        return;
      }

      var lines = [
        'Hola, mi nombre es ' + name + '.',
        'Estoy interesado en: ' + interest + '.',
        'Detalle: ' + msg
      ];
      var text = encodeURIComponent(lines.join('\n'));
      var url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + text;
      window.open(url, '_blank', 'noopener');
    });
  }

  /* ────────────────────────────────────────────────
     MISC — footer year, active nav link
  ──────────────────────────────────────────────── */
  function initMisc(){
    var y = document.getElementById('year');
    if(y) y.textContent = new Date().getFullYear();

    var sections = document.querySelectorAll('main section[id]');
    var links = document.querySelectorAll('.nav-links a[href^="#"]');
    if(sections.length && links.length){
      var io = new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
          if(entry.isIntersecting){
            var id = entry.target.getAttribute('id');
            links.forEach(function(l){
              l.classList.toggle('active-link', l.getAttribute('href') === '#' + id);
            });
          }
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      sections.forEach(function(s){ io.observe(s); });
    }
  }

  /* ────────────────────────────────────────────────
     INIT
  ──────────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', function(){
    initLoader();
    initNavbar();
    initReveal();
    initCounters();
    initMarquee();
    initParallax();
    initAllParticles();
    initForm();
    initMisc();
  });
})();
