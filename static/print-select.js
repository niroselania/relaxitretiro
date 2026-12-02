// Selección de contenedores para imprimir varias etiquetas (salteados o rango con Shift).
(() => {
  const form = document.getElementById('print-form');
  if (!form) return;
  const checks = [...document.querySelectorAll('[data-print-check]')];
  const all = document.querySelector('[data-print-all]');
  const count = form.querySelector('[data-print-count]');
  const submit = form.querySelector('[data-print-submit]');
  let last = null;
  const sync = () => {
    const n = checks.filter(c => c.checked).length;
    count.textContent = n ? `${n} seleccionado${n === 1 ? '' : 's'}` : 'Ninguno seleccionado';
    submit.disabled = n === 0;
    if (all) { all.checked = n > 0 && n === checks.length; all.indeterminate = n > 0 && n < checks.length; }
    checks.forEach(c => c.closest('tr').classList.toggle('row-selected', c.checked));
  };
  checks.forEach((check, index) => check.addEventListener('click', event => {
    if (event.shiftKey && last !== null) {
      const [a, b] = [Math.min(last, index), Math.max(last, index)];
      for (let i = a; i <= b; i++) checks[i].checked = check.checked;
    }
    last = index;
    sync();
  }));
  if (all) all.addEventListener('change', () => { checks.forEach(c => { c.checked = all.checked; }); sync(); });
  sync();
})();
