(() => {
  const data = JSON.parse(document.getElementById('kr-data').textContent);
  const $ = (id) => document.getElementById(id);
  const sp = $('species'), type = $('type'), pkg = $('pkg');
  const unit = () => document.querySelector('input[name=unit]:checked').value;
  const q = new URLSearchParams(location.search).get('species');
  const key = q && (data.species[q] ? q : data.alias[q]);
  if (key && data.species[key]) sp.value = key;
  function fillPkgs() {
    const s = data.substrates[type.value];
    pkg.innerHTML = s.packages.map((p, i) => `<option value="${i}"${i === s.packages.length - 1 ? ' selected' : ''}>${p.name}</option>`).join('');
  }
  function setDepth() {
    const s = data.species[sp.value];
    if (s) $('D').value = unit() === 'cm' ? Math.round(s.depthIn * 2.54) : s.depthIn;
  }
  function run() {
    const k = unit() === 'cm' ? 1 / 2.54 : 1;
    const L = +$('L').value * k, W = +$('W').value * k, D = +$('D').value * k;
    if (!(L > 0 && W > 0 && D > 0)) return;
    const ci = L * W * D, liters = ci * 0.016387064;
    const s = data.substrates[type.value], p = s.packages[+pkg.value];
    const buffered = liters * 1.1, bags = Math.ceil(buffered / p.liters);
    $('r-bags').innerHTML = `${bags}<small>× ${p.name}</small>`;
    $('r-bagnote').textContent = `${buffered.toFixed(1)} L including a 10% settling buffer.${s.note ? ' ' + s.note : ''}`;
    $('r-l').textContent = liters.toFixed(1);
    $('r-q').textContent = (liters * 1.056688).toFixed(1);
    $('r-cf').textContent = (ci / 1728).toFixed(2);
    const spd = data.species[sp.value];
    $('r-species').innerHTML = '';
    if (spd) {
      const box = document.createElement('div');
      box.className = 'callout';
      box.innerHTML = '<strong></strong><p class="p-tight"></p><p class="p-tight"></p><p class="note"></p>';
      const [h, a, b, c] = box.children;
      h.textContent = `${spd.name}: ${spd.depthNote}`;
      a.textContent = `Good choices: ${spd.rec}`;
      b.textContent = `Avoid: ${spd.avoid}`;
      c.textContent = `Source: ${spd.source}`;
      $('r-species').appendChild(box);
      if (spd.slug) $('r-species').insertAdjacentHTML('beforeend', `<p><a href="/species/${spd.slug}/">Full care sheet →</a></p>`);
    }
    $('result').removeAttribute('data-empty');
  }
  fillPkgs();
  sp.addEventListener('change', () => { setDepth(); run(); });
  type.addEventListener('change', () => { fillPkgs(); run(); });
  [pkg, $('L'), $('W'), $('D')].forEach((el) => el.addEventListener('input', run));
  document.querySelectorAll('input[name=unit]').forEach((r) => r.addEventListener('change', () => {
    const f = unit() === 'cm' ? 2.54 : 1 / 2.54;
    ['L', 'W', 'D'].forEach((id) => { const v = +$(id).value; if (v) $(id).value = Math.round(v * f * 10) / 10; });
    run();
  }));
  $('sub-form').addEventListener('submit', (e) => { e.preventDefault(); run(); });
  if (sp.value) setDepth();
  run();
})();
