// Shared by every page: copy protection (examples only) and middle-button autoscroll.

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

