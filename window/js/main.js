// ---------- theme (soft light / rainy night) ----------
(function(){
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('theme'); } catch(e){}
  if (saved) root.setAttribute('data-theme', saved);

  function toggleTheme(){
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch(e){}
  }
  document.querySelectorAll('[data-theme-toggle]').forEach(function(el){
    el.addEventListener('click', function(e){ e.preventDefault(); toggleTheme(); });
    el.addEventListener('keydown', function(e){
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleTheme(); }
    });
  });

  // ---------- rain on the glass ----------
  var rain = document.getElementById('rain');
  if (rain){
    var ns = 'http://www.w3.org/2000/svg';
    for (var i = 0; i < 46; i++){
      var x = 150 + Math.random() * 300;
      var len = 10 + Math.random() * 16;
      var line = document.createElementNS(ns, 'line');
      line.setAttribute('x1', x); line.setAttribute('x2', x - 2);
      line.setAttribute('y1', 0); line.setAttribute('y2', len);
      line.setAttribute('class', 'drop');
      line.setAttribute('stroke', 'rgba(220,228,236,' + (0.25 + Math.random() * 0.4) + ')');
      line.setAttribute('stroke-width', Math.random() < 0.3 ? 1.4 : 0.8);
      line.setAttribute('stroke-linecap', 'round');
      line.style.animationDuration = (1.1 + Math.random() * 1.4) + 's';
      line.style.animationDelay = (-Math.random() * 3) + 's';
      rain.appendChild(line);
    }
    // a few slow drops resting on the glass
    for (var j = 0; j < 14; j++){
      var c = document.createElementNS(ns, 'circle');
      c.setAttribute('cx', 160 + Math.random() * 280);
      c.setAttribute('cy', 60 + Math.random() * 260);
      c.setAttribute('r', 1 + Math.random() * 1.8);
      c.setAttribute('fill', 'rgba(230,236,242,.45)');
      rain.appendChild(c);
    }
  }

  // ---------- nav shadow on scroll ----------
  var nav = document.querySelector('.nav');
  function onScroll(){ if (nav) nav.classList.toggle('scrolled', window.scrollY > 30); }
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();

  // ---------- gentle reveal ----------
  if ('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){ if (en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
    }, {threshold:.15});
    document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function(el){ el.classList.add('in'); });
  }

  // ---------- "behind every row" lights up one row at a time ----------
  var rows = document.querySelectorAll('.quote .rows i');
  if (rows.length){
    var k = 0;
    setInterval(function(){
      rows.forEach(function(r){ r.classList.remove('lit'); });
      rows[k % rows.length].classList.add('lit'); k++;
    }, 900);
  }

  // ---------- copy email ----------
  var copy = document.getElementById('copy-email');
  if (copy){
    copy.addEventListener('click', function(){
      var email = copy.getAttribute('data-email');
      function done(){ copy.textContent = 'Copied'; setTimeout(function(){ copy.textContent = 'Copy email'; }, 1800); }
      if (navigator.clipboard) navigator.clipboard.writeText(email).then(done, done); else done();
    });
  }

  // ---------- cursor: a soft light that becomes a tulip bud ----------
  var fine = window.matchMedia && window.matchMedia('(pointer:fine)').matches;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (fine && !reduce){
    root.classList.add('has-cursor');
    var cur = document.createElement('div');
    cur.id = 'cursor';
    cur.innerHTML = '<div class="dot"></div>' +
      '<svg class="bud" viewBox="0 0 26 34" aria-hidden="true">' +
      '<path d="M13 33 C13 26 13 22 13 18" stroke="#7F9473" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
      '<path d="M13 26 C9 24 7 21 7 18 C10 19 12 21 13 24" fill="#9AAE8C"/>' +
      '<path d="M13 19 C7 19 5 13 6 6 C8 8 10 9 11 10 C11.5 7 12 4 13 2 C14 4 14.5 7 15 10 C16 9 18 8 20 6 C21 13 19 19 13 19Z" fill="#FFFDF8" stroke="#D9B9B4" stroke-width="1"/>' +
      '<path d="M13 19 C11 15 11 9 13 3" stroke="#EBD6D2" stroke-width=".8" fill="none"/></svg>';
    document.body.appendChild(cur);
    var x = innerWidth/2, y = innerHeight/2, cx = x, cy = y;
    window.addEventListener('mousemove', function(e){ x = e.clientX; y = e.clientY; });
    (function loop(){
      cx += (x - cx) * 0.22; cy += (y - cy) * 0.22;
      cur.style.transform = 'translate(' + cx + 'px,' + cy + 'px)';
      requestAnimationFrame(loop);
    })();
    var sel = 'a, button, [role="button"], .obj';
    document.addEventListener('mouseover', function(e){ if (e.target.closest(sel)) cur.classList.add('on'); });
    document.addEventListener('mouseout', function(e){ if (e.target.closest(sel)) cur.classList.remove('on'); });
    document.addEventListener('mouseleave', function(){ cur.style.opacity = 0; });
    document.addEventListener('mouseenter', function(){ cur.style.opacity = 1; });
  }
})();
