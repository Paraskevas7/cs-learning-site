

(function () {
  // Block copy, cut, drag and text selection (a deterrent, not real protection).
  ['copy','cut','dragstart'].forEach(function (ev) { document.addEventListener(ev, function (e) { e.preventDefault(); }); });
  document.addEventListener('selectstart', function (e) { e.preventDefault(); });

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


