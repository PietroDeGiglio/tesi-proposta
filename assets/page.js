// Solo presentazione: il testo resta tutto in index.md.
// Senza JavaScript la pagina si legge comunque, con l'indice in cima.
(function () {
  var doc = document.querySelector('.doc');

  // Titolo: la parte dopo i due punti diventa sottotitolo.
  var h1 = doc.querySelector('h1');
  var cut = h1 ? h1.textContent.indexOf(': ') : -1;
  if (cut > 0) {
    var text = h1.textContent;
    var sub = document.createElement('span');
    sub.className = 'subtitle';
    sub.textContent = text.slice(cut + 2);
    h1.textContent = text.slice(0, cut + 1) + ' ';
    h1.appendChild(sub);
  }

  // Tabelle: codici su una riga sola; su telefono ogni riga diventa una scheda.
  doc.querySelectorAll('table').forEach(function (table) {
    var labels = Array.from(table.querySelectorAll('thead th'), function (th) { return th.textContent.trim(); });
    table.setAttribute('role', 'table');
    table.querySelectorAll('thead, tbody').forEach(function (g) { g.setAttribute('role', 'rowgroup'); });
    table.querySelectorAll('tr').forEach(function (tr) { tr.setAttribute('role', 'row'); });
    table.querySelectorAll('th').forEach(function (th) { th.setAttribute('role', 'columnheader'); });
    table.querySelectorAll('tbody tr').forEach(function (tr) {
      Array.from(tr.cells).forEach(function (td, i) {
        td.setAttribute('role', 'cell');
        td.dataset.label = labels[i] || '';
        if (i === 0 && /^(RQ[-\d.C]+|T\d|B\d|C)$/.test(td.textContent.trim())) td.classList.add('code');
      });
    });
  });

  // Diagrammi: su telefono scorrono in orizzontale invece di rimpicciolirsi.
  doc.querySelectorAll('p > img:only-child').forEach(function (img) {
    img.parentNode.classList.add('figure');
    img.parentNode.tabIndex = 0;
  });

  // Indice: di lato su schermo largo, barra apribile in alto su telefono.
  var list = document.getElementById('markdown-toc');
  var nav = document.querySelector('.toc');
  if (!list) return;
  var title = list.previousElementSibling;
  if (title && title.textContent.trim() === 'Indice') title.remove();

  var details = document.createElement('details');
  var summary = document.createElement('summary');
  var here = document.createElement('span');
  summary.textContent = 'Indice';
  here.className = 'here';
  summary.appendChild(here);
  details.append(summary, list);
  nav.appendChild(details);

  var wide = window.matchMedia('(min-width: 1080px)');
  function fit() { details.open = wide.matches; }
  wide.addEventListener('change', fit);
  fit();
  list.addEventListener('click', function (e) {
    if (!wide.matches && e.target.closest('a')) details.open = false;
  });

  // Segna la sezione che si sta leggendo.
  var items = Array.from(list.querySelectorAll('a'), function (a) {
    return { a: a, target: document.getElementById(decodeURIComponent(a.hash.slice(1))) };
  }).filter(function (x) { return x.target; });
  var current = null;
  function mark() {
    var found = null;
    items.forEach(function (x) { if (x.target.getBoundingClientRect().top < 140) found = x; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) found = items[items.length - 1];
    if (found === current) return;
    current = found;
    list.querySelectorAll('.open').forEach(function (li) { li.classList.remove('open'); });
    items.forEach(function (x) { x.a.removeAttribute('aria-current'); });
    here.textContent = '';
    if (!found) return;
    found.a.setAttribute('aria-current', 'true');
    var li = found.a.closest('#markdown-toc > li');
    li.classList.add('open');
    here.textContent = li.querySelector('a').textContent;
  }
  var waiting = false;
  window.addEventListener('scroll', function () {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(function () { waiting = false; mark(); });
  }, { passive: true });
  mark();

  // L'indice si è spostato: riallinea i link che puntano a una sezione.
  if (location.hash) {
    var t = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (t) t.scrollIntoView();
  }
})();
