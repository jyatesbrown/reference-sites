(() => {
  const data = JSON.parse(document.getElementById('kr-data').textContent);
  const $ = (id) => document.getElementById(id);
  const rows = $('rows'), chips = $('chips');
  const money = (n) => '$' + (n < 100 ? n.toFixed(2) : Math.round(n).toLocaleString());
  function addRow(name = '', watts = '', hours = 12) {
    const row = document.createElement('div');
    row.className = 'load-row';
    row.innerHTML = '<input type="text" aria-label="Item"><input type="number" min="0" aria-label="Watts"><input type="number" min="0" max="24" step="0.5" aria-label="Hours per day"><button type="button" aria-label="Remove">×</button>';
    const [n, w, h, x] = row.children;
    n.value = name; w.value = watts; h.value = hours;
    [n, w, h].forEach((el) => el.addEventListener('input', run));
    x.addEventListener('click', () => { rows.removeChild(row); run(); });
    rows.appendChild(row);
    run();
  }
  data.presets.filter((p) => p.watts).forEach((p) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = `+ ${p.name}`;
    b.addEventListener('click', () => addRow(p.name, p.watts, /heat|ceramic|panel|projector|under-tank/i.test(p.name) ? 10 : 12));
    chips.appendChild(b);
  });
  $('state').addEventListener('change', () => { $('rate').value = $('state').value; run(); });
  $('rate').addEventListener('input', run);
  function run() {
    const rate = +$('rate').value / 100;
    const items = [...rows.children].map((r) => ({ name: r.children[0].value || 'Item', kwh: (+r.children[1].value * +r.children[2].value) / 1000 })).filter((i) => i.kwh > 0);
    if (!items.length || !(rate > 0)) { $('result').setAttribute('data-empty', ''); return; }
    const day = items.reduce((a, i) => a + i.kwh, 0);
    $('r-month').innerHTML = `${money(day * 30 * rate)}<small>/ month</small>`;
    $('r-sub').textContent = `${items.length} item${items.length > 1 ? 's' : ''} at ${(rate * 100).toFixed(2)}¢ per kWh.`;
    $('r-year').textContent = money(day * 365 * rate);
    $('r-kwh').textContent = (day * 30).toFixed(1);
    $('r-day').textContent = money(day * rate);
    const max = Math.max(...items.map((i) => i.kwh));
    $('r-bars').textContent = '';
    items.forEach((i) => {
      const d = document.createElement('div');
      d.className = 'bl';
      d.innerHTML = '<span></span><div class="bar"><i></i></div><b></b>';
      d.children[0].textContent = i.name.length > 16 ? i.name.slice(0, 15) + '…' : i.name;
      d.querySelector('i').style.width = `${(i.kwh / max) * 100}%`;
      d.children[2].textContent = money(i.kwh * 30 * rate);
      $('r-bars').appendChild(d);
    });
    $('result').removeAttribute('data-empty');
  }
  addRow('Basking bulb (halogen)', 50, 12);
  addRow('T5 HO UVB tube (36 in)', 39, 12);
})();
