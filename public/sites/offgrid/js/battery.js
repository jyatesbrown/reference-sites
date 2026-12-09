(() => {
  const data = JSON.parse(document.getElementById('og-data').textContent);
  const $ = (id) => document.getElementById(id);
  const form = $('batt-form');
  const val = (name) => form.querySelector(`input[name=${name}]:checked`).value;
  const { n } = window.OGFmt;
  const loads = window.OGLoads({
    rows: $('rows'), chips: $('chips'), presets: data.presets, onChange: run,
    cols: [{ key: 'w', label: 'Watts' }, { key: 'h', label: 'Hours per day', max: 24 }, { key: 'k', label: 'AC or DC', options: [['dc', 'DC'], ['ac', 'AC']] }],
    chipValues: (p) => [p.typical, +(p.hours * p.duty).toFixed(2), p.kind],
  });
  function run() {
    const items = loads.read().map((i) => ({ ...i, wh: (i.k === 'ac' ? i.w / data.inv : i.w) * i.h })).filter((i) => i.wh > 0);
    if (!items.length) { $('result').setAttribute('data-empty', ''); return; }
    const v = +val('v'), chem = val('chem'), days = +val('days');
    const vn = data.nominal[v], dod = data.dod[chem];
    const wh = items.reduce((a, i) => a + i.wh, 0);
    const needWh = (wh * days) / dod;
    const ah = needWh / vn;
    const ah12 = needWh / data.nominal[12];
    $('r-ah').innerHTML = `${n(Math.ceil(ah))}<small>Ah at ${v} V</small>`;
    $('r-sub').textContent = `${n(wh)} Wh a day × ${days} day${days > 1 ? 's' : ''} ÷ ${Math.round(dod * 100)}% usable (${chem === 'lifepo4' ? 'LiFePO4' : chem === 'agm' ? 'AGM' : 'flooded lead-acid'}).`;
    $('r-wh').textContent = `${n(wh)} Wh`;
    $('r-ahday').textContent = `${n(wh / vn, 1)} Ah`;
    $('r-total').textContent = `${n(needWh / 1000, 1)} kWh`;
    const b100 = Math.ceil(ah12 / 100);
    const perString = v / 12;
    const strings = Math.ceil(b100 / perString);
    $('r-config').textContent = v === 12
      ? `${b100} × 12 V 100 Ah in parallel (${b100 * 100} Ah)`
      : `${strings * perString} × 12 V 100 Ah: ${strings} string${strings > 1 ? 's' : ''} of ${perString} in series (${strings * 100} Ah at ${v} V)`;
    const solar = Math.ceil(wh / (4 * 0.95 * (chem === 'lifepo4' ? 0.97 : 0.85) * 0.8) / 10) * 10;
    $('r-solar').textContent = `${n(solar)} W`;
    $('r-solar-link').href = `/solar-sizing/?wh=${Math.round(wh)}&v=${v}&chem=${chem}`;
    $('r-warn').hidden = !(v === 12 && wh > 5000);
    const max = Math.max(...items.map((i) => i.wh));
    $('r-bars').textContent = '';
    items.sort((a, b) => b.wh - a.wh).forEach((i) => {
      const d = document.createElement('div');
      d.className = 'bl';
      d.innerHTML = '<span></span><div class="bar"><i></i></div><b></b>';
      d.children[0].textContent = i.name;
      d.querySelector('i').style.width = `${(i.wh / max) * 100}%`;
      d.children[2].textContent = `${n(i.wh)} Wh`;
      $('r-bars').appendChild(d);
    });
    $('result').removeAttribute('data-empty');
  }
  form.addEventListener('change', run);
  form.addEventListener('submit', (e) => e.preventDefault());
  data.start.forEach((s) => { const p = data.presets.find((x) => x.slug === s); if (p) loads.addRow(p.name, [p.typical, +(p.hours * p.duty).toFixed(2), p.kind]); });
})();
