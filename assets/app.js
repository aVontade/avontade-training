(function () {
  var KEY = 'cyberdeck.proc.v1';
  var state = {};
  try { state = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { state = {}; }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  var body = document.body;
  var page = body.getAttribute('data-page') || 'hub';
  var boxes = Array.prototype.slice.call(document.querySelectorAll('input[data-id]'));

  function ring(el, pct) {
    if (!el) return;
    var r = 20, c = 2 * Math.PI * r;
    var bar = el.querySelector('.bar');
    var txt = el.querySelector('text');
    bar.setAttribute('stroke-dasharray', c.toFixed(1));
    bar.setAttribute('stroke-dashoffset', (c * (1 - pct / 100)).toFixed(1));
    if (txt) txt.textContent = pct + '%';
  }

  function paintPage() {
    var total = boxes.length;
    var done = boxes.filter(function (b) { return b.checked; }).length;
    var pct = total ? Math.round((done / total) * 100) : 0;
    ring(document.querySelector('.ring'), pct);

    var copy = document.querySelector('[data-progress-copy]');
    if (copy) {
      copy.innerHTML = done === total && total > 0
        ? '<strong>All ' + total + ' done.</strong> The gate below is open — read it before you move on.'
        : '<strong>' + done + ' of ' + total + '</strong> marked done. Nothing here has a deadline; the order does.';
    }

    var gate = document.querySelector('.gate[data-gate]');
    if (gate) {
      var open = total > 0 && done === total;
      gate.classList.toggle('open', open);
      var label = gate.querySelector('h3');
      var st = gate.querySelector('.state');
      if (label) label.textContent = open ? 'Gate open' : 'Gate closed';
      var isFinal = gate.hasAttribute('data-final');
      if (st) st.textContent = open
        ? (isFinal
            ? 'All lines are ticked. The lead reviews the artefact set and the principal countersigns below — a checklist without a signature is a wish.'
            : 'You can start the next step. Keep these pages — they are the audit trail of your own decision.')
        : (total - done) + (isFinal
            ? ' still open. The badge is signed on evidence, not on attendance.'
            : ' still open. Do not start the next step to feel productive.');
    }
  }

  function paintHub() {
    var specs = (body.getAttribute('data-totals') || '').split(',').filter(Boolean);
    var totalAll = 0, doneAll = 0;
    specs.forEach(function (spec) {
      var p = spec.split(':');
      var prefix = p[0], n = parseInt(p[1], 10) || 0;
      var d = 0;
      for (var i = 1; i <= n; i++) { if (state[prefix + '-' + i]) d++; }
      var el = document.querySelector('[data-count="' + prefix + '"]');
      if (el) el.textContent = d + ' / ' + n;
      var bar = document.querySelector('[data-bar="' + prefix + '"]');
      if (bar) bar.style.width = (n ? Math.round((d / n) * 100) : 0) + '%';
      totalAll += n; doneAll += d;
    });
    ring(document.querySelector('.ring'), totalAll ? Math.round((doneAll / totalAll) * 100) : 0);
    var copy = document.querySelector('[data-progress-copy]');
    if (copy) {
      copy.innerHTML = doneAll === 0
        ? 'Nothing started yet. Open step one and do the first line only.'
        : '<strong>' + doneAll + ' of ' + totalAll + '</strong> across the three steps.';
    }
  }

  boxes.forEach(function (b) {
    b.checked = !!state[b.getAttribute('data-id')];
    b.addEventListener('change', function () {
      state[b.getAttribute('data-id')] = b.checked;
      save();
      paintPage();
    });
  });

  if (page === 'hub') paintHub(); else paintPage();

  var reset = document.querySelector('[data-reset]');
  if (reset) {
    reset.addEventListener('click', function () {
      if (!confirm('Clear every tick on this page? The text stays.')) return;
      boxes.forEach(function (b) {
        b.checked = false;
        state[b.getAttribute('data-id')] = false;
      });
      save();
      paintPage();
    });
  }

  var print = document.querySelector('[data-print]');
  if (print) print.addEventListener('click', function () { window.print(); });
})();
