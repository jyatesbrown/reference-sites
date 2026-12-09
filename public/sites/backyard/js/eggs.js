(() => {
  const data = JSON.parse(document.getElementById('bp-data').textContent);
  const form = document.getElementById('egg-form');
  const $ = (id) => document.getElementById(id);
  const pick = (list, key) => list.find((x) => x.key === key);
  const val = (name) => form.querySelector(`input[name=${name}]:checked`).value;
  function weekly(hens, breed, age, season, light) {
    const s = light && season.mult < 1 ? 1 : season.mult;
    return (hens * breed.eggs * age.mult * s) / 52;
  }
  function run() {
    const hens = parseInt($('hens').value, 10);
    if (!(hens > 0)) return;
    const breed = pick(data.breeds, $('breed').value), age = pick(data.age, $('age').value);
    const season = pick(data.season, val('season')), light = val('light') === 'yes';
    $('breed-ex').textContent = breed.examples;
    const w = weekly(hens, breed, age, season, light);
    $('r-week').innerHTML = `${Math.round(w)}<small>eggs / week</small>`;
    $('r-note').textContent = age.mult === 0 ? 'Pullets usually start laying at 18–22 weeks.' : `${hens} hens, ${breed.label.toLowerCase()}, ${age.label.toLowerCase()}, ${season.label.toLowerCase()}${light ? ', with added light' : ''}.`;
    $('r-day').textContent = (w / 7).toFixed(1);
    $('r-doz').textContent = ((w * 30) / 7 / 12).toFixed(1);
    const year = data.season.reduce((a, s) => a + weekly(hens, breed, age, s, light) * 13, 0);
    $('r-year').textContent = Math.round(year).toLocaleString();
    const max = Math.max(...data.season.map((s) => weekly(hens, breed, age, s, light)), 1);
    $('r-bars').textContent = '';
    data.season.forEach((s) => {
      const v = weekly(hens, breed, age, s, light);
      const d = document.createElement('div');
      d.className = 'bl';
      d.innerHTML = '<span></span><div class="bar"><i></i></div><b></b>';
      d.children[0].textContent = s.label;
      d.querySelector('i').style.width = `${(v / max) * 100}%`;
      d.children[2].textContent = Math.round(v);
      $('r-bars').appendChild(d);
    });
    $('result').removeAttribute('data-empty');
  }
  form.addEventListener('input', run);
  form.addEventListener('change', run);
  run();
})();
