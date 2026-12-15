// Filtri, ordine e scadenze della pagina "Dove pubblicare".
// Senza JavaScript restano visibili tutte le schede.
(function () {
  var form = document.querySelector('.filtri');
  if (!form) return;
  var schede = Array.from(document.querySelectorAll('.sede'));
  var elenchi = Array.from(document.querySelectorAll('.elenco'));
  var oggi = new Date();
  oggi = [oggi.getFullYear(), String(oggi.getMonth() + 1).padStart(2, '0'), String(oggi.getDate()).padStart(2, '0')].join('-');

  // Scadenze passate: barrate nelle schede, nascoste nel calendario.
  schede.forEach(function (s, i) {
    var future = [];
    s.querySelectorAll('time').forEach(function (t) {
      if (t.dateTime < oggi) {
        t.parentNode.classList.add('passata');
        t.parentNode.title = 'Scadenza passata';
      } else future.push(t.dateTime);
    });
    s.prossima = future.sort()[0] || '9999';
    s.posto = i;
  });
  document.querySelectorAll('.calendario tr[data-data]').forEach(function (r) { r.hidden = r.dataset.data < oggi; });

  var vuoti = elenchi.map(function (el) {
    var p = document.createElement('p');
    p.className = 'vuoto';
    p.textContent = 'Nessuna scheda corrisponde ai filtri.';
    p.hidden = true;
    el.after(p);
    return p;
  });

  function semplice(t) { return t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  schede.forEach(function (s) { s.testo = semplice(s.dataset.cerca); });

  function aggiorna() {
    var premuto = form.querySelector('[aria-pressed="true"]');
    var aspetto = premuto ? premuto.dataset.aspetto : '';
    var parole = semplice(form.elements.cerca.value).split(/\s+/).filter(Boolean);
    var fascia = form.elements.fascia.value;
    var fase = form.elements.fase.value;
    var n = { conferenza: 0, rivista: 0, altro: 0 };
    schede.forEach(function (s) {
      var d = s.dataset;
      var ok = (!aspetto || d.aspetti.split(' ').includes(aspetto)) && (!fascia || d.fascia === fascia) &&
        (!fase || d.fase === fase) && parole.every(function (p) { return s.testo.includes(p); });
      s.hidden = !ok;
      if (ok) n[d.tipo]++;
    });
    elenchi.forEach(function (el, i) { vuoti[i].hidden = !!el.querySelector('.sede:not([hidden])'); });
    form.querySelector('output').textContent = n.conferenza + (n.conferenza === 1 ? ' conferenza, ' : ' conferenze, ') +
      n.rivista + (n.rivista === 1 ? ' rivista' : ' riviste') + ' e ' + n.altro + ' tra protocolli, dati e software';
  }

  function ordina() {
    var perData = form.elements.ordine.value === 'scadenza';
    schede.filter(function (s) { return s.dataset.tipo === 'conferenza'; }).sort(function (a, b) {
      return (perData && a.prossima.localeCompare(b.prossima)) || a.posto - b.posto;
    }).forEach(function (s) { elenchi[0].appendChild(s); });
  }

  form.addEventListener('click', function (e) {
    var b = e.target.closest('[data-aspetto]');
    if (!b) return;
    var era = b.getAttribute('aria-pressed') === 'true';
    form.querySelectorAll('[data-aspetto]').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
    if (!era) b.setAttribute('aria-pressed', 'true');
    aggiorna();
  });
  form.addEventListener('input', function () { aggiorna(); ordina(); });
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  form.addEventListener('reset', function () {
    form.querySelectorAll('[data-aspetto]').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
    setTimeout(function () { aggiorna(); ordina(); });
  });

  // Un link verso una scheda nascosta dai filtri li azzera.
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    var t = a && document.getElementById(a.hash.slice(1));
    if (t && t.hidden) { form.reset(); schede.forEach(function (s) { s.hidden = false; }); }
  });

  form.hidden = false;
  aggiorna();
})();
