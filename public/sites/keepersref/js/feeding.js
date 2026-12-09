(() => {
  const data = JSON.parse(document.getElementById('kr-data').textContent);
  const sel = document.getElementById('species'), box = document.getElementById('stages');
  const $ = (id) => document.getElementById(id);
  const q = new URLSearchParams(location.search).get('species');
  if (q && data[q]) sel.value = q;
  function renderStages() {
    const sp = data[sel.value];
    box.innerHTML = '';
    if (!sp) return;
    sp.stages.forEach((st, i) => {
      const l = document.createElement('label');
      l.innerHTML = `<input type="radio" name="stage" value="${i}"${i === sp.stages.length - 1 ? ' checked' : ''}><span></span>`;
      l.querySelector('span').textContent = `${st.label} · ${st.age}`;
      l.querySelector('input').addEventListener('change', show);
      box.appendChild(l);
    });
    show();
  }
  function show() {
    const sp = data[sel.value];
    if (!sp) return;
    const i = +(box.querySelector('input:checked') || { value: sp.stages.length - 1 }).value;
    const st = sp.stages[i];
    $('r-title').textContent = `${sp.common} · ${st.label}`;
    $('r-freq').textContent = st.frequency;
    $('r-age').textContent = `Age: ${st.age}`;
    $('r-portion').textContent = st.portion;
    $('r-diet').textContent = st.diet;
    $('r-prey').textContent = st.prey;
    $('r-supp').textContent = st.supplements;
    $('r-notes').textContent = st.notes;
    $('r-src').textContent = st.source;
    $('r-link').innerHTML = `<a href="/species/${sp.slug}/">Full ${sp.common.toLowerCase()} care sheet →</a>`;
    $('result').removeAttribute('data-empty');
    history.replaceState(null, '', `?species=${sel.value}`);
  }
  sel.addEventListener('change', renderStages);
  if (sel.value) renderStages();
})();
