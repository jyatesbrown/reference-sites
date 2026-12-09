(() => {
  const data = JSON.parse(document.getElementById('bp-data').textContent);
  const form = document.getElementById('coop-form');
  const $ = (id) => document.getElementById(id);
  const val = (name) => form.querySelector(`input[name=${name}]:checked`).value;
  const nests = (h) => (h <= 0 ? 0 : h <= 4 ? Math.min(2, h) : 2 + Math.ceil((h - 4) / 4));
  function run() {
    const n = parseInt($('n').value, 10);
    if (!(n > 0)) return;
    const t = data.coop[val('type')], cold = val('climate') === 'cold', range = val('range');
    const roomIn = n * (cold ? t.room.indoorCold : t.room.indoor);
    const minIn = Math.ceil(n * t.min.indoor * 10) / 10;
    const runF = range === 'run' ? 1 : range === 'partial' ? 0.5 : 0;
    const roomRun = Math.ceil(n * t.room.run * runF), minRun = Math.ceil(n * t.min.run * runF);
    $('r-room').innerHTML = `${roomIn}<small>sq ft</small>`;
    $('r-roomnote').textContent = `${n} ${t.label.toLowerCase()}${n > 1 ? 's' : ''}, ${cold ? 'snowy winters' : 'mild winters'}.`;
    $('r-min-in').textContent = `${minIn} sq ft`;
    $('r-room-in').textContent = `${roomIn} sq ft`;
    $('r-min-run').textContent = runF ? `${minRun} sq ft` : 'Not needed';
    $('r-room-run').textContent = runF ? `${roomRun} sq ft` : 'Not needed';
    $('r-nests').textContent = nests(n);
    const roost = n * t.roostIn;
    $('r-roost').textContent = roost >= 24 ? `${Math.round((roost / 12) * 10) / 10} ft` : `${roost} in`;
    const feeder = n * (val('type') === 'bantam' ? 1 : 3);
    $('r-feeder').textContent = `${feeder} in`;
    const fits = data.footprints.filter(([a, b]) => a * b >= roomIn && a * b <= roomIn * 1.6).slice(0, 4);
    $('r-foot').textContent = fits.length ? fits.map(([a, b]) => `${a} × ${b} ft (${a * b} sq ft)`).join(', ') : 'a custom build or a converted shed at this size';
    $('result').removeAttribute('data-empty');
  }
  form.addEventListener('input', run);
  form.addEventListener('change', run);
  form.addEventListener('submit', (e) => { e.preventDefault(); run(); });
  run();
})();
