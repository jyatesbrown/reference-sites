(() => {
  const data = JSON.parse(document.getElementById('kr-data').textContent);
  const form = document.getElementById('encl-form');
  const sel = form.species, len = form.length;
  const $ = (id) => document.getElementById(id);
  const unit = () => form.querySelector('input[name=unit]:checked').value;
  const r1 = (n) => Math.round(n * 10) / 10;
  const params = new URLSearchParams(location.search);
  if (params.get('species') && data.species[params.get('species')]) sel.value = params.get('species');

  function fillLength() {
    const sp = data.species[sel.value];
    if (sp && sp.adultLength) len.value = unit() === 'cm' ? r1(sp.adultLength * 2.54) : sp.adultLength;
  }
  function run() {
    const sp = data.species[sel.value];
    const raw = parseFloat(len.value);
    if (!sp || !(raw > 0)) return;
    const inches = unit() === 'cm' ? raw / 2.54 : raw;
    const [mL, mD, mH] = sp.m;
    const L = r1(inches * mL), D = r1(inches * mD), H = r1(inches * mH);
    const gal = Math.round((L * D * H) / 231);
    const show = (n) => (unit() === 'cm' ? `${r1(n * 2.54)}` : `${n}`);
    const ft = (n) => (n >= 24 ? ` (${r1(n / 12)} ft)` : '');
    $('r-title').textContent = `Minimum enclosure · ${sp.common}`;
    $('r-dims').innerHTML = `${show(L)} × ${show(D)} × ${show(H)}<small>${unit()}</small>`;
    $('r-vol').textContent = `Length × depth × height. ${unit() === 'in' ? `${L}${ft(L)} long. ` : ''}About ${gal} US gallons of volume.`;
    const fits = sp.stdIn && sp.stdIn[0] >= L && sp.stdIn[1] >= D && sp.stdIn[2] >= H;
    $('r-stdk').textContent = !sp.stdIn ? 'Common guidance' : fits ? 'Standard size that fits' : 'Common size (smaller than this minimum)';
    $('r-std').textContent = sp.std;
    $('r-hab').textContent = sp.habitat.charAt(0).toUpperCase() + sp.habitat.slice(1);
    $('r-zone').textContent = sp.zone ? data.zones[sp.zone] : 'Check your species';
    $('r-temps').textContent = sp.temps;
    $('r-hum').textContent = sp.humidity;
    $('r-link').innerHTML = sp.slug ? `<a href="/species/${sp.slug}/">Full ${sp.common.toLowerCase()} care sheet: heat, UVB, substrate and feeding →</a>` : '';
    $('result').removeAttribute('data-empty');
    history.replaceState(null, '', `?species=${sel.value}`);
  }
  sel.addEventListener('change', () => { fillLength(); run(); });
  form.querySelectorAll('input[name=unit]').forEach((r) => r.addEventListener('change', () => { const v = parseFloat(len.value); if (v > 0) len.value = r1(unit() === 'cm' ? v * 2.54 : v / 2.54); run(); }));
  len.addEventListener('input', run);
  form.addEventListener('submit', (e) => { e.preventDefault(); run(); });
  if (sel.value) { fillLength(); run(); }
})();
