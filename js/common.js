// Shared by every page: copy protection (examples only), the sound toggle and middle-button autoscroll.

// Middle-button autoscroll: press the scroll wheel once to start, move the mouse up or down to scroll,
// then press the wheel again (or press Escape) to stop. Works the same in every browser.
(function () {
  var anchorY = null, anchorX = 0, dy = 0, raf = 0, last = 0;
  var dot = document.getElementById('asAnchor');
  function step(t) {
    if (anchorY === null) return;
    var dt = last ? Math.min(50, t - last) : 16; last = t;
    if (dy) window.scrollBy(0, dy * 0.05 * (dt / 16));
    raf = requestAnimationFrame(step);
  }
  function stop() {
    anchorY = null; dy = 0; last = 0;
    cancelAnimationFrame(raf); raf = 0;
    dot.style.display = 'none'; document.body.classList.remove('as-on');
  }
  function start(x, y) {
    anchorX = x; anchorY = y; dy = 0; last = 0;
    dot.style.left = x + 'px'; dot.style.top = y + 'px'; dot.style.display = 'block';
    document.body.classList.add('as-on');
    raf = requestAnimationFrame(step);
  }
  document.addEventListener('mousedown', function (e) {
    if (anchorY !== null) { if (e.button === 1 || e.button === 0) { e.preventDefault(); stop(); } return; }
    if (e.button !== 1 || (e.target.closest && e.target.closest('a[href],input,select,textarea'))) return;
    e.preventDefault(); start(e.clientX, e.clientY);
  });
  document.addEventListener('mouseup', function (e) { if (e.button === 1 && anchorY !== null) e.preventDefault(); });
  document.addEventListener('auxclick', function (e) { if (e.button === 1 && anchorY !== null) e.preventDefault(); });
  document.addEventListener('mousemove', function (e) {
    if (anchorY === null) return;
    var d = e.clientY - anchorY, dead = 14;
    dy = Math.abs(d) < dead ? 0 : d - Math.sign(d) * dead;
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') stop(); });
  window.addEventListener('blur', stop);
})();

// Copy protection and the sound toggle. Every page uses these.
(function () {
  // Block copy, cut, drag and text selection (a deterrent, not real protection).
  // Copying is allowed only inside worked examples (.ex), where a Copy button is added.
  var allowCopy = false;
  function inEx(n) { var el = n && (n.nodeType === 3 ? n.parentNode : n); return !!(el && el.closest && el.closest('.ex')); }
  document.addEventListener('copy', function (e) {
    if (allowCopy) return;
    var sel = window.getSelection();
    if (inEx(sel && sel.anchorNode) || inEx(e.target)) return;
    e.preventDefault();
  });
  ['cut','dragstart'].forEach(function (ev) { document.addEventListener(ev, function (e) { if (ev === 'dragstart' && inEx(e.target)) return; e.preventDefault(); }); });
  document.addEventListener('selectstart', function (e) { if (inEx(e.target)) return; e.preventDefault(); });
  function copyText(text, btn) {
    function done(ok) { btn.textContent = ok ? 'Copied' : 'Copy failed'; setTimeout(function () { btn.textContent = 'Copy example'; }, 1600); }
    function fallback() {
      var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); allowCopy = true; var ok = false;
      try { ok = document.execCommand('copy'); } catch (err) {}
      allowCopy = false; ta.remove(); done(ok);
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
    else fallback();
  }
  function addExampleCopy(root) {
    (root || document).querySelectorAll('.ex:not([data-cp])').forEach(function (ex) {
      ex.setAttribute('data-cp', '1');
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'ex-copy'; b.textContent = 'Copy example'; b.setAttribute('aria-label', 'Copy this example');
      b.addEventListener('click', function () {
        var c = ex.cloneNode(true); c.querySelectorAll('.ex-copy').forEach(function (n) { n.remove(); });
        copyText(c.textContent.replace(/\s+/g, ' ').trim(), b);
      });
      ex.appendChild(b);
    });
  }
  addExampleCopy();
  new MutationObserver(function () { addExampleCopy(); }).observe(document.body, { childList: true, subtree: true });

  // Sound: short tones made with the Web Audio API, no files needed.
  var MKEY = 'cslearn-mute';
  var muted = false; try { muted = localStorage.getItem(MKEY) === '1'; } catch (e) {}
  var ctx = null;
  function tone(freq, dur, type) {
    if (muted) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type || 'sine'; o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
      o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + dur + 0.02);
    } catch (e) {}
  }
  window.__sfx = null;
  var sfx = { tick: function () { tone(520, 0.08, 'triangle'); }, swap: function () { tone(330, 0.12, 'square'); }, done: function () { tone(660, 0.1); setTimeout(function () { tone(880, 0.15); }, 110); }, pop: function () { tone(440, 0.09, 'triangle'); } };

  window.__sfx = sfx;
  // Mute button in the header
  var header = document.querySelector('header.site');
  var mb = document.createElement('button');
  mb.className = 'mute'; mb.setAttribute('aria-label', 'Sound on or off');
  function paintMute() { mb.textContent = muted ? 'Sound off' : 'Sound on'; }
  mb.addEventListener('click', function () { muted = !muted; try { localStorage.setItem(MKEY, muted ? '1' : '0'); } catch (e) {} paintMute(); if (!muted) sfx.pop(); });
  paintMute();
  if (header) header.appendChild(mb);
})();
