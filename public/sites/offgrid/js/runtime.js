(() => {
  const data = JSON.parse(document.getElementById('og-data').textContent);
  const $ = (id) => document.getElementById(id);
  const form = $('rt-form');
  const val = (name) => form.querySelector(`input[name=${name}]:checked`).value;
  const { n, hours } = window.OGFmt;
  const loads = window.OGLoads({
    rows: $('rows'), chips: $('chips'), presets: data.presets, onChange: run,
    cols: [{ key: 'w', label: 'Average watts' }, { key: 'k', label: 'AC or DC', options: [['dc', 'DC'], ['ac', 'AC']] }],
    chipValues: (p) => [+(p.typical * p.duty).toFixed(1), p.kind],
  });
  function run() {
    const ah = +$('ah').value, v = +val('v'), chem = val('chem');
    const items = loads.read().map((i) => ({ ...i, dc: i.k === 'ac' ? i.w / data.inv : i.w })).filter((i) => i.dc > 0);
    if (!(ah > 0) || !items.length) { $('result').setAttribute('data-empty', ''); return; }
    const usable = ah * data.nominal[v] * data.dod[chem];
    const w = items.reduce((a, i) => a + i.dc, 0);
    const h = usable / w;
    const amps = w / data.nominal[v];
    $('r-h').innerHTML = hours(h).replace(/ (\S+)$/, '<small>$1</small>');
    $('r-sub').textContent = `${n(usable)} Wh usable ÷ ${n(w, 1)} W average draw.`;
    $('r-usable').textContent = `${n(usable)} Wh`;
    $('r-w').textContent = `${n(w, 1)} W`;
    $('r-a').textContent = `${n(amps, 1)} A`;
    $('r-warn').hidden = !(chem !== 'lifepo4' && amps > ah / 10);
    $('r-bars').textContent = '';
    items.sort((a, b) => b.dc - a.dc).forEach((i) => {
      const d = document.createElement('div');
      d.className = 'bl';
      d.innerHTML = '<span></span><div class="bar"><i></i></div><b></b>';
      d.children[0].textContent = i.name;
      d.querySelector('i').style.width = `${(i.dc / w) * 100}%`;
      d.children[2].textContent = hours(usable / i.dc);
      $('r-bars').appendChild(d);
    });
    $('result').removeAttribute('data-empty');
  }
  form.addEventListener('input', run);
  form.addEventListener('change', run);
  form.addEventListener('submit', (e) => e.preventDefault());
  data.start.forEach((s) => { const p = data.presets.find((x) => x.slug === s); if (p) loads.addRow(p.name, [+(p.typical * p.duty).toFixed(1), p.kind]); });
})();
