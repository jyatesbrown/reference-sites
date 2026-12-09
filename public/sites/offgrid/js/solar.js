(() => {
  const $ = (id) => document.getElementById(id);
  const form = $('solar-form');
  const val = (name) => form.querySelector(`input[name=${name}]:checked`).value;
  const { n } = window.OGFmt;
  const q = new URLSearchParams(location.search);
  if (+q.get('wh') > 0) $('wh').value = Math.round(+q.get('wh'));
  ['v', 'chem'].forEach((k) => { const el = q.get(k) && form.querySelector(`input[name=${k}][value="${q.get(k)}"]`); if (el) el.checked = true; });
  form.querySelectorAll('[data-psh]').forEach((b) => b.addEventListener('click', () => { $('psh').value = b.dataset.psh; run(); }));
  function run() {
    const wh = +$('wh').value, psh = +$('psh').value, panel = +val('panel'), v = +val('v');
    if (!(wh > 0 && psh > 0)) { $('result').setAttribute('data-empty', ''); return; }
    const ctrl = val('ctrl') === 'mppt' ? 0.95 : 0.75;
    const batt = val('chem') === 'lifepo4' ? 0.97 : 0.85;
    const derate = 0.8;
    const eff = ctrl * batt * derate;
    const w = wh / (psh * eff);
    const panels = Math.ceil(w / panel);
    const arr = panels * panel;
    $('r-w').innerHTML = `${n(Math.ceil(w / 10) * 10)}<small>W of panels</small>`;
    $('r-sub').textContent = `${n(wh)} Wh ÷ (${psh} sun hours × ${Math.round(eff * 100)}% overall efficiency).`;
    $('r-panels').textContent = `${panels} × ${panel} W (${n(arr)} W)`;
    $('r-ctrl').textContent = `${Math.ceil((arr / v) * 1.25 / 5) * 5} A at ${v} V`;
    $('r-day').textContent = `${n(arr * psh * eff)} Wh`;
    $('e-ctrl').textContent = `${Math.round(ctrl * 100)}%`;
    $('e-batt').textContent = `${Math.round(batt * 100)}%`;
    $('e-der').textContent = `${Math.round(derate * 100)}%`;
    $('e-all').textContent = `${Math.round(eff * 100)}%`;
    $('result').removeAttribute('data-empty');
  }
  form.addEventListener('input', run);
  form.addEventListener('change', run);
  form.addEventListener('submit', (e) => { e.preventDefault(); run(); });
  run();
})();
