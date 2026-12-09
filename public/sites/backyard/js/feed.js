(() => {
  const data = JSON.parse(document.getElementById('bp-data').textContent);
  const form = document.getElementById('feed-form');
  const $ = (id) => document.getElementById(id);
  function run() {
    const n = parseInt($('n').value, 10);
    if (!(n > 0)) return;
    const per = data.feed[$('type').value][$('stage').value];
    const day = n * per, month = day * 30;
    $('r-day').innerHTML = `${day.toFixed(2)}<small>lb</small>`;
    $('r-per').textContent = `${per} lb (${Math.round(per * 453.6)} g) per bird per day.`;
    $('r-week').textContent = `${(day * 7).toFixed(1)} lb`;
    $('r-month').textContent = `${month.toFixed(0)} lb`;
    const bag = +$('bag').value, price = +$('price').value;
    $('r-bags').textContent = bag > 0 ? (month / bag).toFixed(1) : '–';
    $('r-cost').textContent = bag > 0 && price > 0 ? `$${((month / bag) * price).toFixed(2)}` : '–';
    $('r-stage').textContent = data.stage[$('stage').value].note;
    $('result').removeAttribute('data-empty');
  }
  form.addEventListener('input', run);
  form.addEventListener('change', run);
  run();
})();
