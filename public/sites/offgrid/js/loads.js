// Shared load-list builder for the OffGrid calculators. Each row: name, configurable columns, remove button.
window.OGLoads = function (opts) {
  const { rows, chips, presets, cols, onChange, chipValues } = opts;
  function addRow(name, values) {
    const row = document.createElement('div');
    row.className = 'load-row c' + cols.length;
    const n = document.createElement('input');
    n.type = 'text'; n.setAttribute('aria-label', 'Item'); n.value = name || '';
    row.appendChild(n);
    cols.forEach((c, i) => {
      let el;
      if (c.options) {
        el = document.createElement('select');
        c.options.forEach(([v, l]) => { const o = document.createElement('option'); o.value = v; o.textContent = l; el.appendChild(o); });
      } else {
        el = document.createElement('input');
        el.type = 'number'; el.min = c.min ?? 0; if (c.max) el.max = c.max; el.step = c.step ?? 'any'; el.inputMode = 'decimal';
      }
      el.setAttribute('aria-label', c.label);
      el.dataset.key = c.key;
      if (values && values[i] !== undefined) el.value = values[i];
      el.addEventListener('input', onChange);
      el.addEventListener('change', onChange);
      row.appendChild(el);
    });
    n.addEventListener('input', onChange);
    const x = document.createElement('button');
    x.type = 'button'; x.setAttribute('aria-label', 'Remove'); x.textContent = '×';
    x.addEventListener('click', () => { rows.removeChild(row); onChange(); });
    row.appendChild(x);
    rows.appendChild(row);
    onChange();
  }
  presets.forEach((p) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = '+ ' + p.name;
    b.addEventListener('click', () => addRow(p.name, chipValues(p)));
    chips.appendChild(b);
  });
  function read() {
    return [...rows.children].map((r) => {
      const o = { name: r.children[0].value || 'Item' };
      [...r.querySelectorAll('[data-key]')].forEach((el) => { o[el.dataset.key] = el.tagName === 'SELECT' ? el.value : parseFloat(el.value) || 0; });
      return o;
    });
  }
  return { addRow, read };
};
window.OGFmt = {
  n: (x, d = 0) => Number(x).toLocaleString('en-US', { maximumFractionDigits: d, minimumFractionDigits: 0 }),
  hours: (h) => (h >= 48 ? `${(h / 24).toFixed(1)} days` : h >= 1 ? `${h.toFixed(1)} h` : `${Math.round(h * 60)} min`),
};
