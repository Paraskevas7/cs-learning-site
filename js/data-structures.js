
var QZ={};
(function(){var a=[{"q": "You push 1, 2, 3 onto a stack, then pop twice. What is left?", "c": ["[1]", "[1, 2]", "[3]"], "a": 0, "e": "Pop removes 3, then 2. Only 1 remains."}, {"q": "You join a queue with 4, 9 and 1, then dequeue once. Who is at the front now?", "c": ["4", "9", "1"], "a": 1, "e": "Dequeue removes the front, which is 4. The new front is 9."}, {"q": "A hash table has 5 buckets, and the key 7 is hashed as 7 mod 5. Which bucket is used?", "c": ["1", "2", "3"], "a": 1, "e": "7 mod 5 = 2, so the key goes into bucket 2."}];a.title="Quiz: data structures";QZ["ds"]=a;})();
window.QUIZZES=QZ;

window.THEORY = {"stack":{"title":"Stack","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">Stacks are everywhere in computing: the undo button in an editor, the browser back button, and the memory that stores function calls in a program.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">A stack stores items in last-in, first-out order. You can only add to the top (push) and remove from the top (pop).</p><ol><li>Push adds a new item on the top.</li><li>Pop removes the item on the top and returns it.</li><li>Peek looks at the top item without removing it.</li><li>Undo, the back button and function calls all use a stack.</li></ol><p class=\"ex\"><b>Example:</b> Push 1, push 2, pop: you get 2, and 1 is still on the stack.</p>"},"queue":{"title":"Queue","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">Queues are used in printers, in web servers that handle requests in order, and in operating systems that share the processor fairly between tasks.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">A queue stores items in first-in, first-out order. New items join at the back (enqueue), and items leave from the front (dequeue).</p><ol><li>Enqueue adds an item at the back.</li><li>Dequeue removes the item at the front.</li><li>The first item to join is always the first to leave.</li><li>Print queues, ticket lines and job lists all use this order.</li></ol><p class=\"ex\"><b>Example:</b> Enqueue 4, enqueue 9, enqueue 1, dequeue: you get 4, and the front is now 9.</p>"},"ll":{"title":"Linked list","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">Linked lists are used in memory management, in music and video playlists, and as the building block for many other structures, such as stacks and queues.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">A linked list is a chain of nodes. Each node stores a value and a pointer to the next node, so there is no fixed size.</p><ol><li>To insert at the front, make a new node that points to the old head, then make it the new head.</li><li>To insert at the end, walk to the last node and point it at the new node.</li><li>To find a value, start at the head and follow the pointers one by one.</li><li>Removing a node means pointing the node before it at the node after it.</li></ol><p class=\"ex\"><b>Example:</b> Inserting in the middle is fast once you are at the right node, but finding that node takes time.</p>"},"hash":{"title":"Hash table","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">Hash tables are behind dictionaries in Python, objects in JavaScript and many database indexes. They make lookups very fast, on average, even for huge amounts of data.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">A hash table stores key and value pairs in buckets. A hash function turns each key into a bucket number, so finding a key is fast.</p><ol><li>Hash the key to get a number, then take that number modulo the number of buckets.</li><li>Store the key and value in that bucket.</li><li>If two keys land in the same bucket, that is a collision. Store both in a list in the bucket.</li><li>To look up a key, hash it again and search only that bucket.</li></ol><p class=\"ex\"><b>Example:</b> With 5 buckets, the key 7 goes to bucket 7 mod 5 = 2.</p>"},"heap":{"title":"Heap and priority queue","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">Heaps power priority queues, such as the scheduler of an operating system, the task queue of a server, and the algorithm that finds the smallest or largest values quickly.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">A heap is a tree stored in an array, where each parent is bigger than its children (a max heap). The biggest value is always at the top.</p><ol><li>Insert: add the value at the end, then swap it upward while it is bigger than its parent.</li><li>Remove the top: move the last value to the top, then swap it downward with its bigger child until it fits.</li><li>Looking at the top takes constant time.</li><li>Both insert and remove take about log n steps.</li></ol><p class=\"ex\"><b>Example:</b> Inserting 10 into the heap [9, 7, 8, 3, 5] moves 10 up past 8 and then past 9, so it becomes the top.</p>"},"bst":{"title":"Binary search tree","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">Binary search trees are the basis of many database indexes and of sorted sets in programming libraries. Balanced versions keep searching fast even as data grows.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">A binary search tree keeps numbers in order. Every value in a node's left subtree is smaller, and every value in its right subtree is bigger.</p><ol><li>To search, start at the root. If the target is smaller, go left. If it is bigger, go right.</li><li>To insert, search until you reach an empty spot, and put the new value there.</li><li>Walking the tree left, root, right gives the values in sorted order.</li><li>When the tree is balanced, each step halves the search.</li></ol><p class=\"ex\"><b>Example:</b> Inserting 8, 3, 10, 1 and 6 makes 8 the root, with 3 on the left and 10 on the right.</p>"},"trie":{"title":"Trie","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">Tries are used for autocomplete and spell checking on phones, and in search engines that need to find all words starting with the same letters.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">A trie stores words letter by letter, in a tree where each path from the root spells out a prefix. Words that start the same share their first nodes.</p><ol><li>Start at the root. For each letter of the word, follow the child for that letter, or create it.</li><li>Mark the last node as the end of a word.</li><li>To check a prefix, follow its letters. If you reach the end, some words start with it.</li><li>Autocomplete lists every word below the node the prefix reaches.</li></ol><p class=\"ex\"><b>Example:</b> Storing cat, car and dog shares the c and a nodes between cat and car.</p>"},"uf":{"title":"Union-find","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">Union-find is used to track connected groups, such as friends in a network, pixels in an image, and the connections needed in Kruskal's algorithm.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">Union-find keeps track of groups of items. Union joins two groups, and find tells you which group an item belongs to.</p><ol><li>Give every item its own group at the start.</li><li>Find: follow the parent pointers until you reach the group's root.</li><li>Union: find the roots of both items, and point one root at the other.</li><li>Two items are in the same group if their roots are the same.</li></ol><p class=\"ex\"><b>Example:</b> Kruskal's algorithm uses union-find so that it never adds an edge that would create a cycle.</p>"}};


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


  // Pop-ups use the browser's own dialog, so they open on the screen in view on phones and computers.
  var guideOv = document.createElement('dialog');
  guideOv.className = 'guide-overlay';
  guideOv.innerHTML = '<div class="guide-box"><button class="guide-x" type="button" aria-label="Close">✕</button><div class="guide-body"></div><div class="guide-foot"><button class="btn" type="button" data-close-theory>Close</button></div></div>';
  document.body.appendChild(guideOv);
  function showGuide() { if (guideOv.showModal) guideOv.showModal(); else guideOv.setAttribute('open', ''); guideOv.scrollTop = 0; var gb = guideOv.querySelector('.guide-body'); if (gb) gb.scrollTop = 0; }
  function closeGuide() { if (guideOv.close) guideOv.close(); else guideOv.removeAttribute('open'); }
  function openGuide(id) {
    var g = (window.GUIDES || {})[id]; if (!g) return;
    var h = '<h2>' + g.title + '</h2><p class="sub">Language: ' + g.lang + ' · Time: ' + g.time + '</p><p>' + g.idea + '</p>';
    h += '<h3>What you need</h3><ul>' + g.needs.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
    h += '<h3>How to build it</h3><ol>' + g.steps.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>';
    h += '<h3>Finish it</h3><p>' + g.finish + '</p>';
        guideOv.querySelector('.guide-body').innerHTML = h;
    showGuide();
  }
  document.querySelectorAll('[data-proj]').forEach(function (el) { el.addEventListener('click', function () { openGuide(el.getAttribute('data-proj')); }); });
  document.querySelectorAll('[data-theory]').forEach(function (el) {
    el.addEventListener('click', function () {
      var t = (window.THEORY || {})[el.getAttribute('data-theory')]; if (!t) return;
      guideOv.querySelector('.guide-body').innerHTML = '<h2>' + t.title + '</h2>' + t.html + '';
      showGuide();
    });
  });
  guideOv.addEventListener('click', function (e) {
    if (e.target === guideOv || e.target.closest('.guide-x') || e.target.closest('[data-close-theory]')) closeGuide();
  });

  // Popup used by quizzes
  var overlay = document.createElement('div');
  overlay.className = 'popup-overlay';
  overlay.innerHTML = '<div class="popup" role="dialog" aria-modal="true"><h3 class="popup-title"></h3><p class="popup-text"></p><button class="btn popup-close">Continue</button></div>';
  document.body.appendChild(overlay);
  var popupAfter = null;
  function showPopup(ok, text, after) {
    popupAfter = after || null;
    var t = overlay.querySelector('.popup-title'); t.textContent = ok ? 'Correct!' : 'Not quite'; t.style.color = ok ? 'var(--teal)' : 'var(--coral)';
    overlay.querySelector('.popup-text').textContent = text;
    overlay.classList.add('show');
    (ok ? sfx.done : sfx.swap)();
  }
  function hidePopup() { overlay.classList.remove('show'); var cb = popupAfter; popupAfter = null; if (cb) cb(); }
  overlay.addEventListener('click', function (e) { if (e.target === overlay || e.target.closest('.popup-close')) hidePopup(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hidePopup(); });

  // Quizzes: 3 questions each, previous/next, score as a percentage, reset
  var QUIZZES = window.QUIZZES || {};
  document.querySelectorAll('[data-quiz]').forEach(function (box) {
    var set = QUIZZES[box.getAttribute('data-quiz')];
    if (!set) return;
    var i = 0, answers = set.map(function () { return null; });
    function render() {
      var q = set[i], ans = answers[i];
      var html = '<h3>' + set.title + '</h3><div class="qprog">Question ' + (i + 1) + ' of ' + set.length + '</div>';
      html += '<p class="q">' + q.q + '</p><div class="choices">';
      q.c.forEach(function (c, k) {
        var cls = 'choice';
        if (ans !== null) { if (k === q.a) cls += ' right'; else if (k === ans && ans !== q.a) cls += ' wrong'; }
        html += '<button class="' + cls + '" data-k="' + k + '"' + (ans !== null ? ' disabled' : '') + '>' + c + '</button>';
      });
      html += '</div><div class="qnav">';
      html += '<button class="btn back" data-prev' + (i === 0 ? ' disabled' : '') + '><span class="arrow">←</span> Back</button>';
      var answered = answers.filter(function (a) { return a !== null; }).length;
      var correct = answers.filter(function (a, idx) { return a !== null && a === set[idx].a; }).length;
      html += '<span class="score">Score: ' + (answered ? (Math.round(correct / answered * 1000) / 10).toFixed(1).replace('.', ',') : '0') + '%</span>';
      html += '<button class="btn next" data-next' + (i === set.length - 1 ? ' disabled' : '') + '>Next <span class="arrow">→</span></button></div>';
      html += '<div style="margin-top:12px"><button class="btn reset" data-reset>Reset quiz</button></div>';
      if (answers.every(function (a) { return a !== null; })) {
        var pct = (Math.round(correct / set.length * 1000) / 10).toFixed(1).replace('.', ',');
        html += '<p class="note" style="margin-top:14px">Finished: ' + correct + ' out of ' + set.length + ' right, <b>' + pct + '%</b>.</p>';
      }
      box.innerHTML = html;
      box.querySelectorAll('.choice').forEach(function (b) {
        b.addEventListener('click', function () {
          var k = +b.getAttribute('data-k');
          answers[i] = k;
          var ok = k === q.a;
          render();
          showPopup(ok, q.e, function () { if (i < set.length - 1) { i++; render(); } });
        });
      });
      var pv = box.querySelector('[data-prev]'); if (pv) pv.addEventListener('click', function () { if (i > 0) { i--; render(); } });
      var nx = box.querySelector('[data-next]'); if (nx) nx.addEventListener('click', function () { if (i < set.length - 1) { i++; render(); } });
      var rs = box.querySelector('[data-reset]'); if (rs) rs.addEventListener('click', function () { answers = set.map(function () { return null; }); i = 0; render(); });
    }
    render();
  });

  // Stack and queue visualizers
  document.querySelectorAll('[data-stack]').forEach(function (root) {
    var host = root.querySelector('.row'), status = root.querySelector('.status'), items = [], nextVal = 1;
    function draw() {
      host.innerHTML = '';
      items.forEach(function (v, idx) { var b = document.createElement('div'); b.className = 'box'; b.style.background = 'hsl(' + (v * 47 % 360) + ',90%,65%)'; b.textContent = v; host.appendChild(b); });
      if (!items.length) host.innerHTML = '<span class="meta">Empty</span>';
    }
    var mode = root.getAttribute('data-stack');
    var addLabel = mode === 'queue' ? 'Enqueue (join back)' : 'Push (add top)';
    var remLabel = mode === 'queue' ? 'Dequeue (leave front)' : 'Pop (remove top)';
    root.querySelector('[data-push]').textContent = addLabel;
    root.querySelector('[data-pop]').textContent = remLabel;
    root.querySelector('[data-push]').addEventListener('click', function () { items.push(nextVal++); draw(); status.textContent = mode === 'queue' ? 'Joined at the back.' : 'Pushed to the top.'; sfx.pop(); });
    root.querySelector('[data-pop]').addEventListener('click', function () {
      if (!items.length) { status.textContent = 'Nothing to remove.'; return; }
      var v = mode === 'queue' ? items.shift() : items.pop();
      draw(); status.textContent = (mode === 'queue' ? 'Left from the front: ' : 'Popped from the top: ') + v; sfx.swap();
    });
    root.querySelector('[data-reset]').addEventListener('click', function () { items = []; nextVal = 1; draw(); status.textContent = mode === 'queue' ? 'Cleared. First in, first out.' : 'Cleared. Last in, first out.'; });
    draw(); status.textContent = mode === 'queue' ? 'First in, first out.' : 'Last in, first out.';
  });
})();


