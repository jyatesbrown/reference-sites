(() => {
  const data = JSON.parse(document.getElementById('bp-data').textContent);
  const form = document.getElementById('inc-form');
  const $ = (id) => document.getElementById(id);
  const q = new URLSearchParams(location.search).get('species');
  if (q && data.some((d) => d.slug === q)) $('sp').value = q;
  const today = new Date();
  $('set').value = today.toISOString().slice(0, 10);
  const fmt = (d) => d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
  const add = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  function run() {
    const sp = data.find((d) => d.slug === $('sp').value);
    const set = $('set').value ? new Date($('set').value + 'T12:00:00') : null;
    if (!sp || !set) return;
    const still = form.querySelector('input[name=inc]:checked').value === 'still';
    const [d0, d1] = sp.days;
    $('r-hatch').textContent = d0 === d1 ? fmt(add(set, d0)) : `${fmt(add(set, d0))} – ${fmt(add(set, d1))}`;
    $('r-sub').textContent = `${sp.name}: ${sp.daysLabel}. Stop turning after day ${sp.stopTurning}.`;
    $('r-temp').textContent = still ? `${sp.stillF[0]}–${sp.stillF[1]} °F` : `${sp.forcedF} °F (${sp.forcedC} °C)`;
    $('r-rh').textContent = `${sp.rh[0]}–${sp.rh[1]}%`;
    $('r-rh2').textContent = `~${sp.rhHatch}%`;
    const candle1 = Math.round(d0 / 3), candle2 = sp.stopTurning;
    const steps = [
      [0, 'Set the eggs', 'Let refrigerated eggs warm to room temperature first. Start turning.'],
      [candle1, 'First candling', 'Look for veins and a dark spot. Remove clear eggs.'],
      [candle2, 'Last candling and lockdown', `Stop turning, raise humidity to about ${sp.rhHatch}%, close the lid and leave it closed.`],
      [d0, d0 === d1 ? 'Hatch day' : 'Hatch window opens', 'Pips first, then zipping. Leave hatchlings in until they dry and fluff.'],
    ];
    if (d1 > d0) steps.push([d1, 'Hatch window closes', 'Late eggs may still hatch; candle before discarding any.']);
    const ol = $('r-timeline');
    ol.textContent = '';
    steps.forEach(([day, title, text]) => {
      const li = document.createElement('li');
      li.innerHTML = '<b></b><span></span>';
      li.children[0].textContent = `Day ${day} · ${fmt(add(set, day))} · ${title}`;
      li.children[1].textContent = text;
      ol.appendChild(li);
    });
    $('r-link').innerHTML = `<a href="/hatching/${sp.slug}/">Full ${sp.name.toLowerCase()} hatching guide →</a>`;
    $('result').removeAttribute('data-empty');
    history.replaceState(null, '', `?species=${sp.slug}`);
  }
  form.addEventListener('input', run);
  form.addEventListener('change', run);
  run();
})();
