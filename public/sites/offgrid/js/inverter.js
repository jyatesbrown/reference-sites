(() => {
  const data = JSON.parse(document.getElementById('og-data').textContent);
  const $ = (id) => document.getElementById(id);
  const form = $('inv-form');
  const val = (name) => form.querySelector(`input[name=${name}]:checked`).value;
  const { n } = window.OGFmt;
  const loads = window.OGLoads({
    rows: $('rows'), chips: $('chips'), presets: data.presets, onChange: run,
    cols: [{ key: 'w', label: 'Running watts' }, { key: 's', label: 'Starting watts' }],
    chipValues: (p) => [p.watts[1], Math.round(p.watts[1] * p.surge)],
  });
  function run() {
    const items = loads.read().filter((i) => i.w > 0).map((i) => ({ ...i, s: Math.max(i.s, i.w) }));
    if (!items.length) { $('result').setAttribute('data-empty', ''); return; }
    const v = +val('v');
    const run = items.reduce((a, i) => a + i.w, 0);
    const big = items.reduce((m, i) => (i.s - i.w > m.s - m.w ? i : m), items[0]);
    const surge = run + (big.s - big.w);
    const cont = run * 1.25;
    const size = data.sizes.find((s) => s >= cont) || Math.ceil(cont / 1000) * 1000;
    const amps = cont / (v * data.inv);
    $('r-size').innerHTML = `${n(size)}<small>W continuous</small>`;
    $('r-sub').textContent = `${n(run)} W running at once, plus 25% headroom = ${n(cont)} W.`;
    $('r-run').textContent = `${n(run)} W`;
    $('r-surge').textContent = `${n(surge)} W`;
    $('r-surgewho').textContent = big.s > big.w ? `${big.name} starting while everything else runs.` : 'No motor loads entered, so surge equals running watts.';
    $('r-amps').textContent = `${n(amps)} A at ${v} V`;
    $('r-wire').href = `/wire-gauge/?a=${Math.ceil(amps)}&v=${v}`;
    $('r-warn').hidden = !(v === 12 && size > 2000);
    $('result').removeAttribute('data-empty');
  }
  form.addEventListener('change', run);
  form.addEventListener('submit', (e) => e.preventDefault());
  data.start.forEach((s) => { const p = data.presets.find((x) => x.slug === s); if (p) loads.addRow(p.name, [p.watts[1], Math.round(p.watts[1] * p.surge)]); });
})();
