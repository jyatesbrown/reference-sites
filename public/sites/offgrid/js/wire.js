(() => {
  const data = JSON.parse(document.getElementById('og-data').textContent);
  const $ = (id) => document.getElementById(id);
  const form = $('wire-form');
  const val = (name) => form.querySelector(`input[name=${name}]:checked`).value;
  const q = new URLSearchParams(location.search);
  if (+q.get('a') > 0) $('amps').value = q.get('a');
  if (q.get('v')) { const el = form.querySelector(`input[name=v][value="${q.get('v')}"]`); if (el) el.checked = true; }
  function run() {
    const v = +val('v'), drop = +val('drop') / 100, len = +$('len').value;
    let amps = +$('amps').value;
    if (val('by') === 'w') amps = +$('watts').value / v;
    $('amps-f').hidden = val('by') === 'w';
    $('watts-f').hidden = val('by') !== 'w';
    if (!(amps > 0 && len > 0)) { $('result').setAttribute('data-empty', ''); return; }
    const vd = v * drop;
    const cm = (data.K * amps * len * 2) / vd;
    const byDrop = data.awg.find((g) => g.cm >= cm);
    const byAmp = data.awg.find((g) => data.amp[g.awg] >= amps);
    const pick = data.awg.find((g) => g.cm >= cm && data.amp[g.awg] >= amps);
    $('tbl').querySelectorAll('td.hit').forEach((c) => c.classList.remove('hit'));
    if (!pick) {
      $('r-awg').innerHTML = 'Beyond 4/0';
      $('r-sub').textContent = 'Shorten the run, raise the system voltage, or run parallel conductors.';
    } else {
      $('r-awg').innerHTML = `${pick.awg}<small>AWG</small>`;
      const actual = (data.K * amps * len * 2) / pick.cm;
      $('r-sub').textContent = `${amps.toFixed(1)} A over ${len} ft one way (${len * 2} ft round trip). Actual drop ${actual.toFixed(2)} V (${((actual / v) * 100).toFixed(1)}%).`;
      const cell = $('tbl').querySelector(`[data-awg="${pick.awg}"]`);
      if (cell) cell.classList.add('hit');
    }
    $('r-cm').textContent = Math.ceil(cm).toLocaleString();
    $('r-drop').textContent = byDrop ? `${byDrop.awg} AWG` : 'Beyond 4/0';
    $('r-amp').textContent = byAmp ? `${byAmp.awg} AWG` : 'Beyond 4/0';
    $('r-why').textContent = !pick ? '' : pick === byDrop && pick === byAmp ? 'Voltage drop and ampacity both land on this size.' : pick !== byAmp ? 'Voltage drop sets the size on this run.' : 'Ampacity sets the size; the drop is fine on a thinner wire.';
    $('r-fuse').textContent = pick ? `Fuse at or below ${data.amp[pick.awg]} A, as close to the source as possible.` : '';
    $('result').removeAttribute('data-empty');
  }
  form.addEventListener('input', run);
  form.addEventListener('change', run);
  form.addEventListener('submit', (e) => { e.preventDefault(); run(); });
  run();
})();
